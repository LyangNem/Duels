const assert=require('node:assert/strict');
const {run,setClock}=require('./support/runtime-harness.cjs');

function start(id,slot,stamina=1500){
  setClock(1000);
  run(`Training.selectedCharacterId='${id}';Training.start();
    Training.settings.infiniteStam=false;Training.player.stamina=${stamina};
    Training.aimAngle=()=>0;PointerHoldInputService.press('${slot}')`);
}
const stamina=()=>run('Training.player.stamina');
const holdUntil=ms=>{
  setClock(1000+ms);
  run('ChargedAttackService.update(Training.player,performance.now())');
};
for(const [id,slot,duration,cost] of [
  ['mainmad','lmb',1000,400],['gereta','rmb',1500,500],
  ['sherina','lmb',700,200],['cherity','lmb',700,750],['nanamnang','lmb',300,250]
]){
  start(id,slot);
  assert.equal(stamina(),1500,id);
  holdUntil(Math.floor(duration/2));
  assert.equal(stamina(),1500,id);
  holdUntil(duration);
  assert.equal(stamina(),1500,id);
  run(`PointerHoldInputService.release('${slot}')`);
  assert.equal(stamina(),1500-cost,id);
  run(`PointerHoldInputService.release('${slot}')`);
  assert.equal(stamina(),1500-cost,id);
}

start('mainmad','lmb');
holdUntil(500);
run('ChargedAttackService.cancel(Training.player)');
assert.equal(stamina(),1500);
run("PointerHoldInputService.release('lmb')");
assert.equal(stamina(),1500);

start('mainmad','lmb',275);
holdUntil(1000);
assert.equal(stamina(),275);
run("PointerHoldInputService.release('lmb')");
assert.equal(stamina(),0);

start('mainmad','lmb',275);
holdUntil(1000);
run('Training.player.stamina=100');
run("PointerHoldInputService.release('lmb')");
assert.equal(stamina(),100);
for(const [id,cost] of [['mehugu',200],['nanamnang',250]]){
  start(id,'lmb',0);
  assert.equal(run('ChargedAttackService.states(Training.player).length'),1,id);
  holdUntil(500);
  assert.equal(run('ChargedAttackService.releaseData(Training.player,Training.player.character.abilities.lmb).resolvedChargeProgress'),0,id);
  run('StaminaService.restore(Training.player,100,performance.now())');
  holdUntil(650);
  const partial=run('ChargedAttackService.releaseData(Training.player,Training.player.character.abilities.lmb).resolvedChargeProgress');
  assert.equal(partial,100/cost,id);
  run(`StaminaService.restore(Training.player,${cost-100},performance.now())`);
  holdUntil(800);
  assert.equal(run('ChargedAttackService.releaseData(Training.player,Training.player.character.abilities.lmb).resolvedChargeProgress'),1,id);
  assert.equal(stamina(),cost,id);
  run("PointerHoldInputService.release('lmb')");
  assert.equal(stamina(),0,id);

  start(id,'lmb',0);
  holdUntil(500);
  run("PointerHoldInputService.release('lmb')");
  assert.equal(stamina(),0,id);
  assert.equal(run('ChargedAttackService.states(Training.player).length'),0,id);
  assert.equal(run("Training.player.cooldowns.get(Training.player.character.attacks.lmb.id)||0"),0,id);
}
const roster=JSON.parse(run(`JSON.stringify(Object.values(GAME_DATA.characters)
  .flatMap(character=>Object.entries(character.abilities||{})
    .filter(([,ability])=>ability.trigger?.modules?.some(module=>module.type==='charge.attack.start'))
    .map(([slot,ability])=>{
      const attack=AbilityService.attackById(character,ability.attackId);
      return [character.id,slot,attack.charge.duration,ChargedAttackService.maxProgress(attack),
        attack.charge.fullCost??attack.charge.costMax];
    })))`));
