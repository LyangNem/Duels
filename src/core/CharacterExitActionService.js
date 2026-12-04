// Modules register their own exit cleanup and optional character-slot state.
const CharacterExitActionService=(()=>{
  const exitHandlers=[];
  const slotKinds=new Set();

  return Object.freeze({
    register(order,stop){
      exitHandlers.push({order,stop});
      exitHandlers.sort((a,b)=>a.order-b.order);
    },
    keepInSlot(kind){
      slotKinds.add(kind);
    },
    removeKinds(entity,...kinds){
      let changed=false;
      for(const [key,state] of entity?.actionState||[]){
        if(kinds.includes(state?.kind))changed=entity.actionState.delete(key)||changed;
      }
      return changed;
    },
    exchangeSlots(entity,outgoing,incoming){
      if(!entity.actionState)return;
      outgoing.actionState.clear();
      for(const [key,state] of entity.actionState){
        if(!slotKinds.has(state?.kind))continue;
        outgoing.actionState.set(key,state);
        entity.actionState.delete(key);
      }
      for(const [key,state] of incoming.actionState){
        entity.actionState.set(key,state);
      }
      incoming.actionState.clear();
    },
    stop(entity,now=performance.now(),reason='death'){
      if(!entity)return false;
      let changed=false;
      for(const {stop} of exitHandlers){
        changed=stop(entity,now,reason)||changed;
      }
      return changed;
    }
  });
})();
