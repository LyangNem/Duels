const assert=require('node:assert/strict');
const {run,setClock}=require('./support/runtime-harness.cjs');
function start(id){
  setClock(1000);
  run(`Training.selectedCharacterId='${id}';Training.start();
    var p=Training.player; p.x=500;p.y=500;
    Training.dummy.x=2000;Training.dummy.y=2000;
    DebugMapService.walls=()=>[];DebugMapService.movementWalls=()=>[];
    Training.aimAngle=()=>0;Training.mouseWorld=()=>({x:625,y:520});`);
}
start('hapupu');
run(`var bot=EntityService.create({id:'testBot',kind:'bot',teamId:'enemy',maxHealth:1000,radius:20,x:625,y:500});
var summon=EntityService.create({id:'testSummon',kind:'summon',teamId:'enemy',maxHealth:1000,radius:20,x:625,y:540});
Training.use('lmb');`);
assert.ok(run(`[bot,summon].every(e=>e.health===900&&StackMarkService.statesForTarget(e)[0].state.stacks===1)`));
assert.equal(run(`(()=>{let calls=0;const ctx=new Proxy({fillRect(){calls++}},{get(o,k){return o[k]||(()=>{})}});
 WorldGaugeModuleService.drawStackMarks(ctx,bot,0,0);
 WorldGaugeModuleService.drawStackMarks(ctx,summon,0,0);return calls;})()`),12);
start('lime');
run(`ClusterSummonService.spawn(p,'slime',{stage:3,x:600,y:500});ClusterSummonService.replaceOwnerBeforeDefeat(p);
 var ref=p.character.worldGaugeModules[0].valueRef;
 var remote={id:'test-remote-lime',kind:'player',character:p.character,actionState:new Map()};
 ModeStateService.applyRemote(remote,JSON.parse(JSON.stringify(ModeStateService.serialize(p))));`);
assert.equal(run('WorldGaugeModuleService.value(p,ref)'),3);
assert.equal(run('WorldGaugeModuleService.value(remote,ref)'),3);
assert.equal(run('ModeGearPresentationService.sampleWeapons(remote,1,1000).images.length'),0);
start('sherina');
run('TriggeredAttackService.execute(p,p.character.attacks.lmb,0);');
assert.ok(run(`Training.fx.some(f=>f.damage&&f.hidePresentation===true)&&
 Training.fx.some(f=>f.type==='progressRect'&&!f.hideDuringReveal&&f.pathTimeline&&f.halfWidth===18)`));
assert.ok(run(`(()=>{const s=InstalledAreaFieldService.states(p,'sherina-lmb-echo')[0]; const t=InstalledAreaFieldService.pathTimeline(s,1100);return Math.abs(t.length-168)<.001})()`));
start('lete');
run('TriggeredAttackService.execute(p,p.character.attacks.lmb,0);');
for(let i=0;i<3;i++){
  const now=1000+i*80;setClock(now);
  run(`SimulationScheduleService.update(${now})`);
  assert.equal(run('ModeStateService.state(p,"lete-weapon-action")?.turns'),i+1);
}
start('shairaz');
run(`var trapAttack=p.character.attacks.rmb;var trap=InstalledAreaFieldService.activatePoint(
 p,trapAttack.modules.find(m=>m.type==='field.area'),{x:625,y:500},{attack:p.character.attacks.trapTrigger});
 Training.dummy.x=625;Training.dummy.y=500;`);
setClock(1600);run('InstalledAreaFieldService.update(1600)');
assert.equal(run('ModeGearPresentationService.weaponEchoes.get(p.id)?.length'),1);
assert.equal(run('ModeGearPresentationService.weaponEchoes.get(p.id)[0].snapshot.x'),500);
start('ki');
run(`var reward=FieldDodgeRewardService.definition(p,'ki-forecast');var before=p.x;
 FieldDodgeRewardService.apply(p,reward,{x:700,y:500}); p.x=531;`);
assert.equal(run('ModeGearPresentationService.weaponEchoes.get(p.id)?.length||0'),0);
setClock(1500);run('SimulationScheduleService.update(1500)');
assert.equal(run('ModeGearPresentationService.weaponEchoes.get(p.id)[0].snapshot.x'),531);
console.log('PASS mark gauges, revived slime stage and remote state, single progressive echo, actual three shots, trap and coin echoes');
start('nsonya');
run('TriggeredAttackService.execute(p,p.character.attacks.rmbPulse,0);');
assert.equal(run('ModeGearPresentationService.sampleWeapons(p,1,1000).images[0].config.style'),'nsonya-music-note');
run('TriggeredAttackService.execute(p,p.character.attacks.counter,0);SimulationScheduleService.update(1000);');
assert.equal(run('ModeGearPresentationService.sampleWeapons(p,1,1000).images[0].config.style'),'repeating-crossbow');
assert.equal(run('ModeStateService.state(p,"nsonya-counter-spin")?.turns'),1);
start('dazbin');
run(`var ally=EntityService.create({id:'a447',kind:'player',teamId:'blue',maxHealth:1000,radius:20,x:800,y:500});
 var enemy=EntityService.create({id:'e447',kind:'player',teamId:'red',maxHealth:1000,radius:20,x:900,y:500});
 p.teamId='blue';
 var paint=GAME_DATA.characters.dazbin.attacks.lmb;
 for(const source of [p,ally,enemy]){
  const attack=paint;
  ProjectileService.spawn({source,attack,x:630,y:500,angle:0,projectile:{speed:1,radius:12},range:1000});
 }
 TriggeredAttackService.execute(p,p.character.attacks.counter,0);`);
assert.equal(run('ProjectileService.items.length'),3);
assert.equal(run('ModeGearPresentationService.weaponEchoes.get(p.id)?.length||0'),0);
setClock(1100);run('EffectSpawnService.update(1100);');
assert.ok(run('ProjectileService.items.length===2&&ProjectileService.items.every(v=>v.source!==enemy)'));
assert.equal(run('ModeGearPresentationService.weaponEchoes.get(p.id)?.length'),1);
console.log('PASS Nsonya note and counter spin; Dazbin clears only hostile shots and echoes only on a clear');
