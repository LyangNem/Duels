const assert=require('node:assert/strict');const {run,setClock}=require('./support/runtime-harness.cjs');
assert.equal(run('GAME_DATA.characters.mainmad.attacks.lmb.modules[0].halfWidth'),56);
assert.equal(run('GAME_DATA.characters.intu.attacks.sniper.modules[0].radius'),14.7);
for(const [id,slot,cost] of [['lete','lmb',250],['lunet','lmb',350],['lunet','rmb',600],['airi','rmb',400],['deltroove','rmb',500]])assert.equal(run(`GAME_DATA.characters.${id}.attacks.${slot}.cost`),cost);
assert.equal(run('GAME_DATA.characters.airi.attacks.lmb.cd'),240);assert.equal(run('GAME_DATA.characters.airi.attacks.lmb.modules[0].radius'),13.5);assert.equal(run('GAME_DATA.characters.airi.attacks.lmb.modules[1].interval'),120);
assert.equal(run('GAME_DATA.characters.gereta.attacks.rmb.modules[0].halfWidth'),72);
for(const [t,ms] of [[0,200],[.5,500],[1,800]])assert.equal(run(`ChargedAttackService.dynamicSpec(GAME_DATA.characters.gereta.attacks.rmb,${t}).modules[1].duration`),ms);
assert.equal(run("GAME_DATA.characters.hapupu.abilities.rmb.trigger.modules[0].drainPerSecond"),300);
assert.equal(run("GAME_DATA.characters.airi.worldEffectModules[0].style"),'service-pistol');assert.ok(run("!!WEAPON_IMAGE_DEFS['service-pistol']"));
for(const key of ['lmb','rmb','counter']){
 const total=run(`GAME_DATA.characters.terdion.attacks.${key}.range/GAME_DATA.characters.terdion.attacks.${key}.modules[0].speed*GAME_DATA.frameMs`);
 run(`var fuse=GAME_DATA.characters.terdion.attacks.${key}.modules.find(m=>m.type==='projectile.impact').fuse;var p={behavior:{impact:{fuse}},createdAt:1000,travel:0}`);
 assert.ok(Math.abs(run('ProjectileImpactService.remainingFuse(p,1000)')-total-500)<1e-6);
 run('p.travel=fuse.range');assert.equal(run('ProjectileImpactService.remainingFuse(p,5000)'),500);
}
for(const id of ['lian','cyien','shello']){
 setClock(1000);run(`Training.selectedCharacterId='${id}';Training.start();Training.player.x=500;Training.player.y=500;Training.dummy.x=700;Training.dummy.y=500;AttackGuardService.active.clear();var guardModule=Object.values(Training.player.character.attacks).flatMap(a=>a.modules||[]).find(m=>m.type==='attack.guard');DebugMapService.walls=()=>[];DebugMapService.movementWalls=()=>[];AttackGuardService.activate(Training.player,guardModule,0,1000);var context={source:Training.dummy,target:Training.player,attack:{id:'test407',tags:['히트스캔'],modules:[{type:'delivery.area'}]},execution:{directionAngle:Math.PI},impact:{type:'area',origin:{x:700,y:500}}};`);
 assert.ok(run('!!AttackGuardService.blockingGuard(context,1000)'),id+' open path blocks');
 run('DebugMapService.walls=()=>[{x:590,y:400,w:20,h:200}]');assert.equal(run('AttackGuardService.blockingGuard(context,1000)'),null,id+' wall separates guard from attack');
}
console.log('PASS407 balances, fuse+500ms including max range, distinct pistol definition, all three guards blocked by wall');
