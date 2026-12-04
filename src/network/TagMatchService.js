const TagMatchService={
  cooldownMs(){
    return RoomService.normalizeTagCooldown(RoomService.settings.tagCooldownSeconds)*1000;
  },
  protectionMs:1000,
  selection:[],
  roundActive:false,
  previousRoundUsed:new Map(),
  hudSignature:null,

  validRoster(roster,allowed=null){
    return Array.isArray(roster)&&roster.length===3&&new Set(roster).size===3&&
      roster.every(id=>typeof id==='string'&&Object.hasOwn(GAME_DATA.characters,id)&&
        !RoomService.isCharacterBanned(id)&&(!allowed||allowed.includes(id)));
  },
  initialize(entity,roster){
    if(!entity||!this.validRoster(roster)||entity.character?.id!==roster[0])return;
    entity.tagRoster={
      slot:0,revision:0,lockedUntil:0,seen:new Set([0]),used:new Set([0]),
      members:roster.map(id=>({
        id,health:GAME_DATA.characters[id].maxHealth,
        stamina:GAME_DATA.stamina.max,cooldowns:new Map(),actionState:new Map(),shield:0,defeated:false
      }))
    };
    entity.tagRoster.members[0].cooldowns=entity.cooldowns;
  },
  applyCharacter(entity,id){
    const character=GAME_DATA.characters[id];
    Object.assign(entity,{
      character,color:character.color,radius:character.radius,speed:character.speed,
      baseDamage:character.baseDamage,baseMaxHealth:character.maxHealth,maxHealth:character.maxHealth,
      baseMaxStamina:GAME_DATA.stamina.max,maxStamina:GAME_DATA.stamina.max
    });
    AugmentService.rebuild(entity);
  },
  switchLocal(slot,forced=false,now=performance.now()){
    const entity=Training.player;
    const roster=entity?.tagRoster;
    const next=roster?.members[slot];
    if(!this.roundActive||!OnlineDuelService.active||OnlineDuelService.roundResolving||
      !entity?.alive||!next||next.defeated||slot===roster.slot)return false;
    if(!forced&&(now<roster.lockedUntil||CCService.has(entity,'silence',now)))return false;

    const old=roster.members[roster.slot];
    CharacterExitActionService.stop(entity,now,'tag');
    PointerHoldInputService.releaseAll();
    DragPathInputService.clearAll(entity);
    MovementAbilityService.clear(entity);
    AttackGuardService.clearSource(entity);
    MovementService.finalizeForcedMotion(entity);
    Object.assign(old,{
      health:entity.health,stamina:entity.stamina,shield:ShieldService.current(entity),shieldDecay:entity.shieldDecay,
      cooldowns:entity.cooldowns
    });
    roster.slot=slot;
    roster.used.add(slot);
    roster.revision++;
    roster.lockedUntil=now+this.cooldownMs();
    CharacterExitActionService.exchangeSlots(entity,old,next);
    entity.cooldowns=next.cooldowns;
    this.applyCharacter(entity,next.id);
    entity.health=Math.min(entity.maxHealth,next.health);
    entity.stamina=Math.min(entity.maxStamina,next.stamina);
    entity.shield=next.shield;
    entity.shieldDecay=next.shieldDecay||null;
    entity.healthTrailHealth=entity.health;
    entity.healthTrailDelayUntil=0;
    entity.counterWindup=null;
    entity.counterReadyUntil=0;
    entity.counterReadyCharges=0;
    entity.lastStaminaUse=now;
    entity.wallDeferredAttacks=[];
    entity.forcedNaturalRegenAt=0;
    NaturalHealthRegenActivityService.mark(entity,now);
    if(forced){
      BuffService.set(entity,'invulnerable',1,'tag-forced',this.protectionMs);
      CombatStatusApplicationService.apply({
        source:entity,target:entity,type:'silence',duration:this.protectionMs,sourceId:'tag-forced'
      });
    }
    Training.selectedCharacterId=next.id;
    entity.combatSnapshotDirty=true;
    RoomService.sendGameplay({
      type:'duel-tag-switch',roundToken:OnlineDuelService.roundToken,
      tag:this.snapshot(entity,now),health:entity.health,stamina:entity.stamina
    });
    return true;
  },
  replaceDefeat(entity,now){
    if(!this.roundActive||!OnlineDuelService.active||entity!==Training.player)return false;
    const roster=entity.tagRoster;
    if(!roster)return false;
    roster.members[roster.slot].defeated=true;
    for(let step=1;step<3;step++){
      const slot=(roster.slot+step)%3;
      if(!roster.members[slot].defeated&&this.switchLocal(slot,true,now))return true;
    }
    return false;
  },
  snapshot(entity,now){
    const roster=entity?.tagRoster;
    if(!this.roundActive||!roster)return undefined;
    return {
      used:[...roster.used],slot:roster.slot,revision:roster.revision,lockMs:Math.max(0,roster.lockedUntil-now),
      members:roster.members.map((member,index)=>({
        health:index===roster.slot?entity.health:member.health,
        stamina:index===roster.slot?entity.stamina:member.stamina,
        defeated:member.defeated
      }))
    };
  },
  receive(entity,packet){
    const roster=entity?.tagRoster;
    const info=packet.tag;
    if(!this.roundActive||!roster||!info||!Number.isInteger(info.slot)||
      !roster.members[info.slot]||!Number.isSafeInteger(info.revision)||info.revision<roster.revision||!Array.isArray(info.members)||info.members.length!==3)return false;
    if(info.revision===roster.revision&&info.slot!==roster.slot)return false;
    const newRevision=info.revision>roster.revision;
    roster.revision=info.revision;
    if(info.slot!==roster.slot){
      const current=roster.members[roster.slot];
      const next=roster.members[info.slot];
      current.cooldowns=entity.cooldowns;
      CharacterExitActionService.exchangeSlots(entity,current,next);
      entity.cooldowns=next.cooldowns;
      this.applyCharacter(entity,next.id);
      roster.slot=info.slot;
      entity.health=Math.min(entity.maxHealth,Math.max(0,Number(packet.health)||0));
      entity.stamina=Math.min(entity.maxStamina,Math.max(0,Number(packet.stamina)||0));
      entity.healthTrailHealth=entity.health;
    }
    roster.used.add(info.slot);
    if(Array.isArray(info.used))for(const slot of info.used){
      if(Number.isInteger(slot)&&roster.members[slot])roster.used.add(slot);
    }
    if(newRevision)roster.lockedUntil=performance.now()+Math.max(0,Math.min(this.cooldownMs(),Number(info.lockMs)||0));
    for(const [index,member] of roster.members.entries()){
      const incoming=info.members[index];
      if(!incoming)continue;
      member.health=Math.max(0,Number(incoming.health)||0);
      member.stamina=Math.max(0,Number(incoming.stamina)||0);
      member.defeated=incoming.defeated===true;
    }
    return true;
  },

  pick(id,grid){
    const current=this.selection.indexOf(id);
    if(current>=0)this.selection.splice(current,1);
    else{
      if(this.selection.length===3)this.selection.shift();
      this.selection.push(id);
    }
    this.renderSelection(grid);
    return true;
  },
  renderSelection(grid){
    const enabled=Training.sessionMode==='online'&&RoomService.settings.gameMode==='tag';
    for(const card of grid?.querySelectorAll('.char-card[data-id]')||[]){
      card.querySelector(':scope > .tag-selection-order')?.remove();
      const slot=enabled?this.selection.indexOf(card.dataset.id):-1;
      card.classList.toggle('tag-roster-selected',slot>=0);
      if(!enabled)continue;
      card.classList.toggle('sel',slot>=0);
      if(slot<0)continue;
      const badge=document.createElement('span');
      badge.className='tag-selection-order';
      badge.textContent=String(slot+1);
      card.appendChild(badge);
    }
  },
  capturePreviousRound(shared={}){
    if(!this.roundActive&&Object.keys(shared||{}).length===0)return;
    for(const pid of RoomService.matchPids()){
      const roster=OnlineParticipantEntityService.entity(pid)?.tagRoster;
      const allowed=RoomService.tagRosters.get(pid)||[];
      const observed=roster?[...roster.used].map(slot=>roster.members[slot]?.id):[];
      const host=Array.isArray(shared?.[pid])?shared[pid]:[];
      const used=new Set([...(this.previousRoundUsed.get(pid)||[]),...observed,...host]);
      const ids=allowed.filter(id=>used.has(id));
      if(ids.length)this.previousRoundUsed.set(pid,ids);
    }
  },
  attachMeters(icon,slot){
    icon.dataset.tagSlot=String(slot);
    const bars=document.createElement('div');
    bars.className='tag-slot-bars';
    for(const kind of ['hp','st']){
      const track=document.createElement('div');
      track.className='tag-slot-bar';
      const fill=document.createElement('div');
      fill.className='tag-slot-fill '+kind;
      track.appendChild(fill);
      bars.appendChild(track);
    }
    icon.appendChild(bars);
  },
  revealAll(){
    if(!this.roundActive)return;
    for(const entity of Training.remotePlayers.values()){
      const roster=entity.tagRoster;
      if(roster)roster.seen=new Set([0,1,2]);
    }
    this.renderHud();
  },
  observe(entity){
    if(this.roundActive&&entity.tagRoster&&entity.alive&&
      WorldViewportVisibilityService.containsWorldPoint(entity.x,entity.y,entity.radius)){
      entity.tagRoster.seen.add(entity.tagRoster.slot);
    }
  },
  renderHud(){
    if(!this.roundActive||!OnlineDuelService.active||!Training.active){
      this.hudSignature=null;
      return;
    }
    const root=document.getElementById('aug-hud');
    if(!root)return;
    const players=[Training.player,...Training.remotePlayers.values()].filter(entity=>entity?.tagRoster);
    const signature=JSON.stringify(players.map(entity=>{
      const roster=entity.tagRoster;
      return [entity.id,roster.slot,[...roster.seen],roster.members.map(member=>member.defeated)];
    }));
    const rebuild=signature!==this.hudSignature;
    if(rebuild){
      this.hudSignature=signature;
      Training.renderAugHud();
    }

    const now=performance.now();
    for(const timer of root.querySelectorAll('.tag-cooldown-countdown[data-pid]')){
      const roster=OnlineParticipantEntityService.entity(timer.dataset.pid)?.tagRoster;
      const remaining=(roster?.lockedUntil||0)-now;
      const label=remaining>0?`${(Math.ceil(remaining/100)/10).toFixed(1)}s`:'';
      if(timer.textContent!==label)timer.textContent=label;
    }

    for(const icon of root.querySelectorAll('.tag-slot-icon[data-tag-slot]')){
      const entity=OnlineParticipantEntityService.entity(icon.dataset.pid);
      const roster=entity?.tagRoster;
      const slot=Number(icon.dataset.tagSlot);
      const member=roster?.members[slot];
      if(!member)continue;
      const active=slot===roster.slot;
      const hp=member.defeated?0:(active?entity.health:member.health)/
        Math.max(1,active?entity.maxHealth:GAME_DATA.characters[member.id].maxHealth);
      const st=member.defeated?0:(active?entity.stamina:member.stamina)/
        Math.max(1,active?entity.maxStamina:GAME_DATA.stamina.max);
      for(const [selector,ratio] of [['.hp',hp],['.st',st]]){
        const meter=icon.querySelector('.tag-slot-fill'+selector);
        const width=Math.round(Math.max(0,Math.min(1,ratio))*100)+'%';
        if(meter&&meter.style.width!==width)meter.style.width=width;
      }
    }
  }
};
