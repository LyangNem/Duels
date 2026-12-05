


const ProjectileRideService=Object.freeze({
  KIND:'projectile-ride-state',
  state(entity,rideStateKey='projectile-ride'){
    const state=
      entity?.actionState?.get(
        String(rideStateKey||'projectile-ride')
      )||
      null;
    return state?.kind===this.KIND
      ?state
      :null;
  },
  active(entity,rideStateKey='projectile-ride'){
    return !!this.state(entity,rideStateKey);
  },
  projectile(entity,state){
    if(!entity||!state)return null;
    return ProjectileStateService.get(
      entity,
      String(state.projectileStateKey||'')
    );
  },
  start(
    entity,
    {
      projectileStateKey='',
      rideStateKey='projectile-ride',
      control='input',
      turnPerFrame=0,
      wallPass=false
    }={}
  ){
    if(!entity?.alive||!entity.actionState)return false;
    const projectile=
      ProjectileStateService.get(
        entity,
        String(projectileStateKey||'')
      );
    if(!projectile)return false;

    const move=
      MovementAbilityService.state(
        entity,
        'movement:move'
      );
    if(move){
      MovementAbilityService.finish(
        entity,
        move,
        performance.now()
      );
    }

    entity.actionState.set(
      String(rideStateKey||'projectile-ride'),
      {
        kind:this.KIND,
        stateKey:String(rideStateKey||'projectile-ride'),
        projectileStateKey:String(projectileStateKey||''),
        control:
          String(control||'fixed')==='input'
            ?'input'
            :'fixed',
        turnPerFrame:
          Math.max(
            0,
            Number(turnPerFrame)||0
          ),
        wallPass:
          wallPass===true,
        lastInputAngle:
          Number.isFinite(Number(projectile.angle))
            ?Number(projectile.angle)
            :Math.atan2(
              Number(projectile.vy)||0,
              Number(projectile.vx)||0
            )
      }
    );

    if(wallPass===true){
      BuffService.set(
        entity,
        'wallPass',
        1,
        `projectile-ride:${String(rideStateKey||'projectile-ride')}`,
        Infinity,
        {
          tags:Object.freeze(['벽 통과'])
        }
      );
    }

    entity.attackPreview=null;
    entity.x=Number(projectile.x)||entity.x;
    entity.y=Number(projectile.y)||entity.y;
    return true;
  },
  finish(
    entity,
    rideStateKey='projectile-ride',
    {resolveEmbedded=true,syncProjectilePosition=true}={}
  ){
    const state=this.state(entity,rideStateKey);
    if(!state)return false;
    const projectile=this.projectile(entity,state);
    this.restoreTravelVelocity(projectile,state);
    if(syncProjectilePosition&&projectile){
      entity.x=Number(projectile.x)||entity.x;
      entity.y=Number(projectile.y)||entity.y;
    }
    entity.actionState.delete(state.stateKey);
    if(state.wallPass===true){
      BuffService.remove(
        entity,
        'wallPass',
        `projectile-ride:${String(state.stateKey||'projectile-ride')}`
      );
    }
    if(resolveEmbedded&&entity?.alive){
      MovementService.resolveEmbedded(entity);
    }
    return true;
  },
  interrupt(entity){
    if(!EntitySimulationAuthorityService.isLocal(entity))return false;
    let detached=false;
    for(const state of entity?.actionState?.values()||[]){
      if(state?.kind===this.KIND){
        detached=this.finish(entity,state.stateKey,{syncProjectilePosition:false})||detached;
      }
    }
    if(detached)entity.combatSnapshotDirty=true;
    return detached;
  },
  updateControl(entity,state,frameScale=1){
    if(!entity?.alive||!state)return false;
    const projectile=this.projectile(entity,state);
    if(!projectile)return false;

    let angle=
      Number.isFinite(Number(projectile.angle))
        ?Number(projectile.angle)
        :Number(state.lastInputAngle)||0;

    if(
      state.control==='input'&&
      entity===Training.player
    ){
      const movement=
        TrainingInputVectorService.movement(
          Training.keys
        );
      const dx=Number(movement?.x)||0;
      const dy=Number(movement?.y)||0;
      if(Math.hypot(dx,dy)>.0001){
        const desiredAngle=Math.atan2(dy,dx);
        const maxTurn=
          Math.max(
            0,
            Number(state.turnPerFrame)||0
          )*
          Math.max(
            0,
            Number(frameScale)||0
          );
        const rawDifference=desiredAngle-angle;
        let difference=Math.atan2(
          Math.sin(rawDifference),
          Math.cos(rawDifference)
        );
        difference=
          Math.max(
            -maxTurn,
            Math.min(maxTurn,difference)
          );
        angle+=difference;
        state.lastInputAngle=angle;
        entity.lastMovementInputAngle=angle;
      }
    }

    this.setTravelVelocity(projectile,state,angle,this.slowFactor(entity));
    return true;
  },
  slowFactor(entity){
    const slow=CCService.active(entity,'slow');
    return slow?Math.max(0,Number(slow.data?.factor)||0):1;
  },
  setTravelVelocity(projectile,state,angle,factor){
    const baseSpeed=Math.max(0,
      Number(projectile.projectile?.speed)||
      Number(projectile.baseSpeed)||
      (state.travelBaseSpeed??Math.hypot(Number(projectile.vx)||0,Number(projectile.vy)||0))
    );
    state.travelBaseSpeed=baseSpeed;
    state.appliedSpeedFactor=factor;
    projectile.angle=angle;
    projectile.vx=Math.cos(angle)*baseSpeed*factor;
    projectile.vy=Math.sin(angle)*baseSpeed*factor;
  },
  restoreTravelVelocity(projectile,state){
    if(!projectile||(state.appliedSpeedFactor??1)===1)return;
    const angle=Number(projectile.angle);
    this.setTravelVelocity(projectile,state,Number.isFinite(angle)?angle:0,1);
  },
  serialize(entity){
    if(!entity?.actionState)return null;
    for(const state of entity.actionState.values()){
      if(state?.kind!==this.KIND)continue;

      const projectile=this.projectile(entity,state);
      return {
        active:true,
        rideStateKey:String(state.stateKey||'projectile-ride'),
        projectileStateKey:String(state.projectileStateKey||''),
        angle:
          Number.isFinite(Number(projectile?.angle))
            ?Number(projectile.angle)
            :Number(state.lastInputAngle)||0,
        control:String(state.control||'fixed'),
        speedFactor:this.slowFactor(entity),
        turnPerFrame:Math.max(0,Number(state.turnPerFrame)||0),
        wallPass:state.wallPass===true
      };
    }
    return null;
  },
  applyRemote(entity,snapshot){
    if(!entity?.actionState)return false;

    const previousKey=
      String(
        entity._remoteProjectileRideStateKey||
        'projectile-ride'
      );

    if(
      !snapshot||
      snapshot.active!==true||
      !snapshot.projectileStateKey
    ){
      const previous=this.state(entity,previousKey);
      if(previous){
        this.restoreTravelVelocity(this.projectile(entity,previous),previous);
        entity.actionState.delete(previous.stateKey);
      }
      entity._remoteProjectileRideStateKey=null;
      return false;
    }

    const rideStateKey=
      String(snapshot.rideStateKey||'projectile-ride');

    const previous=this.state(entity,previousKey);
    const sameProjectile=previous?.projectileStateKey===snapshot.projectileStateKey;
    const state={
      kind:this.KIND,
      stateKey:rideStateKey,
      travelBaseSpeed:sameProjectile?previous.travelBaseSpeed:undefined,
      appliedSpeedFactor:sameProjectile?previous.appliedSpeedFactor:undefined,
      remoteSpeedFactor:Number.isFinite(snapshot.speedFactor)?Math.max(0,snapshot.speedFactor):null,
      projectileStateKey:
        String(snapshot.projectileStateKey||''),
      remoteAngle:
        Number.isFinite(Number(snapshot.angle))
          ?Number(snapshot.angle)
          :0,
      control:String(snapshot.control||'fixed'),
      turnPerFrame:
        Math.max(0,Number(snapshot.turnPerFrame)||0),
      wallPass:snapshot.wallPass===true,
      remote:true
    };

    if(previous&&(!sameProjectile||previousKey!==rideStateKey)){
      this.restoreTravelVelocity(this.projectile(entity,previous),previous);
      entity.actionState.delete(previous.stateKey);
    }

    entity.actionState.set(
      rideStateKey,
      state
    );
    entity._remoteProjectileRideStateKey=
      rideStateKey;
    return true;
  },
  updateControls(frameScale=1){
    for(const entity of EntityService.items.values()){
      if(!EntitySimulationAuthorityService.isLocal(entity))continue;
      if(!entity?.actionState)continue;

      for(const state of entity.actionState.values()){
        if(state?.kind!==this.KIND)continue;
        if(!entity.alive){
          this.finish(
            entity,
            state.stateKey,
            {resolveEmbedded:false}
          );
          break;
        }
        if(!this.projectile(entity,state)){
          this.finish(entity,state.stateKey);
          break;
        }
        this.updateControl(
          entity,
          state,
          frameScale
        );
      }
    }
  },
  syncAll(){
    for(const entity of EntityService.items.values()){
      if(!entity?.actionState)continue;

      for(const state of entity.actionState.values()){
        if(state?.kind!==this.KIND)continue;
        const projectile=this.projectile(entity,state);
        if(!projectile){
          if(EntitySimulationAuthorityService.isLocal(entity)){
            this.finish(entity,state.stateKey);
          }
          break;
        }

        if(EntitySimulationAuthorityService.isLocal(entity)){
          const x=Number(projectile.x)||entity.x;
          const y=Number(projectile.y)||entity.y;
          entity.x=x;
          entity.y=y;
          continue;
        }

        /*
          원격 탑승 표시는 플레이어의 기존 네트워크 보간 위치가 기준이다.
          비행기 쪽을 그 위치에 붙여서, 상대 화면에서도 '플레이어가 조종하고
          비행기가 따라가는' 하나의 결합된 표시로 보이게 한다.
        */
        const x=Number(entity.x)||0;
        const y=Number(entity.y)||0;
        projectile.x=x;
        projectile.y=y;

        if(Number.isFinite(state.remoteAngle)){
          this.setTravelVelocity(
            projectile,state,state.remoteAngle,
            state.remoteSpeedFactor??this.slowFactor(entity)
          );
        }
      }
    }
  }
});

if(typeof CharacterExitActionService!=='undefined'&&typeof CharacterExitActionService.register==='function'){
  CharacterExitActionService.register(50,entity=>{
    let changed=false;
    for(const state of [...(entity.actionState?.values()||[])]){
      if(state?.kind===ProjectileRideService.KIND){
        changed=ProjectileRideService.finish(entity,state.stateKey,{resolveEmbedded:entity.alive!==false})||changed;
      }
    }
    return changed;
  });
}
