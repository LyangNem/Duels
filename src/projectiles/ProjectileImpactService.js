

const ProjectileImpactService=Object.freeze({
  attackById(source,attackId){
    const current=AbilityService.attackById(source.character,attackId);
    if(current)return current;
    for(const slot of source.tagRoster?.members||[]){
      const attack=AbilityService.attackById(GAME_DATA.characters[slot.id],attackId);
      if(attack)return attack;
    }
    return null;
  },
  terminalRecord(source,key){
    const records=source._terminalProjectileImpacts||(source._terminalProjectileImpacts=new Map());
    if(records.get(key)?.round!==OnlineDuelService.roundToken){
      records.set(key,{round:OnlineDuelService.roundToken,state:'open'});
      if(records.size>4096)records.delete(records.keys().next().value);
    }
    return records.get(key);
  },
  sharedDirectContact(shot){
    return Training.sessionMode==='online'&&OnlineDuelService.active&&
      !OnlineDuelService.roundResolving&&shot.networkKey&&
      shot.damageOnTravel!==false&&!shot.applyHitEffects&&!shot.targetEntityOnly&&
      !shot.behavior?.impact&&!shot.behavior?.returning&&!shot.behavior?.waypoint&&
      !shot.behavior?.collisionPolicy?.passEnemies&&!shot.behavior?.pierce?.targets&&
      !shot.targetPoint&&!shot.stateKey&&!shot.projectile?.contactStatus&&!(Number(shot.rehitInterval)>0)&&
      !(shot.attack?.modules||[]).some(module=>module.type==='projectile.redirect');
  },
  resolveDirectPath(shot,now){
    if(!EntitySimulationAuthorityService.isLocal(shot.source))return false;
    const ownerPid=OnlineParticipantEntityService.pid(shot.source);
    if(!ownerPid)return false;
    const terminal=this.onlineTerminal(shot);
    const length=Math.hypot(shot.x-shot.prevX,shot.y-shot.prevY);
    let along=Infinity,winner=null;
    for(const target of terminal&&shot.projectile?.collisionTargets!==true?[]:EntityService.items.values()){
      if(!target.alive||target.hidden||ActionStateCombatPolicyService.isEvasionUntargetable(target,now)||
        !ProjectileTargetFilterService.allows(shot,target)||
        (RelationService.relation(shot.source,target)!=='enemy'&&
          !(terminal&&shot.targetRelations?.includes('ally')&&RelationService.relation(shot.source,target)==='ally'))||
        (!shot.targetRelations&&!RelationService.canTarget(shot.source,target,{},shot.attack))||
        !ProjectileCollisionShapeService.hitsTarget(shot,target,target))continue;
      const distance=length*ProjectileCollisionShapeService.contactRatio(shot,target,target);
      if(distance>=along)continue;
      along=distance;
      winner={targetId:target.id,outcome:'body',
        targetRespawns:Number(target.roundRespawns)||0,
        protectedAtContact:target.invincibleUntil>now||
          BuffService.live(target,'invulnerable',now).length>0};
    }
    for(const guard of AttackGuardService.active.values()){
      if(!guard.source?.alive||guard.expiresAt<=now||!AttackGuardService.hostile(guard,shot.source))continue;
      const point=AttackGuardService.contactPoint(guard,shot);
      if(point&&point.distance<=along){
        along=point.distance;
        winner={targetId:guard.source.id,outcome:'guard'};
      }
    }
    if(!winner)return false;
    const ratio=length>0?along/length:0;
    const commit={...winner,type:'duel-direct-projectile-commit',roundToken:OnlineDuelService.roundToken,
      projectileOwnerPid:ownerPid,projectileSourceId:shot.source.id,projectileKey:shot.networkKey,attackId:shot.attack?.id,sentAt:Date.now(),
      executionSequence:shot.volley?.execution?.sequence,
      fromX:shot.prevX,fromY:shot.prevY,
      x:shot.prevX+(shot.x-shot.prevX)*ratio,y:shot.prevY+(shot.y-shot.prevY)*ratio};
    if(terminal&&winner.outcome==='body'){
      const impact={...shot,x:commit.x,y:commit.y,hadHit:true,
        travel:Math.max(0,shot.travel-length+along)};
      this.resolve(impact,'target');
      const live=ProjectileService.findByNetworkKey(shot.source,shot.networkKey);
      if(live)ProjectileStateService.remove(live);
      return true;
    }
    // Send the decision before any locally applied damage emits its hit packet.
    RoomService.sendGameplay(commit);
    return this.applyDirectCommit(commit);
  },
  applyDirectCommit(packet){
    const owner=OnlineParticipantEntityService.entity(packet.projectileOwnerPid);
    if(!owner||!packet.projectileKey)return false;
    const sourceId=packet.projectileSourceId;
    const source=!sourceId||sourceId===owner.id?owner:
      EntityService.items.get(sourceId)||
      ProjectileService.items.find(shot=>shot.source?.id===sourceId&&
        shot.networkKey===packet.projectileKey&&EntityService.owner(shot.source)===owner)?.source;
    if(!source||EntityService.owner(source)!==owner)return false;
    const record=this.terminalRecord(source,packet.projectileKey);
    if(record.state!=='open')return true;
    const live=ProjectileService.findByNetworkKey(source,packet.projectileKey);
    const shot=live||record.directReplica;
    const target=EntityService.items.get(packet.targetId);
    if(packet.outcome==='body'&&!shot&&target?.alive&&NetworkHitAuthorityService.targetAuthoritative(target)){
      record.pendingDirectCommit=packet;
      return true;
    }
    record.state='committed';
    record.pendingDirectCommit=null;
    record.directReplica=null;
    const now=performance.now();
    if(packet.outcome==='guard'){
      if(target&&EntitySimulationAuthorityService.isLocal(target)){
        const guard=[...AttackGuardService.active.values()].find(item=>item.source===target&&item.expiresAt>now);
        AttackGuardService.parryFx(target,packet.x,packet.y,now);
        if(guard){
          const blockedShot=shot||{
            source,attack:{id:packet.attackId},networkKey:packet.projectileKey,
            volley:{execution:{sequence:packet.executionSequence}}
          };
          AttackGuardService.registerBlockOccurrence(guard,AttackGuardService.projectileBlockGroupKey(blockedShot,guard),now);
        }
      }
      if(source.character?.reactiveEquipment&&EntitySimulationAuthorityService.isLocal(source)){
        const group=Number(packet.executionSequence)>0
          ?`${source.id}:${packet.attackId}:execution:${packet.executionSequence}`
          :`${source.id}:${packet.attackId}:projectile:${packet.projectileKey}`;
        ReactiveEquipmentService.blocked(source,packet.targetId,group);
      }
    }
    if(packet.outcome==='body'&&shot&&target?.alive&&
      NetworkHitAuthorityService.targetAuthoritative(target)&&
      (Number(target.roundRespawns)||0)===packet.targetRespawns){
      const contact={...shot,x:packet.x,y:packet.y,prevX:packet.fromX,prevY:packet.fromY};
      const contactAt=packet.localContactAt??now;
      const protection=target._roundSpawnProtection;
      const spawnProtected=protection&&protection.life===packet.targetRespawns&&
        contactAt>=protection.start&&contactAt<protection.end;
      const pull=target._pullProtection;
      const pullProtected=pull?.round===record.round&&
        pull.life===packet.targetRespawns&&contactAt>=pull.start&&contactAt<pull.end;
      if(!spawnProtected&&!pullProtected&&
        !JustDodgeService.confirmProjectileAt(target,contact,contactAt,now)&&
        !packet.protectedAtContact){
        ProjectileService.hitTarget(contact,target,'outbound','confirmed');
      }
    }
    if(live)ProjectileStateService.remove(live);
    return true;
  },
  onlineTerminal(projectile){
    return projectile?.behavior?.impact?.authoritativeTerminal===true&&projectile.networkKey&&
      Training.sessionMode==='online'&&OnlineDuelService.active&&!OnlineDuelService.roundResolving;
  },
  replicaClosed(projectile){
    const recalled=projectile.source?._terminalProjectileImpacts?.get(projectile.networkKey);
    if(recalled?.ownerRecalled&&recalled.round===OnlineDuelService.roundToken)return true;
    if(this.sharedDirectContact(projectile)){
      const record=projectile.source._terminalProjectileImpacts?.get(projectile.networkKey);
      if(record?.round===OnlineDuelService.roundToken&&record.state==='committed')return true;
    }
    if(!this.onlineTerminal(projectile))return false;
    const record=projectile.source._terminalProjectileImpacts?.get(projectile.networkKey);
    return record?.round===OnlineDuelService.roundToken&&
      record.state==='committed';
  },
  boundaryFieldReason(projectile){
    const impact=projectile?.behavior?.impact,field=impact?.field;
    if(!field||field.anchorMode==='projectile-path')return '';
    for(const reason of ['boundary','range']){
      if(this.allowsReason(impact,reason)&&this.allowsReason(field,reason))return reason;
    }
    return '';
  },
  remainingFuse(projectile,now=performance.now()){
    const fuse=projectile?.behavior?.impact?.fuse;
    if(!fuse)return null;
    const arrivalDelay=Math.max(0,Number(fuse.arrivalDelay)||0);
    const total=Math.max(0,Number(fuse.range)||0)/Math.max(.001,Number(fuse.speed)||0)*GAME_DATA.frameMs+arrivalDelay;
    if(Number.isFinite(projectile.impactFuseRemaining))return Math.max(0,Math.min(total,projectile.impactFuseRemaining));
    if(Number(projectile.travel)>=Number(fuse.range)-.001)return arrivalDelay;
    const elapsed=Number.isFinite(projectile.createdAt)?Math.max(0,now-projectile.createdAt):
      Math.max(0,Number(projectile.travel)||0)/Math.max(.001,Number(fuse.speed)||0)*GAME_DATA.frameMs;
    return Math.max(arrivalDelay,total-elapsed);
  },
  allowsReason(impact,reason){
    const reasons=impact?.reasons;
    if(!Array.isArray(reasons)||reasons.length===0)return true;
    // Target-point arrival has both names in existing projectile callers.
    const canonical=value=>String(value)==='target-point'?'arrival':String(value);
    return reasons.some(value=>canonical(value)===canonical(reason));
  },
  cancelPending(source,projectileKey,now=performance.now()){
    const pending=source?._pendingProjectileImpacts;
    const key=String(projectileKey||'');
    const token=pending?.get(key);
    if(!token||now>=token.until)return false;
    token.cancelled=true;
    pending.delete(key);
    for(const effectKey of token.effectKeys)EffectSpawnService.removeKey(effectKey);
    return true;
  },
  correctGuardPath(source,projectileKey,point){
    const cancelled=this.cancelPending(source,projectileKey);
    if(!source?.actionState||!projectileKey||!point||
      !Number.isFinite(point.x)||!Number.isFinite(point.y))return false;
    const prefix=`projectile-impact:${String(projectileKey)}:`;
    const now=performance.now();
    let corrected=cancelled;
    for(const state of source.actionState.values()){
      if(state?.kind!==InstalledAreaFieldService.KIND||state.phase!=='point'||
        !String(state.instanceId||'').startsWith(prefix)||
        state.module?.anchorMode!=='projectile-path')continue;
      const dx=point.x-state.pointX,dy=point.y-state.pointY;
      const range=Math.min(Number(state.module.range)||0,Math.hypot(dx,dy));
      const module={...state.module,range,angle:Math.atan2(dy,dx),liveProjectilePath:false,
        presentation:state.module.presentation?{...state.module.presentation,range}:null};
      const broadcast=EntitySimulationAuthorityService.isLocal(source);
      if(range<.001){InstalledAreaFieldService.clearState(source,state,{broadcast});}
      else if(state.endsAt>now){
        InstalledAreaFieldService.activatePoint(source,module,{x:state.pointX,y:state.pointY},
          {attack:state.attack,execution:state.execution,instanceId:state.instanceId,now,broadcast,preserveState:true});
      }
      corrected=true;
    }
    // RMB and other consumers must reuse the actual stopped path, not its old full range.
    for(const history of source._recentProjectilePathFields?.values?.()||[]){
      for(const entry of history){
        if(entry.projectileKey!==String(projectileKey))continue;
        const dx=point.x-entry.pointX,dy=point.y-entry.pointY;
        const range=Math.min(Number(entry.module.range)||0,Math.hypot(dx,dy));
        entry.module={...entry.module,range,angle:Math.atan2(dy,dx),liveProjectilePath:false,
          presentation:entry.module.presentation?{...entry.module.presentation,range}:null};
        corrected=true;
      }
    }
    return corrected;
  },
  updatePath(projectile){
    if(projectile?.behavior?.impact?.field?.liveProjectilePath!==true)return;
    this.resolve(projectile,'path-progress');
  },
  resolve(projectile,reason='impact',{committed=false}={}){
    const impact=projectile?.behavior?.impact;
    if(!impact)return false;
    if(!this.allowsReason(impact,reason))return false;
    if(reason==='target'&&impact.requireSuccessfulHit===true&&projectile.hadHit!==true)return false;

    const source=projectile.source;
    if(impact.authoritativeTerminal===true&&source&&projectile.networkKey&&
       Training.sessionMode==='online'&&OnlineDuelService.active){
      if(!committed&&!EntitySimulationAuthorityService.isLocal(source))return false;
      const record=this.terminalRecord(source,projectile.networkKey);
      if(record.state!=='open')return false;
      record.state='committed';
      if(!committed)OnlineDuelService.sendProjectileImpactConfirmed(projectile,reason,{terminalCommit:true});
    }
    const pathProgress=reason==='path-progress'&&impact.field?.liveProjectilePath===true;
    const guardPathCorrection=
      projectile.impactResolved===true&&
      String(reason||'impact')==='guard'&&
      impact.resolveOnGuard===true&&
      String(impact.field?.anchorMode||'')==='projectile-path';

    if(guardPathCorrection)projectile.impactResolved=false;

    if(projectile.impactResolved===true)return false;
    // 확정 피해와 확정 착탄 패킷이 서로 다른 carrier로 재생돼도 한 폭약은 한 번만 착탄한다.
    const terminalShot=impact.authoritativeTerminal===true;
    if(source&&(source.alive||terminalShot)&&!pathProgress&&impact.oncePerProjectile===true&&projectile.networkKey){
      const keys=source._resolvedProjectileImpactKeys||(source._resolvedProjectileImpactKeys=new Set());
      const key=String(projectile.networkKey);
      if(keys.has(key))return false;
      keys.add(key);
      while(keys.size>2048)keys.delete(keys.values().next().value);
    }
    if(!pathProgress)projectile.impactResolved=true;

    if(
      !pathProgress&&source&&
      projectile.targetPreview&&
      source.attackPreview
    ){
      source.attackPreview=null;
    }

    if(!source||(!source.alive&&!terminalShot))return false;

    let point={x:Number(projectile.x)||0,y:Number(projectile.y)||0};
    if(impact.field&&impact.field.anchorMode!=='projectile-path'&&
      (reason==='boundary'||reason==='wall')){
      const gap=Math.max(1,Number(projectile.radius)||0);
      const x=Math.max(gap,Math.min(WorldBoundsService.width()-gap,point.x));
      const y=Math.max(gap,Math.min(WorldBoundsService.height()-gap,point.y));
      point=WorldGeometryService.nearestOpenPoint(x,y,gap)||{x,y};
    }
    const angle=
      Number.isFinite(Number(projectile.angle))
        ?Number(projectile.angle)
        :Math.atan2(
          Number(projectile.vy)||0,
          Number(projectile.vx)||0
        );

    let resolved=false;
    const preparedAttacks=new Map();
    let pendingToken=null;
    const pendingKey=String(projectile.networkKey||'');
    if(impact.cancelDelayedOnRemove===true&&pendingKey){
      const pending=source._pendingProjectileImpacts||(source._pendingProjectileImpacts=new Map());
      for(const [key,token] of pending){
        if(token.until<=performance.now())pending.delete(key);
      }
      pendingToken={until:performance.now(),cancelled:false,effectKeys:[]};
      pending.set(pendingKey,pendingToken);
    }


    const fieldBeforeAttacks=
      String(impact.fieldOrder||'after-attacks')===
      'before-attacks';

    const resolveImpactField=()=>{
      if(
        !impact.field||
        (
          Array.isArray(impact.field.reasons)&&
          impact.field.reasons.length>0&&
          !pathProgress&&!impact.field.reasons.includes(String(reason||'impact'))
        )
      )return false;

      // 온라인 원격 공격 재생은 투사체 궤적/충돌 AttackSpec만 재현한다.
      // point field는 source 권위 측 InstalledAreaFieldService가 field-point-spawn으로
      // 별도 동기화하므로 여기서 다시 생성하면 상대 화면에 같은 장판이 두 개 생긴다.
      if(
        Training.sessionMode==='online'&&
        !EntitySimulationAuthorityService.isLocal(source)
      ){
        return false;
      }

      let field=impact.field;
      if(field.attackId&&field.damageOnTrigger!==false&&field.triggerOnEnter!==true){
        field={...field,delayProjectileFieldEntry:true};
      }
      const rangeRef=field.rangeRef;

      if(rangeRef?.type==='impact-attack-range'){
        const linkedAttackId=String(rangeRef.attackId||'');
        let linkedAttack=
          preparedAttacks.get(linkedAttackId)||
          null;

        if(!linkedAttack&&linkedAttackId){
          const linkedBaseAttack=this.attackById(
            source,
            linkedAttackId
          );
          if(linkedBaseAttack){
            linkedAttack=AugmentService.prepareAttack(
              source,
              linkedBaseAttack,
              performance.now()
            );
            preparedAttacks.set(
              linkedAttackId,
              linkedAttack
            );
          }
        }

        const linkedArea=
          linkedAttack
            ?AttackModuleService.module(
              linkedAttack,
              'delivery.area'
            )
            :null;
        const linkedRange=Math.max(
          0,
          Number(linkedArea?.range)||
          Number(linkedAttack?.range)||
          Number(field.range)||
          0
        );

        field=field.triggerResolveRangeFromAttack===true
          ?{
            ...field,
            triggerResolveRange:linkedRange
          }
          :{
            ...field,
            range:linkedRange,
            presentation:field.presentation
              ?{
                ...field.presentation,
                r:linkedRange,
                range:linkedRange,
                maxR:linkedRange
              }
              :field.presentation
          };
      }

      let fieldPoint=point;
      if(String(field.anchorMode||'')==='projectile-path'){
        const origin={
          x:Number(projectile.origin?.x),
          y:Number(projectile.origin?.y)
        };
        if(Number.isFinite(origin.x)&&Number.isFinite(origin.y)){
          const dx=point.x-origin.x;
          const dy=point.y-origin.y;
          const pathRange=Math.hypot(dx,dy);
          if(pathRange<.001)return false;
          const pathAngle=Math.atan2(dy,dx);
          const fieldDuration=Math.max(
            GAME_DATA.frameMs,
            Number(field.duration)||GAME_DATA.frameMs
          );
          const projectileSpeed=Math.max(
            .001,
            Number(projectile.baseSpeed)||
            Math.hypot(Number(projectile.vx)||0,Number(projectile.vy)||0)
          );
          const revealDuration=(pathRange/projectileSpeed)*GAME_DATA.frameMs;
          const pathTimeline=
            pathProgress&&field.liveProjectilePath===true
              ?null
              :field.pathTimeline&&typeof field.pathTimeline==='object'
                ?{
                  ...field.pathTimeline,
                  revealRatio:Math.max(
                    .001,
                    Math.min(.49,revealDuration/fieldDuration)
                  )
                }
                :field.pathTimeline;
          fieldPoint=origin;
          field={
            ...field,
            // 비행 중에는 경로가 계속 늘어나지만 최종 종료 뒤에는
            // 고정된 잔향으로 전환해야 pathTimeline의 fade 구간이 동작한다.
            liveProjectilePath:pathProgress&&field.liveProjectilePath===true,
            range:pathRange,
            angle:pathAngle,
            pathTimeline,
            presentation:field.presentation
              ?{
                ...field.presentation,
                range:pathRange
              }
              :field.presentation
          };

          if(field.retainRecentPath===true&&!pathProgress){
            if(!(source._recentProjectilePathFields instanceof Map)){
              source._recentProjectilePathFields=new Map();
            }
            const historyKey=String(field.stateKey||'projectile-path');
            const history=source._recentProjectilePathFields.get(historyKey)||[];
            const projectileKey=String(projectile.networkKey||'');
            if(projectileKey){
              for(let index=history.length-1;index>=0;index--){
                if(history[index].projectileKey===projectileKey)history.splice(index,1);
              }
            }
            history.unshift({
              projectileKey,
              pointX:origin.x,
              pointY:origin.y,
              startedAt:performance.now(),
              module:{...field}
            });
            const limit=Math.max(
              1,
              Math.floor(Number(field.recentPathLimit)||3)
            );
            history.length=Math.min(history.length,limit);
            source._recentProjectilePathFields.set(historyKey,history);
          }
        }
      }

      const fieldAttackId=String(field.attackId||'');
      const fieldBaseAttack=fieldAttackId
        ?this.attackById(source,fieldAttackId)
        :null;
      const fieldAttack=fieldBaseAttack
        ?AugmentService.prepareAttack(
          source,
          fieldBaseAttack,
          performance.now()
        )
        :null;
      const fieldNow=performance.now();
      const impactFieldInstanceId=
        `projectile-impact:${String(projectile.networkKey||'projectile')}:${InstalledAreaFieldService.baseKey(field)}`;
      const livePathBroadcastInterval=
        Math.max(
          GAME_DATA.frameMs,
          Number(field.liveProjectilePathBroadcastInterval)||
          GAME_DATA.frameMs
        );
      const shouldBroadcastPath=
        !pathProgress||
        fieldNow-
          (projectile.pathFieldSentAt||-Infinity)>=
          livePathBroadcastInterval;

      const state=InstalledAreaFieldService.activatePoint(
        source,
        {...field,ideaProjectileKey:projectile.networkKey},
        fieldPoint,
        {
          attack:fieldAttack,
          execution:projectile.volley?.execution||null,
          instanceId:impactFieldInstanceId,
          now:fieldNow,
          preserveState:reason==='guard',
          broadcast:shouldBroadcastPath
        }
      );
      if(shouldBroadcastPath){
        projectile.pathFieldSentAt=fieldNow;
      }

      if(
        state&&
        field.bindToProjectile===true
      ){
        projectile.boundFieldInstanceId=
          String(state.instanceId||'');
      }

      if(
        state&&
        field.triggerImmediately===true&&
        state.kind===InstalledAreaFieldService.KIND
      ){
        InstalledAreaFieldService.updateState(
          source,
          state,
          fieldNow
        );
      }

      return !!state;
    };

    if(pathProgress)return resolveImpactField();

    if(
      fieldBeforeAttacks&&
      resolveImpactField()
    ){
      resolved=true;
    }
    const reasonAttackIds=
      impact.reasonAttackIds?.[
        String(reason||'impact')
      ]||[];

    const linkedAttackIds=[
      ...(impact.attackIds||[]),
      ...reasonAttackIds
    ];

    for(const attackId of linkedAttackIds){
      if(impact.broadcastLinked===true&&!EntitySimulationAuthorityService.isLocal(source))continue;
      const attackKey=String(attackId||'');
      let attack=preparedAttacks.get(attackKey)||null;

      if(!attack){
        const baseAttack=this.attackById(
          source,
          attackKey
        );
        if(!baseAttack)continue;

        attack=AugmentService.prepareAttack(
          source,
          ProgressScaledAttackService.resolve(
            source,
            baseAttack
          ),
          performance.now()
        );
        preparedAttacks.set(
          attackKey,
          attack
        );
      }

      const remainingFuse=this.remainingFuse(projectile);
      if(remainingFuse!==null){
        if(remainingFuse<=0&&(attack.modules||[]).some(m=>m.durationFromProjectileFuse===true))continue;
        attack={...attack,modules:(attack.modules||[]).map(module=>({ ...module,
          ...(module.delayFromProjectileFuse===true?{delay:remainingFuse}:{}),
          ...(module.durationFromProjectileFuse===true?{duration:remainingFuse}:{})
        }))};
      }
      if(impact.broadcastLinked===true){
        const spread=Number(impact.randomSpread)||0;
        // Copy confirmed parent hits, never share the children's accumulating hit sets.
        // trajectoryHitAt also includes target-authority confirmations received online.
        const excludedTargetIds=impact.excludeHitTargets===true
          ?[...new Set([...(projectile.volley?.execution?.hitTargets||[]),
            ...(projectile.trajectoryHitAt?.keys?.()||[])])].map(String):[];
        attack={...attack,modules:(attack.modules||[]).map(module=>
          module.type==='delivery.projectile'?{...module,origin:{type:'point',...point},
            ...(impact.excludeHitTargets===true?{excludedTargetIds}: {})}:
          module.type==='pattern.scatter'&&spread>0?{...module,angles:[-Math.random()*spread,Math.random()*spread]}:module)};
        TriggeredAttackService.execute(source,attack,angle+(Number(impact.angleOffset)||0),{
          targetPoint:point,originAttack:projectile.attack,attackGroupSequence:projectile.volley?.execution?.attackGroupSequence??projectile.volley?.execution?.sequence,hitGroupSequence:impact.shareHitTargets===true?projectile.volley?.execution?.sequence:null
        });
        resolved=true;continue;
      }
      const delivery=AttackModuleService.module(
        attack,
        'delivery.area'
      );

      const execution=
        AttackExecutionService.create(
          source,
          attack,
          angle
        );
      const originalDamage=projectile.volley?.execution?.sourceBaseDamageSnapshot;
      if(Number.isFinite(originalDamage))execution.sourceBaseDamageSnapshot=originalDamage;
      execution.originAttackTags=TagService.attackTags(projectile.attack);
      if(impact.shareHitTargets===true)AttackExecutionService.shareHits(execution,projectile.volley?.execution);
      execution.attackGroupSequence=projectile.volley?.execution?.attackGroupSequence??projectile.volley?.execution?.sequence;
      execution.ideaProjectileKey=projectile.networkKey;
      execution.projectileImpactReason=String(reason||'impact');
      execution.projectileImpactPoint={...point};
      execution.targetPoint={...point};

      AttackExecutionService.setImpactOrigin(
        execution,
        {
          mode:'point',
          x:point.x,
          y:point.y
        }
      );
      AttackExecutionService.setKoOrigin(
        execution,
        {
          mode:'point',
          x:point.x,
          y:point.y
        }
      );

      const areaModule=delivery
        ?{...delivery}
        :null;
      const volley={
        execution,
        total:1,
        resolved:0,
        hits:0,
        finished:false
      };

      const executeImpactAttack=()=>{
        if(pendingToken?.cancelled===true||(!source.alive&&!terminalShot))return;
        const impactAngle=
          Number(angle||0)+
          (Number(areaModule?.angleOffset)||0);

        if(areaModule){
          AreaAttackService.execute(
            source,
            attack,
            impactAngle,
            areaModule,
            volley,
            {
              geometrySource:point
            }
          );
        }else{
          AttackModuleService.deliver(
            source,
            attack,
            impactAngle,
            volley
          );
        }

        AttackModuleService.afterAttack(
          source,
          attack,
          impactAngle,
          execution
        );
        if(pendingToken){
          for(const module of attack.modules||[]){
            if(module.type==='effect.spawn'&&module.stateKey){
              pendingToken.effectKeys.push(`attack-effect:${source.id}:${execution.sequence}:${module.stateKey}`);
            }
          }
        }

      };
      const impactDelay=Math.max(
        0,
        Number(delivery?.delay)||0
      );
      if(impactDelay>0){
        const at=performance.now()+impactDelay;
        if(pendingToken)pendingToken.until=Math.max(pendingToken.until,at);
        SimulationScheduleService.scheduleContinuation({
          at,
          source,
          lifetime:'world',
          continue:()=>{
            executeImpactAttack();
            if(pendingToken&&performance.now()>=pendingToken.until&&source._pendingProjectileImpacts?.get(pendingKey)===pendingToken){
              source._pendingProjectileImpacts.delete(pendingKey);
            }
          }
        });
      }else{
        executeImpactAttack();
      }
      resolved=true;
    }



    if(
      !fieldBeforeAttacks&&
      resolveImpactField()
    ){
      resolved=true;
    }

    if(
      impact.summonRelocate&&
      EntitySimulationAuthorityService
        .isLocal(source)
    ){
      const stateKey=
        String(
          impact.summonRelocate.stateKey||
          ''
        );
      const owner=
        EntityService.owner(source)||
        source;
      const summon=
        source?.kind==='summon'&&
        String(source.summonStateKey||'')===stateKey
          ?source
          :stateKey
            ?SummonDeployService.entity(
              owner,
              stateKey
            )
            :null;

      if(summon){
        summon.x=point.x;
        summon.y=point.y;
        if(summon.forcedMotion){
          MovementService.finalizeForcedMotion(summon);
        }

        const summonState=
          SummonDeployService.state(
            owner,
            stateKey,
            false
          );
        if(summonState){
          const summonSpec=
            summon.summonSpec||
            null;

          if(
            summonSpec?.modeState?.stateKey&&
            impact.summonRelocate.commandMode
          ){
            ModeStateService.set(
              owner,
              String(
                summonSpec.modeState.stateKey
              ),
              String(
                impact.summonRelocate.commandMode
              ),
              String(
                summonSpec.modeState.initial||
                ''
              )
            );
          }

          summonState.x=point.x;
          summonState.y=point.y;
        }
        MovementAbilityService.clear(
          summon
        );
        MovementService.resolveEmbedded(
          summon
        );

        const presentation=
          impact.summonRelocate.presentation;
        if(
          presentation&&
          typeof presentation==='object'
        ){
          EffectSpawnService.spawn(
            {
              ...EffectSpawnService
                .definitionSnapshot(
                  presentation
                ),
              x:point.x,
              y:point.y,
              sourceEntityId:source.id
            },
            {source}
          );
        }

        const arrivalPreview=
          impact.summonRelocate.arrivalPreview;
        if(
          arrivalPreview&&
          typeof arrivalPreview==='object'
        ){
          const previewAngle=
            arrivalPreview.direction==='projectile'
              ?angle
              :(
                Number.isFinite(Number(arrivalPreview.angle))
                  ?Number(arrivalPreview.angle)
                  :angle
              );
          EffectSpawnService.spawn(
            {
              type:'effectShape',
              shape:'rect',
              x:point.x+
                Math.cos(previewAngle)*
                Math.max(
                  0,
                  Number(arrivalPreview.length)||180
                )/2,
              y:point.y+
                Math.sin(previewAngle)*
                Math.max(
                  0,
                  Number(arrivalPreview.length)||180
                )/2,
              angle:previewAngle,
              width:
                Math.max(
                  1,
                  Number(arrivalPreview.length)||180
                ),
              height:
                Math.max(
                  1,
                  Number(arrivalPreview.width)||24
                ),
              fillStyle:
                String(
                  arrivalPreview.fillStyle||
                  'rgba(200,216,240,.12)'
                ),
              start:performance.now(),
              dur:
                Math.max(
                  GAME_DATA.frameMs,
                  Number(arrivalPreview.duration)||220
                ),
              sourceEntityId:source.id
            },
            {source}
          );
        }

        resolved=true;
      }
    }

    if(
      impact.sourceRelocate&&
      (
        !Array.isArray(impact.sourceRelocate.reasons)||
        impact.sourceRelocate.reasons.length===0||
        impact.sourceRelocate.reasons.includes(String(reason||'impact'))
      )&&
      EntitySimulationAuthorityService.isLocal(source)
    ){
      const relocate=impact.sourceRelocate;
      const delay=Math.max(0,Number(relocate.delay)||0);
      const duration=Math.max(
        GAME_DATA.frameMs,
        Number(relocate.duration)||140
      );
      const beginRelocate=()=>{
        if(!source?.alive)return;

        const forwardOffset=
          Number.isFinite(Number(relocate.forwardOffset))
            ?Number(relocate.forwardOffset)
            :0;
        const relocatePoint={
          x:Number(point.x)+Math.cos(angle)*forwardOffset,
          y:Number(point.y)+Math.sin(angle)*forwardOffset
        };

        MovementAbilityService.start(
          source,
          {
            type:'movement.move',
            stateKey:String(
              relocate.stateKey||
              'projectile-impact-source-relocate'
            ),
            replaceActive:relocate.replaceActive===true,
            blocksAction:relocate.blocksAction===true,
            trajectory:relocate.trajectory||null,
            evasionUntargetable:relocate.evasionUntargetable===true,
            buffs:Array.isArray(relocate.buffs)?relocate.buffs:[],
            direction:'target-point',
            duration,
            tags:Array.isArray(relocate.tags)
              ?[...relocate.tags]
              :['이동기'],
            collision:{
              passWalls:true,
              passEnemies:true,
              ...(relocate.collision||{})
            },
            resolveOverlapOnEnd:
              relocate.resolveOverlapOnEnd!==false,
            presentation:
              relocate.presentation||null,
            onEndAttackIds:
              Array.isArray(relocate.onEndAttackIds)
                ?relocate.onEndAttackIds
                :[]
          },
          angle,
          {
            targetPoint:relocatePoint,
            angle,
            executionSequence:
              projectile.volley?.execution?.sequence||0
          },
          performance.now()
        );
      };

      if(delay>0){
        SimulationScheduleService.scheduleContinuation({
          at:performance.now()+delay,
          source,
          continue:beginRelocate
        });
      }else{
        beginRelocate();
      }
      resolved=true;
    }

    if(
      impact.cooldown&&
      EntitySimulationAuthorityService.isLocal(source)
    ){
      const cooldown=impact.cooldown;
      const reasons=Array.isArray(cooldown.reasons)?cooldown.reasons:[];
      if(
        reasons.length===0||
        reasons.includes(String(reason||'impact'))
      ){
        const attackId=String(cooldown.attackId||projectile.attack?.id||'');
        if(attackId){
          source.cooldowns.set(
            attackId,
            performance.now()+Math.max(0,Number(cooldown.duration)||0)
          );
        }
      }
    }

    return resolved;
  }
});
