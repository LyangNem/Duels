// Modules register their own exit cleanup.
const CharacterExitActionService=(()=>{
  const exitHandlers=[];

  return Object.freeze({
    register(order,stop){
      exitHandlers.push({order,stop});
      exitHandlers.sort((a,b)=>a.order-b.order);
    },
    removeKinds(entity,...kinds){
      let changed=false;
      for(const [key,state] of entity?.actionState||[]){
        if(kinds.includes(state?.kind))changed=entity.actionState.delete(key)||changed;
      }
      return changed;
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
