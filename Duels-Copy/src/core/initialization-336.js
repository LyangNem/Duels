

GameEvents.on('scripted-projectile-arrived',event=>{
  const projectile=event?.projectile;
  const meta=projectile?.cookingMealMeta;
  const source=projectile?.source;
  if(!meta||!source||!CookingService.config(source))return;
  if(meta.mode==='thrown'&&String(event?.motion?.mode||'')==='anchored-arc'){
    if(EntitySimulationAuthorityService.isLocal(source)){
      CookingService.applyThrownMeal(source,event.target||source,meta.count);
    }
  }
});