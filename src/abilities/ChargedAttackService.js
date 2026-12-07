



// ChargedAttackService: 홀드 시간·공격 발동 비용·릴리스 수치를 하나의 범용 차징 공격 상태로 관리한다.
const ChargedAttackService=Object.freeze({
  KIND:'charged-attack-state',
  state(entity,stateKey='charge:primary'){
    const value=entity?.actionState?.get(stateKey)||null;
    return value?.kind===this.KIND?value:null;
  },
  states(entity){
    if(!entity?.actionState)return [];
    const result=[];
    for(const value of entity.actionState.values()){
      if(value?.kind===this.KIND)result.push(value);
    }
    return result;
  },
  attack(entity,state){
    return AbilityService.attackById(entity?.character,state?.attackId);
  },
  maxProgress(attack){
    return Math.max(1,Number(attack?.charge?.maxProgress)||1);
  },
  resourceProgressCap(entity,state,attack,now=performance.now()){
    const maxProgress=this.maxProgress(attack);
    const charge=attack?.charge||{};
    if(!entity||state?.freeAttack===true)return maxProgress;

    const multiplier=AugmentService.attackAdjustmentTotals(entity,attack,now,{
      resourceConditionSnapshot:state?.resourceConditionSnapshot
    }).costMultiplier;
    if(multiplier<=0)return maxProgress;

    const budget=StaminaService.nominalBudget(entity,now)/multiplier;
    const minimum=Math.max(0,Number(charge.costMin??attack.cost??0));
    const maximum=Math.max(minimum,Number(charge.costMax??minimum));
    const fullCost=Number(charge.fullCost);
    const stages=charge.costStages||[];
    const clamp=progress=>Math.max(0,Math.min(maxProgress,progress));

    if(!stages.length&&!Number.isFinite(fullCost)&&maximum>minimum){
      return clamp((budget-minimum)/(maximum-minimum)*maxProgress);
    }

    const targetCost=Math.max(maximum,Number.isFinite(fullCost)?fullCost:0,
      ...stages.map(stage=>Number(stage.cost)||0));
    let cap=targetCost>0?clamp(budget/targetCost*maxProgress):maxProgress;
    for(const stage of stages){
      const threshold=Number(stage.progress);
      if(threshold>0&&Number(stage.cost)>budget+1e-6){
        cap=Math.min(cap,threshold-1e-6);
      }
    }
    return cap;
  },
  progress(state,attack,now=performance.now()){
    const maxProgress=this.maxProgress(attack);
    if(Number.isFinite(state?.frozenProgress)){
      return Math.max(0,Math.min(maxProgress,state.frozenProgress));
    }
    const duration=Math.max(1,Number(attack?.charge?.duration)||1);
    const timeProgress=Math.max(
      0,
      Math.min(
        maxProgress,
        (now-Number(state?.startedAt||now))/duration*maxProgress
      )
    );
    const resourceCap=Number(state?.resourceProgressCap);
    return Number.isFinite(resourceCap)
      ?Math.min(
        timeProgress,
        Math.max(0,Math.min(maxProgress,resourceCap))
      )
      :timeProgress;
  },
  lerp(pair,progress,fallback){
    if(!pair||typeof pair!=='object')return fallback;
    const from=Number(pair.from);
    const to=Number(pair.to);
    if(!Number.isFinite(from)||!Number.isFinite(to))return fallback;
    return from+(to-from)*progress;
  },
  dynamicSpec(attack,progress){
    const charge=attack?.charge||{};
    const maxProgress=this.maxProgress(attack);
    const resolvedProgress=Math.max(
      0,
      Math.min(maxProgress,Number(progress)||0)
    );
    const normalizedProgress=
      maxProgress>0
        ?resolvedProgress/maxProgress
        :0;
    let full=
      resolvedProgress>=1&&
      charge.fullSpec&&
      typeof charge.fullSpec==='object'
        ?charge.fullSpec
        :null;
    let stageThreshold=-Infinity;
    for(const stage of charge.stages||EMPTY_RUNTIME_ITEMS){
      const threshold=Number(stage.progress);
      if(Number.isFinite(threshold)&&threshold<=resolvedProgress&&threshold>=stageThreshold&&stage.spec){
        stageThreshold=threshold;full=stage.spec;
      }
    }

    const range=full&&Number.isFinite(Number(full.range))
      ?Number(full.range)
      :this.lerp(
        charge.range,
        normalizedProgress,
        Number(attack?.range)||0
      );
    let damageRatio=full&&Number.isFinite(Number(full.damageRatio))
      ?Number(full.damageRatio)
      :this.lerp(
        charge.damageRatio,
        normalizedProgress,
        Number(attack?.damageRatio)||0
      );
    const damageStep=Number(charge.damageRatio?.step);
    if(damageStep>0&&Number.isFinite(damageStep)){
      damageRatio=Math.floor(damageRatio/damageStep+1e-9)*damageStep;
    }
    const projectileSpeed=this.lerp(
      charge.projectileSpeed,
      normalizedProgress,
      Number(AttackModuleService.projectile(attack)?.speed)||0
    );
    const pierceWallsAt=Number(charge.pierceWallsAt);
    const modules=Array.isArray(full?.modules)
      ?[...full.modules]
      :(attack?.modules||[]).map(module=>{
        const type=AttackModuleService.type(module);
        if(type==='pattern.scatter'&&(charge.pelletCount||charge.spread)){
          const count=this.lerp(charge.pelletCount,normalizedProgress,Number(module.count)||1);
          const spread=this.lerp(charge.spread,normalizedProgress,Number(module.spread)||0);
          return {...module,count:Math.max(1,Math.floor(count)),spread:Math.max(0,spread)};
        }
        if(type==='delivery.area')return {...module,range};
        if((type==='delivery.projectile'||type==='delivery.range-projectile')&&Number.isFinite(projectileSpeed)){
          return {...module,speed:projectileSpeed};
        }
        if(type==='projectile.pierce'&&Number.isFinite(pierceWallsAt)){
          return {...module,walls:resolvedProgress>=pierceWallsAt};
        }
        return module;
      });

    // Same declarative numeric module scaling used by range/progress variants.
    for(let index=0;index<modules.length;index++){
      for(const value of charge.moduleValues||EMPTY_RUNTIME_ITEMS){
        if(value.type!==modules[index]?.type)continue;
        if(value.index!==undefined&&Number(value.index)!==index)continue;
        const resolved=this.lerp(value,normalizedProgress,Number(modules[index][value.property])||0);
        modules[index]={...modules[index],[String(value.property)]:resolved};
      }
    }

    return {
      ...attack,
      ...(full||{}),
      id:attack.id,
      tags:attack.tags,
      charge:attack.charge,
      range,
      damageRatio,
      resolvedChargeProgress:resolvedProgress,
      cost:0,
      modules
    };
  },
  stageCost(charge,progress){
    if(!Array.isArray(charge?.costStages)||!charge.costStages.length)return null;
    let cost=null,threshold=-Infinity;
    for(const stage of charge.costStages){
      const at=Number(stage.progress),value=Number(stage.cost);
      if(Number.isFinite(at)&&Number.isFinite(value)&&at<=progress&&at>=threshold){
        threshold=at;cost=Math.max(0,value);
      }
    }
    return cost;
  },
  syncPreview(entity,state,attack,angle,now=performance.now()){
    if(
      !entity||
      !state||
      !attack?.charge||
      !EntitySimulationAuthorityService.isLocal(entity)
    )return false;

    const resolvedAngle=Number(angle);
    if(Number.isFinite(resolvedAngle))state.angle=resolvedAngle;

    const progress=this.progress(state,attack,now);
    const continuousPreview=!!attack.charge.preview;
    const fullOnlyPreview=
      attack.charge.previewAtFull===true&&
      progress>=1;

    if(!continuousPreview&&!fullOnlyPreview){
      if(entity.attackPreview)entity.attackPreview=null;
      return false;
    }

    const dynamic=this.dynamicSpec(attack,progress);
    let previewOptions=null;
    if(attack.previewProjectilePaths===true&&attack.charge.targetPoint===true&&entity===Training.player){
      const waypoint=attack.modules.find(module=>module.type==='projectile.waypoint-path'&&module.appendExisting===true);
      const projectile=waypoint&&ProjectileStateService.get(entity,waypoint.stateKey);
      const projectileOrigin=projectile
        ?projectile.behavior?.waypoint?.queue?.at(-1)||projectile.targetPoint||projectile
        :entity;
      previewOptions={targetPoint:Training.mouseWorld(),projectileOrigin};
    }
    entity.attackPreview=AttackPreviewService.fromAttack(
      entity,
      dynamic,
      Number.isFinite(state.angle)?state.angle:0,
      now+Math.max(50,GAME_DATA.frameMs*2),
      entity.attackPreview,
      previewOptions
    );
    return true;
  },
  start(context,module){
    const source=context?.source;
    const attack=context?.attack;
    if(!source?.actionState||!attack?.charge)return false;
    const stateKey=String(module?.stateKey||'charge:primary');
    if(this.state(source,stateKey))return false;

    const now=Number(context.now)||performance.now();
    if(context.network!==true&&context.freeAttack!==true){
      AugmentService.update(source,now);
      // Check action availability now and the stamina cost on release.
      if(!AttackService.canUse(source,attack,{resourcePrepaid:true}))return false;
    }

    const resourceConditionSnapshot=AugmentService.captureResourceConditionSnapshot(source);
    source.actionState.set(stateKey,{
      kind:this.KIND,
      stateKey,
      attackId:attack.id,
      startedAt:now,
      resourceConditionSnapshot,
      freeAttack:context.freeAttack===true,
      frozenProgress:null,
      resourceProgressCap:null,
      cameraAimSuppressed:false,
      angle:Number.isFinite(Number(context.angle))?Number(context.angle):0
    });
    const startedState=this.state(source,stateKey);
    if(startedState){
      startedState.resourceProgressCap=
        this.resourceProgressCap(
          source,
          startedState,
          attack,
          now
        );
    }
    const selfStatus=attack.charge.selfStatus;
    if(selfStatus?.type&&COMBAT_STATUS_DEFS[selfStatus.type]){
      CCService.add(
        source,
        String(selfStatus.type),
        Infinity,
        `charge:${stateKey}:self-status`,
        {sourceEntityId:source.id}
      );
    }
    this.syncPreview(
      source,
      this.state(source,stateKey),
      attack,
      context.angle,
      now
    );
    // 차징 시작 자체는 실제 공격이 아니므로 자연 체력 회복 대기시간을 초기화하지 않는다.
    // 실제 발사는 release() -> AttackService.execute()에서 기존대로 자연 회복을 중단한다.
    context.handled=true;
    return true;
  },
  update(entity,now=performance.now(),resolveAim=null){
    if(!entity?.actionState)return false;
    let changed=false;
    for(const state of this.states(entity)){
      const attack=this.attack(entity,state);
      const charge=attack?.charge;
      if(!charge)continue;

      const liveAngle=Number(
        resolveAim
          ?resolveAim()
          :entity?._remoteAimAngle
      );
      if(Number.isFinite(liveAngle))state.angle=liveAngle;

      if(state.queuedRelease&&!MovementAbilityService.active(entity)){
        this.releaseQueued(entity,now);
        changed=true;
        continue;
      }

      if(
        EntitySimulationAuthorityService.isLocal(entity)&&
        !Number.isFinite(state.frozenProgress)
      ){
        state.resourceProgressCap=
          this.resourceProgressCap(
            entity,
            state,
            attack,
            now
          );
      }

      this.syncPreview(entity,state,attack,state.angle,now);
      changed=true;
    }
    return changed;
  },
  releaseData(entity,ability,now=performance.now()){
    if(!entity||!ability)return null;
    this.update(entity,now);
    for(const state of this.states(entity)){
      if(state.attackId!==ability.attackId)continue;
      const attack=this.attack(entity,state);
      if(!attack)return null;
      const releaseModule=(ability.releaseTrigger?.modules||[]).find(
        module=>AttackModuleService.type(module)==='charge.attack.release'
      )||null;
      return {
        ...(attack.charge.targetPoint===true?{targetPoint:{...Training.mouseWorld()}}:{}),
        resolvedChargeProgress:this.progress(state,attack,now),
        deferredWhileMovement:
          releaseModule?.deferWhileMovement===true&&
          MovementAbilityService.active(entity)
      };
    }
    return null;
  },
  release(context,module){
    const source=context?.source;
    const stateKey=String(module?.stateKey||'charge:primary');
    const state=this.state(source,stateKey);
    const attack=context?.attack;
    if(!state||!attack?.charge)return false;
    if(context.network===true&&context.senderExecuted===false){
      this.cancel(source,{attackId:attack.id});
      context.handled=true;
      return false;
    }

    const now=Number(context.now)||performance.now();
    if(context.network!==true)this.update(source,now);

    if(module?.deferWhileMovement===true&&MovementAbilityService.active(source)){
      const frozen=this.progress(state,attack,now);
      state.frozenProgress=frozen;
      state.queuedRelease={
        angle:Number.isFinite(Number(context.angle))?Number(context.angle):Number(state.angle)||0,
        targetPoint:context.targetPoint||null,
        network:context.network===true,
        freeAttack:
          context.freeAttack===true||
          state.freeAttack===true,
        resolvedChargeProgress:Number.isFinite(Number(context.resolvedChargeProgress))
          ?Number(context.resolvedChargeProgress)
          :frozen
      };
      context.handled=true;
      context.executed=true;
      return true;
    }
    const networkProgress=Number(context.resolvedChargeProgress);
    const maxProgress=this.maxProgress(attack);
    const progress=Number.isFinite(networkProgress)
      ?Math.max(0,Math.min(maxProgress,networkProgress))
      :this.progress(state,attack,now);

    let resolvedProgress=progress;
    const freeAttack=context.freeAttack===true||state.freeAttack===true;
    const charge=attack.charge;
    const minCost=Math.max(0,Number(charge.costMin??attack.cost??0));
    const maxCost=Math.max(minCost,Number(charge.costMax??minCost));
    const stageCost=this.stageCost(charge,resolvedProgress);
    const fullCost=Number(charge.fullCost);
    const discreteCost=stageCost!==null||Number.isFinite(fullCost);
    if(context.network!==true&&!freeAttack&&!discreteCost&&maxCost>minCost){
      const multiplier=AugmentService.attackAdjustmentTotals(source,attack,now,{
        resourceConditionSnapshot:state.resourceConditionSnapshot
      }).costMultiplier;
      if(multiplier>0){
        const budget=StaminaService.nominalBudget(source,now)/multiplier;
        resolvedProgress=Math.min(resolvedProgress,
          Math.max(0,(budget-minCost)/(maxCost-minCost)*maxProgress));
      }
    }
    const cost=discreteCost
      ?(stageCost??(resolvedProgress>=1?Math.max(minCost,fullCost):minCost))
      :minCost+(maxCost-minCost)*resolvedProgress/maxProgress;

    source.actionState.delete(stateKey);
    const selfStatus=attack.charge.selfStatus;
    if(selfStatus?.type){
      CCService.removeSource(
        source,
        String(selfStatus.type),
        `charge:${stateKey}:self-status`
      );
    }
    source.attackPreview=null;
    const spec={...this.dynamicSpec(attack,resolvedProgress),cost};
    const result=AttackService.execute(
      source,
      spec,
      context.angle,
      {
        networkReplay:context.network===true,
        attackResult:context,
        executionSequence:context.executionSequence,
        networkAttackAdjustments:context.networkAttackAdjustments,
        abilityUseId:context.abilityUseId,
        freeAttack:
          context.freeAttack===true||
          state.freeAttack===true,
        targetPoint:context.targetPoint||null,
        resourceConditionSnapshot:
          state.resourceConditionSnapshot||
          null
      }
    );
    if(result){
      context.handled=true;
      context.executed=true;
      context.resolvedAttackId=spec.id;
      context.resolvedChargeProgress=resolvedProgress;
      if(context.usageTags instanceof Set){
        for(const tag of TagService.attackTags(spec)){
          context.usageTags.add(tag);
        }
      }
    }
    return result;
  },
  releaseQueued(entity,now=performance.now()){
    if(!entity?.actionState||MovementAbilityService.active(entity))return false;
    for(const state of this.states(entity)){
      const queued=state.queuedRelease;
      if(!queued)continue;
      state.queuedRelease=null;
      const attack=this.attack(entity,state);
      if(!attack)return false;
      const liveTargetPoint=
        EntitySimulationAuthorityService.isLocal(entity)&&Training.player===entity
          ?(()=>{
            const point=Training.mouseWorld();
            return {x:Number(point.x)||0,y:Number(point.y)||0};
          })()
          :(
            entity?._remoteAimTargetPoint&&
            Number.isFinite(Number(entity._remoteAimTargetPoint.x))&&
            Number.isFinite(Number(entity._remoteAimTargetPoint.y))
              ?{
                x:Number(entity._remoteAimTargetPoint.x),
                y:Number(entity._remoteAimTargetPoint.y)
              }
              :queued.targetPoint
          );
      return this.release({
        source:entity,
        attack,
        angle:Number.isFinite(Number(state.angle))?Number(state.angle):queued.angle,
        targetPoint:liveTargetPoint,
        network:queued.network,
        freeAttack:queued.freeAttack===true,
        resolvedChargeProgress:queued.resolvedChargeProgress,
        now
      },{stateKey:state.stateKey});
    }
    return false;
  },
  cancel(entity,ability=null){
    if(!entity?.actionState)return false;
    let removed=false;
    for(const [key,state] of entity.actionState){
      if(state?.kind!==this.KIND)continue;
      if(ability&&state.attackId!==ability.attackId)continue;
      const attack=this.attack(entity,state);
      const selfStatus=attack?.charge?.selfStatus;
      if(selfStatus?.type){
        CCService.removeSource(
          entity,
          String(selfStatus.type),
          `charge:${key}:self-status`
        );
      }
      entity.actionState.delete(key);
      removed=true;
    }
    if(removed)entity.attackPreview=null;
    return removed;
  },
  blocksMovement(entity){
    return false;
  },
  hasGauge(entity){
    for(const state of this.states(entity)){
      const attack=this.attack(entity,state);
      if(attack?.charge?.gauge)return true;
    }
    return false;
  },
  isFull(entity,now=performance.now()){
    for(const state of this.states(entity)){
      const attack=this.attack(entity,state);
      if(attack?.charge?.gauge&&this.progress(state,attack,now)>=this.maxProgress(attack))return true;
    }
    return false;
  },
  flashReady(attack,rawProgress){
    if(!attack?.charge?.gauge)return false;
    const gauge=attack.charge.gauge===true?{}:attack.charge.gauge;
    if(gauge.maxChargeFlash===false)return false;
    const layers=Math.max(1,Math.floor(Number(gauge.layers)||1));
    const threshold=gauge.flashAfterFirstLayer===true&&layers>1?this.maxProgress(attack)/layers:this.maxProgress(attack);
    return rawProgress>=threshold;
  },
  hasChargeFlash(entity,now=performance.now()){
    for(const state of this.states(entity)){const attack=this.attack(entity,state);if(attack?.charge?.gauge&&this.flashReady(attack,this.progress(state,attack,now)))return true;}
    return false;
  },
  draw(ctx,entity,now=performance.now()){
    for(const state of this.states(entity)){
      const attack=this.attack(entity,state);
      if(!attack?.charge?.gauge)continue;
      const rawProgress=this.progress(state,attack,now);
      const progress=rawProgress/this.maxProgress(attack);
      const gaugeStyle=attack.charge.gauge===true?{}:(attack.charge.gauge||{});
      const layers=Math.max(1,Math.floor(Number(gaugeStyle.layers)||1));
      const radius=EntityRingLayoutService.chargeRadius(entity);
      const baseOptions={
        color:entity.color,
        lineWidth:3,
        lineCap:'butt',
        radius,
        showEmpty:true,
        maxChargeFlash:false,
        completePulseRadius:EntityRingLayoutService.maxChargeFlashRadius(entity,now)
      };
      if(layers<=1){
        ArcGaugePresentationService.render(ctx,entity,progress,{
          ...baseOptions,
          completeAccent:progress>=1,
          maxChargeFlash:this.flashReady(attack,rawProgress)
        });
        return true;
      }
      baseOptions.completeAccent=false;
      const scaled=progress*layers;
      const first=Math.max(0,Math.min(1,scaled));
      const second=Math.max(0,Math.min(1,scaled-1));
      ArcGaugePresentationService.render(ctx,entity,first,baseOptions);
      if(second>0){
        ArcGaugePresentationService.render(ctx,entity,second,{
          ...baseOptions,
          color:gaugeStyle.overflowColor||entity.color,
          showEmpty:false
        });
      }
      if(this.flashReady(attack,rawProgress)){
        ArcGaugePresentationService.render(ctx,entity,1,{
          ...baseOptions,
          hideArcAtComplete:true,
          maxChargeFlash:true,
          completePulseColor:progress>=1?(gaugeStyle.overflowColor||entity.color):entity.color
        });
      }
      return true;
    }
    return false;
  }
});

if(typeof CharacterExitActionService!=='undefined'&&typeof CharacterExitActionService.register==='function'){
  CharacterExitActionService.register(60,entity=>ChargedAttackService.cancel(entity));
}
