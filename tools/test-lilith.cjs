const assert=require('node:assert/strict');
const {c,run,setClock}=require('./support/runtime-harness.cjs');

c.queueMicrotask=()=>{};
run(`
  document.createDocumentFragment=()=>document.createElement('fragment');
  const createSelectionElement=document.createElement;
  document.createElement=(tag)=>{
    const node=createSelectionElement(tag);
    node.handlers={};
    node.addEventListener=(type,handler)=>{node.handlers[type]=handler};
    return node;
  };
  Training.sessionMode='training';
  Training.renderCharacterCards();
  var selectionCards=document.getElementById('char-grid').children[0].children;
  var lilithCard=selectionCards.find(card=>card.dataset.id==='lilith');
`);
assert.equal(run('selectionCards.length'),70);
assert.ok(run('lilithCard'));
assert.equal(run("CharacterCardDataService.all().some(card=>card.id==='lilith')"),true);
assert.equal(run("CharacterCardDataService.get('lilith').name"),'릴리트');
assert.equal(run('Training.selectRandomCharacter()'),true);
assert.ok(run('CharacterCardDataService.get(Training.selectedCharacterId)'));

run(`
  Training.selectedCharacterId='lilith';
  Training.start();
  DebugMapService.walls=()=>[];
  DebugMapService.movementWalls=()=>[];
  var player=Training.player;
  player.x=400; player.y=400;
  var enemy=EntityService.create({id:'test-lilith',kind:'dummy',teamId:'enemy',
    x:510,y:400,radius:20,maxHealth:10000});
  var swordMode=()=>ModeStateService.current(player,'lilith-sword');
  var advance=()=>SimulationScheduleService.update(performance.now());
  var aim=0;
  Training.aimAngle=()=>aim;

`);
assert.equal(run('player.health'),1100);
assert.equal(run("player.character.attacks.lmb.range"),160);
assert.equal(run("player.character.attacks.counter.modules.find(m=>m.type==='movement.neutralize-knockback').distance"),84);
assert.equal(run("JSON.stringify(player.character.tooltipSkills.slice(0,4).map(skill=>CharacterDescriptionService.skillCost(player.character,skill,player.character.attacks[skill.attack])))"),'[150,200,400,400]');
assert.equal(run("CharacterDescriptionService.interpolate(player.character,{...player.character.tooltipSkills[1],text:'피해 {minDamage}~{maxDamage}'})"),'피해 100~250');
assert.equal(run('swordMode()'),'closed');
assert.equal(run("ModeGearPresentationService.facingAngle(player,player.character.worldEffectModules[0])"),0);
assert.equal(run("Training.use('lmb',0)"),true);
assert.ok(run("Training.fx.some(effect=>effect.type==='arcSweep'&&effect.animateSweep)"));

assert.equal(run('enemy.health'),9850);
assert.equal(run('player.maxStamina-player.stamina'),150);
assert.equal(run("Training.use('rmb',Math.PI/2)"),true);
assert.equal(run('player.maxStamina-player.stamina'),550);
setClock(1399);run('advance()');
assert.equal(run('enemy.health'),9850);
assert.equal(run('swordMode()'),'closed');
setClock(1400);run('advance()');
assert.equal(run('enemy.health'),9850);
setClock(1510);run('EffectSpawnService.update()');
assert.equal(run('enemy.health'),9650);
assert.equal(run('swordMode()'),'open');
assert.equal(run('enemy.forcedMotion.directionX>0 && enemy.forcedMotion.distance===155'),true);

for(const [distance,damage,time] of [[45,100,1700],[85,150,2200],[150,200,2700],[250,250,3200]]){
  setClock(time);
  run(`enemy.x=400+${distance};player.stamina=player.maxStamina`);
  const before=run('enemy.health');
  assert.equal(run("Training.use('lmb',0)"),true);
  assert.equal(run('enemy.health'),before-damage);
  assert.equal(run('player.maxStamina-player.stamina'),200);
}
assert.equal(run("player.stamina=player.maxStamina;Training.use('rmb',Math.PI/2)"),true);
assert.equal(run('player.maxStamina-player.stamina'),400);
setClock(3599);run('advance()');
assert.equal(run('swordMode()'),'open');
setClock(3600);run('advance()');
assert.equal(run('swordMode()'),'closed');
assert.notEqual(run('enemy.forcedMotion.kind'),'pull');
setClock(3790);run('EffectSpawnService.update()');
assert.equal(run("enemy.forcedMotion.kind"),'pull');
assert.equal(run("BuffService.live(enemy,'invulnerable').length"),0);
assert.equal(run("ActionStateCombatPolicyService.isEvasionUntargetable(enemy)"),true);
assert.equal(run("RelationService.canTarget(player,enemy,{},player.character.attacks.lmb)"),false);
const liftedHealth=run("enemy.health");
run(`
  enemy.x=520;enemy.y=400;
  var behind=EntityService.create({id:'test-lilith-behind',kind:'dummy',teamId:'enemy',
    x:600,y:400,radius:20,maxHealth:1000});
  var testProjectile={...GAME_DATA.characters.runef.attacks.lmb,cost:0,cd:0};
  TriggeredAttackService.execute(player,testProjectile,0,{skipWindup:true});
  for(let frame=0;frame<35;frame++)ProjectileService.update(1);
`);
assert.ok(run("behind.health<behind.maxHealth"));
assert.equal(run("enemy.health"),liftedHealth);


assert.equal(run("DamagePipeline.apply({source:player,target:enemy,attack:player.character.attacks.lmb}).applied"),false);
assert.equal(run("CCService.live(enemy,'stun')[0].data.liftHeight"),26);
assert.ok(run("TrainingWorldDrawService.sampleEntityBody(Training,enemy,3910).bodyY<enemy.y"));
setClock(4030);
assert.equal(run("ActionStateCombatPolicyService.isEvasionUntargetable(enemy)"),false);
assert.equal(run("RelationService.canTarget(player,enemy,{},player.character.attacks.lmb)"),true);
assert.equal(run("CCService.has(enemy,'stun')"),false);
setClock(4600);
run("enemy.x=420;enemy.y=610;CounterStockService.acquire(player,3000,4600,4600)");
assert.equal(run("Training.use('counter',0)"),true);
setClock(4900);
run('CounterModuleService.update(player,4900,()=>0)');
assert.equal(run('swordMode()'),'open');
assert.equal(run("player.stamina=player.maxStamina;(aim=Math.PI,Training.use('rmb',Math.PI))"),true);
setClock(5300);run('advance()');
assert.equal(run('swordMode()'),'closed');
console.log('PASS Lilith forms, 400 ms windups, damage bands, lift and pull, counter and switching on miss');
