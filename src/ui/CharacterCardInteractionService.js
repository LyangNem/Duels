

const CharacterCardInteractionService=Object.freeze({
  holdDuration:800,
  saving:new Set(),
  canSwitchArt(card,account=AccountState.current){
    const id=card?.dataset.id;
    const pid=card?.dataset.masteryPid;
    const uid=account?.firebaseUid;
    const owner=card?._recordAccountData;
    return !!(
      id&&uid&&account.firebaseAccount===true&&!account.isGuest&&
      uid===globalThis.DuelsFirebase?.currentUser?.()?.uid&&
      (!pid||pid===RoomService.localPid)&&
      (!(owner?.firebaseUid||owner?.accountId)||(owner.firebaseUid||owner.accountId)===uid)&&
      DisplaySettings.state.characterCardIllustrations&&
      CharacterRecordService.tier(CharacterRecordService.points(id,account)).masterLevel===10
    );
  },
  async switchArt(card,{all=false}={}){
    const account=AccountState.current;
    if(!this.canSwitchArt(card,account))return;
    const id=card.dataset.id;
    const uid=account.firebaseUid;
    if(this.saving.has(uid))return;

    const useDefault=!ProfileCharacterImageService.usesDefaultArt(account,id);
    const ids=new Set(this.artHoldCards(card,all).map(target=>target.dataset.id));
    const characterIds=[...ids].filter(characterId=>
      ProfileCharacterImageService.usesDefaultArt(account,characterId)!==useDefault
    );
    const changes=Object.fromEntries(characterIds.map(characterId=>[characterId,useDefault]));
    this.saving.add(uid);
    try{
      const firebase=globalThis.DuelsFirebase;
      await firebase.setOwnAceDefaultArt(uid,changes);
      const current=AccountState.current;
      const user=firebase.currentUser();
      if(current?.firebaseUid!==uid||user?.uid!==uid)return;
      current.profile={
        ...current.profile,
        aceDefaultArt:{...current.profile?.aceDefaultArt,...changes}
      };
      FirebaseAccountCacheService.save(current,user);
      const profile=PlayerProfileService.snapshot(current);
      const member=RoomService.localMember();
      if(member)member.profile=profile;
      const points=CharacterRecordService.points(id,current);
      const stats=current.characterStats?.[id]||null;
      GameEvents.emit('character-record-changed',{
        pid:RoomService.localPid,characterId:id,characterIds,points,stats,profile,local:true
      });
      if(OnlineDuelService.active&&member){
        RoomService.sendGameplay({
          type:'duel-record-update',roundToken:OnlineDuelService.roundToken,
          characterId:id,aceArtCharacterIds:characterIds,points,stats,profile
        });
      }
    }catch(error){
      console.warn('[Duels] ACE 일러스트 설정 저장 실패',error);
    }finally{
      this.saving.delete(uid);
    }
  },
  artHoldCards(card,all){
    if(!all)return [card];
    const screen=card.closest('.screen')||card.parentElement;
    return screen
      ?[...screen.querySelectorAll('.char-card[data-id]')].filter(target=>this.canSwitchArt(target))
      :[card];
  },
  createArtHoldGauge(card,elapsed){
    const ns='http://www.w3.org/2000/svg';
    const gauge=document.createElementNS(ns,'svg');
    gauge.setAttribute('class','ace-art-hold-gauge');
    const width=Math.max(3,card.clientWidth-8);
    const height=Math.max(3,card.clientHeight-8);
    gauge.setAttribute('viewBox',`0 0 ${width} ${height}`);
    gauge.setAttribute('preserveAspectRatio','none');
    gauge.setAttribute('aria-hidden','true');
    gauge.style.setProperty('--ace-hold-duration',`${this.holdDuration}ms`);
    gauge.style.setProperty('--ace-hold-delay',`${-elapsed}ms`);
    const path=document.createElementNS(ns,'path');
    const middle=width/2;
    const bottom=height-1;
    path.setAttribute('d',`M${middle} ${bottom} H1 V1 H${width-1} V${bottom} H${middle}`);
    path.setAttribute('pathLength','1');
    gauge.appendChild(path);
    card.appendChild(gauge);
    return gauge;
  },
  bindArtHold(card){
    let hold=null;
    let suppressClick=false;
    const syncGauges=all=>{
      const targets=new Set(this.artHoldCards(card,all));
      const elapsed=performance.now()-hold.start;
      for(const [target,gauge] of hold.gauges){
        if(targets.has(target))continue;
        gauge.remove();
        hold.gauges.delete(target);
      }
      for(const target of targets){
        if(!hold.gauges.has(target)){
          hold.gauges.set(target,this.createArtHoldGauge(target,elapsed));
        }
      }
    };
    const changeShift=event=>{
      if(event.key==='Shift')syncGauges(event.shiftKey);
    };
    const clear=()=>{
      if(!hold)return;
      hold.listeners.abort();
      for(const gauge of hold.gauges.values())gauge.remove();
      hold=null;
    };

    card.addEventListener('pointerdown',event=>{
      if(event.button!==0||event.isPrimary===false)return;
      suppressClick=false;
      clear();
      if(
        card.classList.contains('record-detail-open')||
        event.target.closest?.('button,input,select,a')||
        !this.canSwitchArt(card)
      )return;
      hold={
        gauges:new Map(),listeners:new AbortController(),pointerId:event.pointerId,start:performance.now(),
        x:event.clientX,y:event.clientY,uid:AccountState.current.firebaseUid,id:card.dataset.id
      };
      const {signal}=hold.listeners;
      window.addEventListener('keydown',changeShift,{signal});
      window.addEventListener('keyup',changeShift,{signal});
      window.addEventListener('blur',clear,{signal});
      syncGauges(event.shiftKey);
      CharacterTooltip.hide();
    });
    card.addEventListener('pointermove',event=>{
      if(hold?.pointerId!==event.pointerId)return;
      if(Math.hypot(event.clientX-hold.x,event.clientY-hold.y)>10)clear();
    });
    for(const type of ['pointerleave','pointercancel']){
      card.addEventListener(type,event=>{
        if(hold?.pointerId===event.pointerId)clear();
      });
    }
    card.addEventListener('pointerup',event=>{
      if(hold?.pointerId!==event.pointerId)return;
      const completed=performance.now()-hold.start>=this.holdDuration&&
        AccountState.current?.firebaseUid===hold.uid&&card.dataset.id===hold.id;
      clear();
      if(!completed)return;
      suppressClick=true;
      this.switchArt(card,{all:event.shiftKey});
    });
    card.addEventListener('click',event=>{
      if(!suppressClick||event.detail===0)return;
      suppressClick=false;
      event.preventDefault();
      event.stopImmediatePropagation();
    },true);
  },
  target(event){
    const card=event?.target?.closest?.('.char-card[data-id]');
    if(!card||!card.isConnected)return null;
    return card;
  },
  handleContextMenu(event){
    const card=this.target(event);
    if(!card)return false;

    event.preventDefault();
    event.stopPropagation();
    CharacterTooltip.hide();
    CharacterRecordService.cycle(card,{all:event.shiftKey});
    return true;
  },

  bind(
    card,
    {
      account=AccountState.current
    }={}
  ){
    if(!card)return false;

    card._recordAccountData=
      account||
      AccountState.current;

    if(
      card.dataset.characterCardContextBound===
      'true'
    )return true;

    card.dataset.characterCardContextBound=
      'true';
    this.bindArtHold(card);

    card.addEventListener(
      'contextmenu',
      event=>{
        this.handleContextMenu(event);
      }
    );

    return true;
  }
});