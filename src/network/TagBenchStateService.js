// The player entity keeps its room identity and position while its character state
// is parked in the roster. A parked slot is not visited by simulation updates.
const TagBenchStateService=Object.freeze({
  fields:Object.freeze([
    'health','stamina','maxHealth','maxStamina','healthTrailHealth','healthTrailDelayUntil',
    'shield','shieldDecay','statuses','buffs','cooldowns','abilityPending','actionState',
    'counterWindup','counterReadyUntil','counterReadyCharges','counterReadyChargeKinds',
    '_counterSingleKind','_counterStockWindow','_counterStockAcquireToken','attackPreview',
    'forcedMotion','velocity','lastMovementInputAngle','wallDeferredAttacks',
    'dodgeUntil','invincibleUntil','spawnProtectionUntil','justCheck','justDodgeConsumed',
    'justDodgeStartedAt','justDodgeWindowUntil','_justDodgeFrames','lastStaminaUse',
    'lastDamageTime','lastDamageSourcePid','lastAttackTime','lastAbilityActionTime',
    'lastNaturalRegenBlockTime','nextHealthRegenAt','lastNaturalHealthRegenTickAt',
    'forcedNaturalRegenAt','buffRegenTickAt','_combatIdleRepairTickAt',
    'augmentDodgeRepeatsLeft','augmentDodgeRepeatAt','augmentDodgeEndAt',
    'augmentDodgeDirectionX','augmentDodgeDirectionY',
    '_remoteMovementAbilityActive','_remoteMovementEffectState','_remotePathCarrierRide',
    '_remoteProjectileRideStateKey','_remoteProjectileStateKeys',
    'stackMarks','_clusterSummonSpecs','_fieldDamageStackCooldowns','_positionMemories',
    '_positionMemorySequence','_temporalSnapshotState','_passiveBuffCharacterId',
    '_stationaryProjectilePickupSuppressedUntil','_networkNaturalRegenReady',
    '_networkNaturalRegenReadyAt','summonAIState','respawnAt'
  ]),
  clockKey:/^(?:at|start|end|nextTick|lastStaminaUse)$|(?:At|Until|Time)$/,
  fresh(now){
    return {
      statuses:new Map(),buffs:new Map(),cooldowns:new Map(),abilityPending:new Map(),
      actionState:new Map(),wallDeferredAttacks:[],velocity:{x:0,y:0},
      counterReadyUntil:0,counterReadyCharges:0,lastStaminaUse:0,dodgeUntil:0,
      invincibleUntil:0,spawnProtectionUntil:0,healthTrailDelayUntil:0,lastDamageTime:0,lastAttackTime:0,
      lastNaturalRegenBlockTime:0,nextHealthRegenAt:0,buffRegenTickAt:now
    };
  },
  shiftClocks(value,elapsed,seen){
    if(!value||typeof value!=='object'||Object.isFrozen(value)||seen.has(value))return;
    // Other entities, attacks, modules and summon definitions are shared references.
    if(value.actionState instanceof Map||(value.id&&Array.isArray(value.modules)))return;
    seen.add(value);
    if(value instanceof Map||value instanceof Set){
      for(const item of value.values())this.shiftClocks(item,elapsed,seen);
      return;
    }
    for(const [key,item] of Object.entries(value)){
      if(['source','target','summonSpec','module','spec','character','execution','volley','attack'].includes(key))continue;
      if(this.clockKey.test(key)&&item instanceof Map&&!seen.has(item)){
        for(const [id,stamp] of item)if(Number.isFinite(stamp))item.set(id,stamp+elapsed);
      }
      if(this.clockKey.test(key)&&Number.isFinite(item)){
        if(item!==0||key==='at'||key==='start')value[key]=item+elapsed;
      }else this.shiftClocks(item,elapsed,seen);
    }
  },
  shiftFields(state,elapsed,seen){
    for(const key of this.fields){
      const value=state[key];
      if(this.clockKey.test(key)&&Number.isFinite(value)&&value!==0)state[key]=value+elapsed;
      else this.shiftClocks(value,elapsed,seen);
    }
    for(const map of [state.cooldowns,state.abilityPending,state._combatIdleRepairTickAt]){
      if(!(map instanceof Map))continue;
      for(const [key,value] of map)if(Number.isFinite(value))map.set(key,value+elapsed);
    }
  },
  park(entity,slot,now){
    const state=Object.fromEntries(this.fields.map(key=>[key,entity[key]]));
    slot.health=entity.health;
    slot.stamina=entity.stamina;
    const summons=[...EntityService.items.values()].filter(item=>item!==entity&&item.ownerId===entity.id);
    const sources=new Set([entity,...summons]);
    // Actions in progress resume on return. An attack already deployed into the
    // world retains its independent lifetime.
    const scheduled=SimulationScheduleService.items.filter(item=>
      !item.tagPaused&&sources.has(item.source)&&(item.source!==entity||item.lifetime!=='world'));
    for(const item of scheduled)item.tagPaused=true;

    const linkedShots=new Set(entity.actionState.values());
    const projectiles=ProjectileService.items.filter(shot=>!shot.tagPaused&&sources.has(shot.source)&&
      (shot.source!==entity||linkedShots.has(shot)||shot.followSource===true));
    for(const shot of projectiles)shot.tagPaused=true;

    const guards=[...AttackGuardService.active].filter(([,guard])=>sources.has(guard.source));
    for(const [key] of guards)AttackGuardService.active.delete(key);
    const ids=new Set([...sources].map(source=>source.id));
    const guardEffects=new Set(guards.map(([,guard])=>guard.visualEffectKey).filter(Boolean));
    const effects=Training.fx.filter(effect=>ids.has(effect.sourceEntityId)&&
      (effect.followSource===true||guardEffects.has(effect.effectKey)));
    const parkedEffects=new Set(effects);
    for(let i=Training.fx.length-1;i>=0;i--){
      const effect=Training.fx[i];
      if(!parkedEffects.has(effect))continue;
      Training.fx.splice(i,1);
      if(effect.effectKey)EffectSpawnService.keyed.delete(effect.effectKey);
    }
    for(const summon of summons)EntityService.items.delete(summon.id);
    slot.bench={state,now,scheduled,guards,summons,effects,projectiles};
  },
  restore(entity,slot,now){
    const bench=slot.bench;
    if(!bench){
      const fresh=this.fresh(now);
      for(const key of this.fields)entity[key]=fresh[key];
      return false;
    }

    const elapsed=Math.max(0,now-bench.now);
    const seen=new WeakSet();
    this.shiftFields(bench.state,elapsed,seen);
    Object.assign(entity,bench.state);
    for(const summon of bench.summons){
      this.shiftFields(summon,elapsed,seen);
      EntityService.items.set(summon.id,summon);
    }
    for(const shot of bench.projectiles){
      this.shiftClocks(shot,elapsed,seen);
      shot.tagPaused=false;
    }
    for(const item of bench.scheduled){
      this.shiftClocks(item,elapsed,seen);
      item.tagPaused=false;
    }
    for(const [key,guard] of bench.guards){
      this.shiftClocks(guard,elapsed,seen);
      AttackGuardService.active.set(key,guard);
    }
    for(const effect of bench.effects){
      this.shiftClocks(effect,elapsed,seen);
      if(effect.effectKey)EffectSpawnService.keyed.set(effect.effectKey,effect);
      Training.fx.push(effect);
    }
    slot.bench=null;
    return true;
  }
});
