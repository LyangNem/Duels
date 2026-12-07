

/* 범용 이동기.
   기본 control은 fixed.
   input은 이동 중 마지막으로 입력된 유효 WASD 방향을 기억하고,
   입력을 떼더라도 그 마지막 방향으로 계속 이동한다.
   passWalls/passEnemies가 false이면 충돌한 순간 이동을 즉시 종료한다. */

/* movement.move의 단일 실행 서비스.
   speed(units/sec), duration(ms), distance 중 두 값으로 나머지 하나를 계산한다.
   control 기본값은 fixed이며 input은 마지막 유효 이동 입력 방향을 계속 유지한다. */

/* input.drag-path: 포인터 드래그 경로를 수집해 release 단계의 Attack/Movement 모듈에 전달한다.
   거리 기반 발동 비용, 진행도 상태, 이동 잠금, 경로 프리뷰를 같은 범용 입력 상태로 관리한다. */
const DragPathInputService=Object.freeze({
  KIND:'drag-path-state',
  MAX_POINTS:1024,

  state(entity,stateKey){
    const value=entity?.actionState?.get(String(stateKey||''))||null;
    return value?.kind===this.KIND?value:null;
  },

  abilityModule(ability,operation=null){
    for(const trigger of [ability?.trigger,ability?.releaseTrigger]){
      for(const module of trigger?.modules||[]){
        if(module?.type!=='input.drag-path')continue;
        if(operation&&String(module.operation||'')!==operation)continue;
        return module;
      }
    }
    return null;
  },

  pointerWorld(){
    if(typeof Training==='undefined'||!Training.active)return null;
    const point=Training.mouseWorld();
    return {
      x:Number(point?.x)||0,
      y:Number(point?.y)||0
    };
  },

  start(context,module){
    const source=context.source;
    if(
      !source?.actionState||
      context.network===true
    ){
      if(context.network===true){
        context.handled=true;
        context.executed=true;
      }
      return context.network===true;
    }

    const stateKey=String(module.stateKey||'');
    if(!stateKey||this.state(source,stateKey))return false;

    const now=Number(context.now)||performance.now();
    const world=this.pointerWorld()||{
      x:Number(source.x)||0,
      y:Number(source.y)||0
    };
    const screen={
      x:Number(Training?.mouse?.x)||0,
      y:Number(Training?.mouse?.y)||0
    };
    const distanceMode=
      String(module.distanceMode||'world')==='screen'
        ?'screen'
        :'world';

    const path=
      distanceMode==='world'&&module.pathOrigin!=='pointer'
        ?[
          {
            x:Number(source.x)||0,
            y:Number(source.y)||0
          }
        ]
        :[
          {
            x:world.x,
            y:world.y
          }
        ];

    const attack=context.attack||{tags:module.costAttackTags||['스킬'],modules:[]};
    const costScale=AugmentService.attackCostMultiplier(source,attack,now);
    const state={
      kind:this.KIND,
      stateKey,
      abilityId:String(context.ability?.id||''),
      resourceConditionSnapshot:
        AugmentService.captureResourceConditionSnapshot(
          source
        ),
      progressStateKey:String(module.progressStateKey||''),
      distanceMode,
      threshold:Math.max(0,Number(module.threshold)||0),
      maxDistance:
        Number.isFinite(Number(module.maxDistance))
          ?Math.max(0,Number(module.maxDistance))
          :Infinity,
      sampleInterval:Math.max(0,Number(module.sampleInterval)||0),
      lastSampleAt:now,
      totalDistance:0,
      rewindOffset:0,
      lockMovement:module.lockMovement===true,
      pathOrigin:String(module.pathOrigin||'pointer'),
      previewPath:module.previewPath===true,
      previewColor:String(module.previewColor||'255,215,0'),
      previewLivePointer:module.previewLivePointer===true,
      previewAlphaBeforeThreshold:Number.isFinite(Number(module.previewAlphaBeforeThreshold))?Math.max(0,Math.min(1,Number(module.previewAlphaBeforeThreshold))):.72,
      previewAlphaActive:Number.isFinite(Number(module.previewAlphaActive))?Math.max(0,Math.min(1,Number(module.previewAlphaActive))):.72,
      previewLineWidth:Math.max(.5,Number(module.previewLineWidth)||2.5),
      previewDash:Array.isArray(module.previewDash)?[...module.previewDash]:[6,4],
      previewStartPoint:module.previewStartPoint?{...module.previewStartPoint}:null,
      previewEndPoint:module.previewEndPoint?{...module.previewEndPoint}:null,
      cost:{
        min:Math.max(0,Number(module.cost?.min)||0)*costScale,
        max:Math.max(0,Number(module.cost?.max)||0)*costScale,
        perDistance:Math.max(0,Number(module.cost?.perDistance)||0)*costScale
      },
      path,
      screenPath:[{x:screen.x,y:screen.y}],
      segmentDistances:[],
      pathBreaks:[],
      lastWorld:
        distanceMode==='world'&&String(module.pathOrigin||'pointer')==='source'
          ?{x:Number(source.x)||0,y:Number(source.y)||0}
          :world,
      lastScreen:screen
    };

    source.actionState.set(stateKey,state);

    if(state.progressStateKey){
      ProgressStateService.apply(
        source,
        {
          stateKey:state.progressStateKey,
          max:1,
          operation:'set',
          value:0
        }
      );
    }

    context.handled=true;
    context.executed=true;
    return true;
  },

  rewindStart(context,module){
    const source=context.source;
    if(!source?.actionState||context.network===true){
      if(context.network===true){
        context.handled=true;
        context.executed=true;
      }
      return context.network===true;
    }

    const stateKey=String(module.stateKey||'');
    const targetStateKey=String(module.targetStateKey||'');
    const target=this.state(source,targetStateKey);
    if(!stateKey||!target||this.state(source,stateKey))return false;

    const now=Number(context.now)||performance.now();
    const world=this.pointerWorld()||{x:Number(source.x)||0,y:Number(source.y)||0};
    const screen={x:Number(Training?.mouse?.x)||0,y:Number(Training?.mouse?.y)||0};
    const distanceMode=String(module.distanceMode||'screen')==='world'?'world':'screen';
    const state={
      kind:this.KIND,
      stateKey,
      mode:'rewind',
      targetStateKey,
      distanceMode,
      distanceScale:Math.max(0,Number(module.distanceScale)||1),
      sampleInterval:Math.max(0,Number(module.sampleInterval)||0),
      lastSampleAt:now,
      lastWorld:world,
      lastScreen:screen,
      path:[{x:world.x,y:world.y}],
      screenPath:[{x:screen.x,y:screen.y}],
      segmentDistances:[],
      pathBreaks:[],
      totalDistance:0,
      previewPath:module.previewPath===true,
      previewRole:'rewind',
      previewColor:String(module.previewColor||'255,215,0'),
      previewLivePointer:module.previewLivePointer===true,
      previewAlphaBeforeThreshold:Number.isFinite(Number(module.previewAlphaBeforeThreshold))?Math.max(0,Math.min(1,Number(module.previewAlphaBeforeThreshold))):.72,
      previewAlphaActive:Number.isFinite(Number(module.previewAlphaActive))?Math.max(0,Math.min(1,Number(module.previewAlphaActive))):.72,
      previewLineWidth:Math.max(.5,Number(module.previewLineWidth)||2.5),
      previewDash:Array.isArray(module.previewDash)?[...module.previewDash]:[6,4],
      previewStartPoint:module.previewStartPoint?{...module.previewStartPoint}:null,
      previewEndPoint:module.previewEndPoint?{...module.previewEndPoint}:null,
      lockMovement:false
    };
    target.suspendedBy=stateKey;
    source.actionState.set(stateKey,state);
    context.handled=true;
    context.executed=true;
    return true;
  },

  affordableDistance(source,state,now=performance.now()){
    const drawn=Math.max(0,state.totalDistance-(state.rewindOffset||0));
    const budget=StaminaService.nominalBudget(source,now);
    if(state.cost.perDistance>0)return Math.min(drawn,budget/state.cost.perDistance);
    const {min,max}=state.cost;
    if(budget<min)return 0;
    if(max<=min)return drawn;
    const cap=state.threshold+(state.maxDistance-state.threshold)*(budget-min)/(max-min);
    return Math.min(drawn,cap);
  },

  progress(state,distance){
    if(!Number.isFinite(state.maxDistance)||distance<=state.threshold)return 0;
    return Math.min(1,(distance-state.threshold)/Math.max(.001,state.maxDistance-state.threshold));
  },

  affordablePath(state,distance){
    if(state.cost.perDistance<=0)return state.path;
    const path=state.path.slice(0,1);
    let remaining=distance;
    for(let index=1;index<state.path.length&&remaining>.001;index++){
      const segment=state.segmentDistances[index-1]||0;
      const point=state.path[index];
      if(segment>remaining){
        const from=state.path[index-1];
        const ratio=remaining/segment;
        path.push({x:from.x+(point.x-from.x)*ratio,y:from.y+(point.y-from.y)*ratio});
        break;
      }
      path.push(point);
      remaining-=segment;
    }
    return path;
  },

  setProgress(source,state,now=performance.now()){
    if(!state.progressStateKey)return;
    const progress=this.progress(state,this.affordableDistance(source,state,now));
    if(ProgressStateService.state(source,state.progressStateKey)?.value===progress)return;

    ProgressStateService.apply(
      source,
      {
        stateKey:state.progressStateKey,
        max:1,
        operation:'set',
        value:progress
      }
    );
  },

  appendPoint(state,point,screenPoint=null,segmentDistance=0){
    if(!state||!point)return false;
    const path=state.path;
    const last=path[path.length-1];
    if(
      last&&
      Math.hypot(
        Number(point.x)-Number(last.x),
        Number(point.y)-Number(last.y)
      )<=.5
    )return false;

    if(path.length>=this.MAX_POINTS){
      // 경로 역감기 정확도를 위해 단순 압축 대신 가장 오래된 중간점을 하나 제거하고
      // 인접 세그먼트 거리를 합친다. 화면/월드 끝점 대응은 그대로 유지한다.
      if(path.length>2){
        path.splice(1,1);
        if(Array.isArray(state.screenPath)&&state.screenPath.length>1)state.screenPath.splice(1,1);
        if(Array.isArray(state.segmentDistances)&&state.segmentDistances.length>1){
          state.segmentDistances[1]=(Number(state.segmentDistances[0])||0)+(Number(state.segmentDistances[1])||0);
          state.segmentDistances.splice(0,1);
        }
      }
    }

    path.push({
      x:Number(point.x)||0,
      y:Number(point.y)||0
    });
    if(!Array.isArray(state.screenPath))state.screenPath=[];
    state.screenPath.push(screenPoint?{x:Number(screenPoint.x)||0,y:Number(screenPoint.y)||0}:null);
    if(!Array.isArray(state.segmentDistances))state.segmentDistances=[];
    state.segmentDistances.push(Math.max(0,Number(segmentDistance)||0));
    return true;
  },

  // beginPreviewSegment: 기존 누적 거리에는 영향을 주지 않고 새 프리뷰 선분의 시작점을 만든다.
  // 재개 입력처럼 포인터 기준점만 이동해야 할 때 이전 경로 끝과 직선으로 연결되는 것을 막는다.
  beginPreviewSegment(state,world,screen){
    if(!state||!world)return false;
    if(!Array.isArray(state.path))state.path=[];
    if(!Array.isArray(state.screenPath))state.screenPath=[];
    if(!Array.isArray(state.segmentDistances))state.segmentDistances=[];
    if(!Array.isArray(state.pathBreaks))state.pathBreaks=[];

    const point={x:Number(world.x)||0,y:Number(world.y)||0};
    const screenPoint=screen?{x:Number(screen.x)||0,y:Number(screen.y)||0}:null;
    const last=state.path[state.path.length-1]||null;
    if(last&&Math.hypot(point.x-Number(last.x),point.y-Number(last.y))<=.5){
      state.lastWorld=point;
      if(screenPoint)state.lastScreen=screenPoint;
      return false;
    }

    const index=state.path.length;
    state.path.push(point);
    state.screenPath.push(screenPoint);
    state.segmentDistances.push(0);
    state.pathBreaks.push(index);
    state.lastWorld=point;
    if(screenPoint)state.lastScreen=screenPoint;
    return true;
  },

  rewindDistance(source,state,distance){
    if(!state)return 0;
    const requested=Math.max(0,Number(distance)||0);
    if(requested<=0)return 0;
    const before=Math.max(0,Number(state.rewindOffset)||0);
    const maxRewind=Math.max(0,Number(state.totalDistance)||0);
    state.rewindOffset=Math.min(maxRewind,before+requested);
    this.setProgress(source,state);
    return Math.max(0,state.rewindOffset-before);
  },

  sample(now=performance.now(),force=false,source=Training.player){
    if(!Training.active||!source?.actionState)return false;
    let changed=false;

    for(const state of source.actionState.values()){
      if(state?.kind!==this.KIND)continue;

      if(state.mode==='rewind'){
        if(!force&&now-state.lastSampleAt<state.sampleInterval)continue;
        const target=this.state(source,state.targetStateKey);
        if(!target)continue;
        const world=this.pointerWorld();
        if(!world)continue;
        const screen={x:Number(Training.mouse?.x)||0,y:Number(Training.mouse?.y)||0};
        const distance=state.distanceMode==='world'
          ?Math.hypot(world.x-state.lastWorld.x,world.y-state.lastWorld.y)
          :Math.hypot(screen.x-state.lastScreen.x,screen.y-state.lastScreen.y);
        state.lastWorld={x:world.x,y:world.y};
        state.lastScreen=screen;
        state.lastSampleAt=now;
        if(distance<=.001)continue;
        state.totalDistance+=distance;
        this.appendPoint(state,world,screen,distance);
        const rewound=this.rewindDistance(source,target,distance*state.distanceScale);
        if(rewound>0){
          // 덧칠은 원래 LMB 경로를 지우지 않는다. 효과값만 감소시키고,
          // RMB 종료 후 LMB가 현재 포인터 위치에서 자연스럽게 이어지도록 샘플 기준만 옮긴다.
          target.lastWorld={x:world.x,y:world.y};
          target.lastScreen={x:screen.x,y:screen.y};
          target.lastSampleAt=now;
          changed=true;
        }
        continue;
      }

      if(state.suspendedBy&&this.state(source,state.suspendedBy))continue;
      if(state.suspendedBy)state.suspendedBy='';

      this.setProgress(source,state,now);
      if(!force&&now-state.lastSampleAt<state.sampleInterval)continue;

      const world=this.pointerWorld();
      if(!world)continue;
      const screen={
        x:Number(Training.mouse?.x)||0,
        y:Number(Training.mouse?.y)||0
      };

      const rawDistance=
        state.distanceMode==='screen'
          ?Math.hypot(
            screen.x-state.lastScreen.x,
            screen.y-state.lastScreen.y
          )
          :Math.hypot(
            world.x-state.lastWorld.x,
            world.y-state.lastWorld.y
          );
      if(rawDistance<=.001){
        state.lastSampleAt=now;
        continue;
      }

      // maxDistance는 '유효 드래그 길이(totalDistance-rewindOffset)'의 상한이다.
      // 다시 그리는 구간은 덧칠로 줄인 유효 길이부터 복구한다.
      const bounded=Number.isFinite(state.maxDistance);
      const effectiveBefore=Math.max(
        0,
        (Number(state.totalDistance)||0)-(Number(state.rewindOffset)||0)
      );
      const remaining=bounded
        ?Math.max(0,state.maxDistance-effectiveBefore)
        :rawDistance;
      if(bounded&&remaining<=.001){
        state.lastWorld={x:world.x,y:world.y};
        state.lastScreen={x:screen.x,y:screen.y};
        state.lastSampleAt=now;
        this.setProgress(source,state);
        continue;
      }
      const accepted=bounded?Math.min(rawDistance,remaining):rawDistance;
      if(accepted<=.001)continue;

      const ratio=accepted/rawDistance;
      const sampledWorld={
        x:state.lastWorld.x+(world.x-state.lastWorld.x)*ratio,
        y:state.lastWorld.y+(world.y-state.lastWorld.y)*ratio
      };
      const sampledScreen={
        x:state.lastScreen.x+(screen.x-state.lastScreen.x)*ratio,
        y:state.lastScreen.y+(screen.y-state.lastScreen.y)*ratio
      };

      let forwardRemaining=accepted;
      if((Number(state.rewindOffset)||0)>0){
        const restored=Math.min(Math.max(0,Number(state.rewindOffset)||0),forwardRemaining);
        state.rewindOffset=Math.max(0,(Number(state.rewindOffset)||0)-restored);
        forwardRemaining-=restored;
      }
      if(forwardRemaining>0){
        state.totalDistance=Number.isFinite(state.maxDistance)
          ?Math.min(state.maxDistance,state.totalDistance+forwardRemaining)
          :state.totalDistance+forwardRemaining;
      }
      state.lastWorld=sampledWorld;
      state.lastScreen=sampledScreen;
      state.lastSampleAt=now;
      this.appendPoint(state,sampledWorld,sampledScreen,accepted);
      this.setProgress(source,state);
      changed=true;
    }

    return changed;
  },

  releaseData(entity,ability){
    const module=this.abilityModule(ability,'start');
    if(!module)return null;
    const state=this.state(entity,module.stateKey);
    if(!state)return null;

    this.sample(performance.now(),true,entity);
    const distance=this.affordableDistance(entity,state);
    return {
      dragStateKey:state.stateKey,
      dragDistance:distance,
      dragProgress:this.progress(state,distance),
      dragPath:this.affordablePath(state,distance).map(point=>({x:point.x,y:point.y}))
    };
  },

  release(context,module){
    const source=context.source;
    const stateKey=String(module.stateKey||context.dragStateKey||'');
    let path=null;
    let distance=0;
    let progress=0;
    let hasRoute=true;

    if(context.network===true){
      path=Array.isArray(context.dragPath)
        ?context.dragPath
          .filter(point=>
            Number.isFinite(Number(point?.x))&&
            Number.isFinite(Number(point?.y))
          )
          .slice(0,this.MAX_POINTS)
          .map(point=>({
            x:Number(point.x),
            y:Number(point.y)
          }))
        :[];
      distance=Math.max(0,Number(context.dragDistance)||0);
      progress=Math.max(0,Math.min(1,Number(context.dragProgress)||0));
      if(module.progressStateKey){
        ProgressStateService.apply(
          source,
          {
            stateKey:String(module.progressStateKey),
            max:1,
            operation:'set',
            value:progress
          }
        );
      }
    }else{
      const state=this.state(source,stateKey);
      if(!state){
        context.handled=true;
        return false;
      }
      const now=Number(context.now)||performance.now();
      if(!Array.isArray(context.dragPath))this.sample(now,true,source);
      distance=this.affordableDistance(source,state,now);
      progress=this.progress(state,distance);
      path=this.affordablePath(state,distance).map(point=>({x:point.x,y:point.y}));
      hasRoute=state.cost.perDistance<=0||path.length>=2;
      const cost=state.cost.perDistance>0
        ?distance*state.cost.perDistance
        :state.cost.min+progress*(Math.max(state.cost.min,state.cost.max)-state.cost.min);
      const budget=StaminaService.nominalBudget(source,now);
      context.releaseStaminaCost=budget>=state.cost.min?Math.min(cost,budget):cost;
      this.setProgress(source,state,now);
      context.resourceConditionSnapshot=
        state.resourceConditionSnapshot||
        null;
    }

    const threshold=Math.max(0,Number(module.threshold)||0);
    const minimumPoints=Math.max(0,Math.floor(Number(module.minimumPoints)||0));
    const ready=
      hasRoute&&
      (distance>=threshold||module.allowClick===true)&&
      (path.length>=minimumPoints||module.allowClick===true)&&
      (!Number.isFinite(context.releaseStaminaCost)||
        StaminaService.nominalBudget(source,Number(context.now)||performance.now())>=context.releaseStaminaCost);

    context.dragPath=path;
    context.dragDistance=distance;
    context.dragProgress=progress;
    context.dragReady=ready;

    if(!ready){
      context.handled=true;
      return false;
    }

    return true;
  },

  clear(entity,module){
    if(!entity?.actionState)return false;
    const stateKey=String(module?.stateKey||'');
    const progressStateKey=String(module?.progressStateKey||'');
    let changed=false;

    if(stateKey){
      const state=this.state(entity,stateKey);
      if(state?.mode==='rewind'){
        const target=this.state(entity,state.targetStateKey);
        if(target&&module?.preservePathOnTarget===true&&Array.isArray(state.path)&&state.path.length>1){
          if(!Array.isArray(target.previewOverlayPaths))target.previewOverlayPaths=[];
          target.previewOverlayPaths.push({
            path:state.path.map(point=>({x:Number(point.x)||0,y:Number(point.y)||0})),
            pathBreaks:Array.isArray(state.pathBreaks)?[...state.pathBreaks]:[],
            color:String(state.previewColor||'255,215,0'),
            alpha:Math.max(0,Math.min(1,Number(state.previewAlphaActive)||.72)),
            lineWidth:Math.max(.5,Number(state.previewLineWidth)||2.5),
            dash:Array.isArray(state.previewDash)?[...state.previewDash]:[6,4]
          });
        }
        if(target?.suspendedBy===stateKey){
          // 덧칠 종료 시 LMB의 누적 경로 끝과 현재 포인터를 직선으로 잇지 않는다.
          // 현재 포인터를 새 프리뷰 선분의 0거리 시작점으로만 등록해 다음 샘플 기준을 맞춘다.
          const world=this.pointerWorld();
          const screen={x:Number(Training?.mouse?.x)||0,y:Number(Training?.mouse?.y)||0};
          if(world)this.beginPreviewSegment(target,world,screen);
          target.lastSampleAt=performance.now();
          target.suspendedBy='';
        }
      }
      if(entity.actionState.delete(stateKey))changed=true;
    }
    if(progressStateKey&&entity.actionState.delete(progressStateKey)){
      changed=true;
    }
    if(
      entity.attackPreview&&
      module?.preserveAttackPreview!==true&&
      (progressStateKey||module?.clearPreview===true)
    ){
      entity.attackPreview=null;
    }
    return changed;
  },

  clearAll(entity){
    if(!entity?.actionState)return false;
    let changed=false;
    for(const [key,state] of entity.actionState){
      if(state?.kind!==this.KIND)continue;
      entity.actionState.delete(key);
      if(state.progressStateKey){
        entity.actionState.delete(state.progressStateKey);
      }
      changed=true;
    }
    if(changed&&entity.attackPreview)entity.attackPreview=null;
    return changed;
  },

  blocksMovement(entity){
    if(!entity?.actionState)return false;
    for(const state of entity.actionState.values()){
      if(
        state?.kind===this.KIND&&
        state.lockMovement===true&&
        state.totalDistance>0
      )return true;
    }
    return false;
  },

  draw(ctx,entity,now=performance.now()){
    if(!ctx||!entity?.actionState)return false;
    let drawn=false;

    for(const state of entity.actionState.values()){
      if(
        state?.kind!==this.KIND||
        state.previewPath!==true||
        !Array.isArray(state.path)||
        !state.path.length
      )continue;

      ctx.save();

      // 종료된 보조 드래그 경로는 부모 드래그 세션이 끝날 때까지 누적 표시한다.
      if(Array.isArray(state.previewOverlayPaths)){
        for(const overlay of state.previewOverlayPaths){
          if(!Array.isArray(overlay?.path)||overlay.path.length<2)continue;
          ctx.beginPath();
          ctx.moveTo(overlay.path[0].x,overlay.path[0].y);
          const overlayBreaks=new Set(Array.isArray(overlay.pathBreaks)?overlay.pathBreaks:[]);
          for(let index=1;index<overlay.path.length;index++){
            if(overlayBreaks.has(index))ctx.moveTo(overlay.path[index].x,overlay.path[index].y);
            else ctx.lineTo(overlay.path[index].x,overlay.path[index].y);
          }
          ctx.strokeStyle=`rgba(${String(overlay.color||state.previewColor)},${Math.max(0,Math.min(1,Number(overlay.alpha)||.72))})`;
          ctx.lineWidth=Math.max(.5,Number(overlay.lineWidth)||state.previewLineWidth);
          ctx.setLineDash(Array.isArray(overlay.dash)?overlay.dash:state.previewDash);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      ctx.beginPath();
      ctx.moveTo(state.path[0].x,state.path[0].y);
      const pathBreaks=new Set(Array.isArray(state.pathBreaks)?state.pathBreaks:[]);
      const distance=state.mode==='rewind'?state.totalDistance:this.affordableDistance(entity,state,now);
      const visiblePath=state.mode==='rewind'?state.path:this.affordablePath(state,distance);
      for(let index=1;index<visiblePath.length;index++){
        const point=visiblePath[index];
        if(pathBreaks.has(index))ctx.moveTo(point.x,point.y);
        else ctx.lineTo(point.x,point.y);
      }

      const liveWorld=this.pointerWorld();
      const suspended=!!(state.suspendedBy&&this.state(entity,state.suspendedBy));
      const exactlyDrawn=state.mode==='rewind'||distance>=state.totalDistance-(state.rewindOffset||0)-.001;
      const atDistanceCap=state.mode!=='rewind'&&distance>=state.maxDistance-.001;
      const showLive=liveWorld&&exactlyDrawn&&!suspended&&!atDistanceCap&&
        (state.distanceMode==='screen'||state.previewLivePointer===true);
      if(showLive)ctx.lineTo(liveWorld.x,liveWorld.y);

      const thresholdReached=state.mode==='rewind'
        ?state.totalDistance>0
        :distance>=state.threshold;
      const pathAlpha=thresholdReached
        ?state.previewAlphaActive
        :state.previewAlphaBeforeThreshold;
      ctx.strokeStyle=`rgba(${state.previewColor},${pathAlpha})`;
      ctx.lineWidth=state.previewLineWidth;
      ctx.setLineDash(state.previewDash);
      ctx.stroke();
      ctx.setLineDash([]);

      const drawPoint=(point,spec)=>{
        if(!point||!spec)return;
        ctx.beginPath();
        ctx.arc(point.x,point.y,Math.max(1,Number(spec.radius)||1),0,Math.PI*2);
        ctx.fillStyle=`rgba(${String(spec.color||state.previewColor)},${Math.max(0,Math.min(1,Number(spec.alpha)||0))})`;
        ctx.fill();
      };
      drawPoint(state.path[0],state.previewStartPoint);
      drawPoint(showLive?liveWorld:visiblePath[visiblePath.length-1],state.previewEndPoint);

      ctx.restore();
      drawn=true;
    }

    return drawn;
  }
});
