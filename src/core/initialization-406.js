// Capture Escape before chat/debug inputs, and keep panel controls native.
window.addEventListener('keydown',event=>PanelController.handleGameplayKeydown(event),{capture:true});
for(const type of ['mousedown','click','contextmenu','wheel'])window.addEventListener(type,event=>{
  if(PanelController.capturesGameInput()&&!PanelController.panel('settings').contains(event.target)){
    event.preventDefault();event.stopImmediatePropagation();
  }
},{capture:true,passive:false});


window.addEventListener('keydown',event=>{
  SoundService.unlock();
  if(PanelController.capturesGameInput()||DuelSimulationClock.pausedAt!==null)return;

  if(DebugMapEditorService.active){
    if(event.code==='Escape'){
      event.preventDefault();
      event.stopPropagation();
      DebugMapEditorService.stop();
      return;
    }

    if(
      ['KeyW','KeyA','KeyS','KeyD'].includes(event.code)
    ){
      event.preventDefault();
      Training.keys.add(event.code);
      return;
    }

    if(event.code==='Space'){
      event.preventDefault();
      if(!event.repeat){
        DebugMapEditorService.dash();
      }
      return;
    }
  }

  if(
    event.code==='Backquote'&&
    DebugAccessService.canUse()&&
    !event.isComposing&&
    !DebugPanel.isTypingTarget(event.target)&&
    !DebugPanel.isTypingTarget()
  ){
    event.preventDefault();
    event.stopPropagation();
    GameInputResetService.releaseAll();
    DebugPanel.toggle();
    return;
  }

  if(DebugPanel.capturesGameInput()){
    if(DebugPanel.handleTargetShortcut(event))return;
    if(event.code==='Escape'&&!DebugPanel.isTypingTarget(event.target)){
      event.preventDefault();
      event.stopPropagation();
      DebugPanel.close();
    }
    return;
  }


  const tagSlot=['Digit1','Digit2','Digit3'].indexOf(event.code);
  if(TagMatchService.roundActive&&OnlineDuelService.active&&Training.active&&tagSlot>=0&&
    !DebugPanel.isTypingTarget(event.target)){
    if(OnlineChatService.handleKeydown(event))return;
    event.preventDefault();
    if(!event.repeat)TagMatchService.switchLocal(tagSlot);
    return;
  }

  if(CharacterCommandInputService.handleKeydown(event))return;

  if(OnlineChatService.handleKeydown(event))return;


  if(!Training.active)return;
  Training.keys.add(event.code);

  if(event.code==='Tab'){
    event.preventDefault();
  }

  if(event.code==='Space'){
    event.preventDefault();

    if(!event.repeat){
      if(Training.spectating){
        Training.spectatorDash();
      }else{
        Training.dodge();
      }
    }
  }

  if(event.code==='ShiftLeft'){
    event.preventDefault();
    if(!event.repeat)Training.use('counter');
  }

});