assert.equal(roster.length,10);
for(const [id,slot,duration,maximum,cost] of roster){
  start(id,slot,0);
  assert.equal(run('ChargedAttackService.states(Training.player).length'),1,id);
  const read=()=>run(`ChargedAttackService.releaseData(Training.player,Training.player.character.abilities['${slot}']).resolvedChargeProgress`);
  holdUntil(duration);
  assert.equal(read(),0,id);
  run(`StaminaService.restore(Training.player,${cost*.8},performance.now())`);
  holdUntil(duration+100);
  assert.ok(read()>0&&read()<maximum,id);
  run(`StaminaService.restore(Training.player,${cost},performance.now())`);
  holdUntil(duration+200);
  assert.equal(read(),maximum,id);
}
console.log('PASS hold, release, cancellation, and insufficient stamina');

function special(id,stamina){
  setClock(1000);
  run(`PointerHoldInputService.releaseAll(false);Training.selectedCharacterId='${id}';Training.start();
    Training.settings.infiniteStam=false;Training.player.stamina=${stamina};
    Training.player.x=500;Training.player.y=500;Training.aimAngle=()=>0;
    Training.mouse.x=100;Training.mouse.y=100;
    globalThis.chargePointer={x:600,y:500};
    Training.mouseWorld=()=>chargePointer`);
}

special('hatsuhats',0);
run("PointerHoldInputService.press('lmb');Training.mouse.x=450;chargePointer={x:950,y:500}");
setClock(1020);
run('DragPathInputService.sample(performance.now())');
const brushProgress=()=>run("ProgressStateService.state(Training.player,'progress:hatsuhats:lmb').value");
assert.equal(stamina(),0);
assert.equal(brushProgress(),0);
run('StaminaService.restore(Training.player,250,performance.now());DragPathInputService.sample(performance.now())');
assert.equal(brushProgress(),.5);
assert.equal(stamina(),250);
run("PointerHoldInputService.release('lmb')");
assert.equal(stamina(),0);
assert.ok(run("Training.player.cooldowns.has('attack.hatsuhats.lmb')"));

special('hatsuhats',99);
run("PointerHoldInputService.press('lmb');PointerHoldInputService.release('lmb')");
assert.equal(stamina(),99);
assert.equal(run("Training.player.cooldowns.has('attack.hatsuhats.lmb')"),false);

for(const [id,stateKey,attackId] of [
  ['hatsuhats','drag:hatsuhats:rmb','attack.hatsuhats.rmb'],
  ['geopin','drag:geopin:rmb','attack.geopin.rmb']
]){
  special(id,0);
  run("PointerHoldInputService.press('rmb');chargePointer={x:800,y:500}");
  assert.equal(run(`!!DragPathInputService.state(Training.player,'${stateKey}')`),true,id);
  setClock(1020);
  run('DragPathInputService.sample(performance.now());StaminaService.restore(Training.player,70,performance.now())');
  assert.equal(stamina(),70,id);
  run("PointerHoldInputService.release('rmb')");
  assert.ok(stamina()<1e-6,id);
  assert.ok(run(`Training.player.cooldowns.has('${attackId}')`),id);
}

const punches=()=>run("ProgressStateService.state(Training.player,'raise-punch-charge')?.value??0");
special('raise',0);
run("Training.dummy.x=1000;Training.use('lmb');Training.use('lmb');Training.use('lmb')");
assert.equal(punches(),0);
assert.equal(run('ProgressStateService.blocksStaminaRegen(Training.player)'),false);
run('StaminaService.restore(Training.player,65,performance.now());MultiClickAttackService.updateAimExit(Training.player)');
assert.equal(punches(),2);
assert.equal(stamina(),65);
run("Training.dummy.x=580;Training.dummy.y=500;Training.use('lmb')");
assert.equal(stamina(),5);
assert.equal(punches(),0);
assert.ok(run("Training.player.cooldowns.has('attack.raise.lmb')"));

special('raise',90);
run(`Training.dummy.x=1000;Training.use('lmb');Training.use('lmb');
  const raiseCounter=Training.player.character.abilities.counter;
  CounterModuleService.execute(
    {source:Training.player,ability:raiseCounter,attack:Training.player.character.attacks.counter,angle:0},
    raiseCounter.trigger.modules[0]);`);
assert.equal(stamina(),90);
setClock(1300);
assert.equal(run('CounterModuleService.finish(Training.player,0)'),true);
assert.equal(stamina(),90);
assert.equal(punches(),0);
console.log('PASS drag and repeated-click charge recovery, one-time release and free charged counter');
