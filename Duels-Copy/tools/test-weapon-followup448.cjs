const assert=require('node:assert/strict');
const {run,setClock}=require('./support/runtime-harness.cjs');
function start(id){
 setClock(1000);
 run(`Training.selectedCharacterId='${id}';Training.start();var p=Training.player;
 p.x=500;p.y=500;Training.dummy.x=2000;Training.dummy.y=2000;
 DebugMapService.walls=()=>[];DebugMapService.movementWalls=()=>[];`);
}
start('sherina');
assert.ok(run(`['lmb','counter'].every(key=>{
 const a=p.character.attacks[key],preview=AttackPreviewService.fromAttack(p,a,0,2000);
 return preview.parts.every(part=>part.halfWidth===18)&&
 a.modules.filter(m=>m.damage).every(m=>m.halfWidth===18&&m.damage.module.halfWidth===18)&&
 a.modules.filter(m=>m.type==='field.area').every(m=>m.halfWidth===18);
})`));
start('bell');
run(`var ally=EntityService.create({id:'ally448',kind:'player',teamId:p.teamId,maxHealth:1000,radius:20,x:560,y:500});
 TriggeredAttackService.execute(p,p.character.attacks.rmb,0,{targetEntityId:ally.id,targetPoint:ally});`);
const style=()=>run('ModeGearPresentationService.sampleWeapons(p,1,performance.now()).images[0].config.style');
assert.equal(style(),'bell-healing-cross');
setClock(1100);assert.ok(run('ModeGearPresentationService.sampleWeapons(p,1,1100).images[0].sample.spin')>0);
setClock(1300);run('TriggeredAttackService.execute(p,p.character.attacks.rescueAid,0);');
setClock(2099);assert.equal(style(),'bell-healing-cross');
setClock(2100);assert.equal(style(),'rescue-whistle');
run('TriggeredAttackService.execute(p,p.character.attacks.counter,0,{targetEntityId:ally.id,targetPoint:ally});');
assert.equal(style(),'bell-analgesic-syringe');
setClock(2200);assert.ok(run('ModeGearPresentationService.sampleWeapons(p,1,2200).images[0].sample.spin')>0);
start('lunet');
run('TriggeredAttackService.execute(p,p.character.attacks.counter,0);');
assert.equal(style(),'lunet-cocktail-glass');
start('phase');
run('ModeStateService.toggle(p,{stateKey:"phase-weapon-action",values:["a","b"]});');
setClock(1100);
assert.ok(run(`(()=>{const f=()=>ModeGearPresentationService.sampleWeapons(p,1,1100).images[0].sample.spin;
p.health=p.maxHealth;const full=f();p.health=p.maxHealth*.15;return f()>full;})()`));
start('roon');
run(`var t=Training.dummy;t.healthPolicy.invulnerable=false;
 var q=EntityService.create({id:'mate448',kind:'player',teamId:p.teamId,maxHealth:1000,radius:20,x:510,y:500});
 q.character=p.character;
 var m=p.character.attacks.lmb.modules.find(m=>m.stateKey==='roon-slush');
 AttackModuleService.applyHitProgress(p,t,m,{healthDamage:100});
 AttackModuleService.applyHitProgress(q,t,m,{healthDamage:100});`);
assert.equal(run('ProgressStateService.state(t,"roon-slush").value'),2);
start('hapupu');
run(`var t=Training.dummy;var q=EntityService.create({id:'mate448',kind:'player',teamId:p.teamId,maxHealth:1000,radius:20,x:510,y:500});
var m=p.character.attacks.lmb.modules.find(m=>m.type==='stack.mark');
StackMarkService.apply(p,t,m);StackMarkService.apply(q,t,m);`);
assert.ok(run('StackMarkService.statesForTarget(t).length===1&&StackMarkService.statesForTarget(t)[0].state.stacks===2&&StackMarkService.statesForTarget(t)[0].source===q'));
console.log('PASS matching widths, Bell and Lunet images, Phase health speed, shared Roon meter and shared Hapupu marks');
