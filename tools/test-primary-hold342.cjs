const assert=require('node:assert/strict');
const {run,setClock}=require('./support/runtime-harness.cjs');
function start(id){setClock(1000);run(`PointerHoldInputService.releaseAll(false);Training.selectedCharacterId=${JSON.stringify(id)};Training.start();OnlineDuelService.active=false;Training.settings.infiniteStamina=false;Training.player.x=500;Training.player.y=500;Training.dummy.x=700;Training.dummy.y=500;Training.dummy.healthPolicy.invulnerable=false;Training.aimAngle=()=>0;Training.mouseWorld=()=>({x:700,y:500});`)}
start('van');
for(const ch of run('Object.values(GAME_DATA.characters).map(c=>({id:c.id}))')){
 const repeat=run(`PointerHoldInputService.isRepeatablePrimary({character:GAME_DATA.characters[${JSON.stringify(ch.id)}]},GAME_DATA.characters[${JSON.stringify(ch.id)}].abilities.lmb)`);
 assert.equal(repeat,!['clea','raise','levina'].includes(ch.id),ch.id);
 assert.equal(run(`PointerHoldInputService.isRepeatablePrimary({character:GAME_DATA.characters[${JSON.stringify(ch.id)}]},GAME_DATA.characters[${JSON.stringify(ch.id)}].abilities.rmb)`),false,ch.id+' RMB');
}
console.log('PASS all66 characters: Clea, Raise and Levina primary forbid hold repeat; every RMB excluded');
start('siro');assert.equal(run(`PointerHoldInputService.press('lmb')`),true);
const began=run(`ChargedAttackService.state(Training.player,'charge:primary').startedAt`);
for(const now of [1100,1200,1500]){setClock(now);run(`PointerHoldInputService.update(${now})`);assert.equal(run(`ChargedAttackService.state(Training.player,'charge:primary').startedAt`),began)}
run(`PointerHoldInputService.release('lmb')`);assert.equal(run(`!!ChargedAttackService.state(Training.player,'charge:primary')`),false);
console.log('PASS charged primary keeps original charge while held, releases normally without restart');
start('tinya');run(`CircleFormationService.state(Training.player).circles=[{id:'a',x:0,y:0,r:30,order:1}];PointerHoldInputService.press('lmb')`);
const first=run('Training.player.stamina');
for(let now=1050;now<=3000;now+=50){setClock(now);run(`PointerHoldInputService.update(${now})`)}
assert.ok(run('Training.player.stamina')<first,'formation primary repeats through the common pointer hold loop');
run(`PointerHoldInputService.release('lmb')`);
console.log('PASS formation activation primary repeats while editing RMB remains separately handled');

start('raise');
run("Training.dummy.x=1000;PointerHoldInputService.press('lmb');PointerHoldInputService.release('lmb')");
assert.equal(run("ProgressStateService.state(Training.player,'raise-punch-charge').value"),1);
run("for(let i=0;i<15;i++)Training.use('lmb')");
assert.equal(run("ProgressStateService.state(Training.player,'raise-punch-charge').value"),12);
run("Training.dummy.x=580;Training.dummy.y=670;Training.use('lmb')");
assert.equal(run("ProgressStateService.state(Training.player,'raise-punch-charge').value"),12);
run("Training.dummy.y=500;PointerHoldInputService.press('lmb');PointerHoldInputService.release('lmb')");
assert.ok(run("Training.player.cooldowns.has('attack.raise.lmb')"));
assert.ok(run("!ProgressStateService.state(Training.player,'raise-punch-charge')"));
setClock(1600);
run("PointerHoldInputService.press('rmb');PointerHoldInputService.release('rmb')");
assert.ok(run("Training.player.cooldowns.has('attack.raise.rmb')"));
console.log('PASS Raise charges outside the punch hitbox, caps at 12, punches inside and jumps with RMB');

start('quri');
run(`globalThis.quriUses=0;globalThis.quriOriginalUse=Training.use;Training.use=function(...args){quriUses++;return quriOriginalUse.apply(this,args)};PointerHoldInputService.press('lmb')`);
assert.equal(run('quriUses'),1,'first formula click allowed');
for(const distance of [0,199,200]){
 run(`Training.mouseWorld=()=>({x:500+${distance},y:500})`);
 setClock(4000+distance);run(`PointerHoldInputService.update(${4000+distance})`);
 assert.equal(run('quriUses'),1,'inside and boundary block repeat');
}
run('Training.mouseWorld=()=>({x:701,y:500})');setClock(5000);run('PointerHoldInputService.update(5000)');assert.equal(run('quriUses'),2,'outside repeats');
run('Training.mouseWorld=()=>({x:600,y:500})');setClock(6000);run('PointerHoldInputService.update(6000)');assert.equal(run('quriUses'),2,'re-entering circle blocks');
run(`PointerHoldInputService.release('lmb');PointerHoldInputService.press('lmb')`);assert.equal(run('quriUses'),3,'fresh formula click allowed');
run('Training.use=quriOriginalUse');
console.log('PASS Quri inside/boundary hold blocked, outside repeats, reentry blocks, fresh click allowed');

start('kines');
run(`globalThis.kinesCasts=[];
  globalThis.kinesUse=Training.use;
  Training.use=function(slot,angle){kinesCasts.push([slot,CardinalDirectionService.resolve(angle)]);return true};`);
const kinesPress=()=>run("PointerHoldInputService.press('rmb',{clientX:820,clientY:630})");
for(const [x,y,direction] of [[790,630,'left'],[820,595,'up'],[850,630,'right'],[820,665,'down']]){
  kinesPress();
  assert.equal(run("document.getElementById('cardinal-drag-menu').style.left"),'820px');
  assert.equal(run("document.getElementById('cardinal-drag-menu').style.top"),'630px');
  run(`Training.mouse={x:${x},y:${y}};PointerHoldInputService.update()`);
  assert.equal(run("document.getElementById('cardinal-drag-menu').dataset.direction"),direction);
  run(`PointerHoldInputService.release('rmb',true,{clientX:${x},clientY:${y}})`);
  assert.equal(run('kinesCasts.at(-1)[1]'),direction);
  assert.equal(run("document.getElementById('cardinal-drag-menu').hidden"),true);
}
kinesPress();
run("PointerHoldInputService.release('rmb',true,{clientX:821,clientY:630})");
kinesPress();
run("PointerHoldInputService.release('rmb',false)");
assert.equal(run('kinesCasts.length'),4);
run('Training.use=kinesUse');
kinesPress();
assert.equal(run("PointerHoldInputService.release('rmb',true,{clientX:850,clientY:630})"),true);
assert.ok(run("Training.player.cooldowns.has('attack.kines.protection')"));
console.log('PASS Kines cardinal drag guide, release selection, short-click cancellation and real protection cast');
run(`globalThis.kinesGuidePaint=[];
  const guideCtx=new Proxy({
    fill(){kinesGuidePaint.push(this.fillStyle)},
    stroke(){kinesGuidePaint.push(this.strokeStyle)}
  },{get:(target,key)=>target[key]??(()=>{})});
  AreaCircleEffectPresentationService.drawDirectionalGuide(
    {width:192,height:192,getContext:()=>guideCtx},'#910101','right');`);
assert.equal(run('kinesGuidePaint.length'),8);
assert.equal(run("kinesGuidePaint.filter(color=>color==='rgba(145,1,1,0.95)').length"),1);
assert.equal(run("kinesGuidePaint.filter(color=>color==='rgba(145,1,1,0.25)').length"),3);

start('levina');
run("Training.player.stamina=1000;PointerHoldInputService.press('lmb')");
assert.equal(run("ProjectileStateService.get(Training.player,'levina-spear')===null"),true);
setClock(1500);
run("PointerHoldInputService.release('lmb')");
const spear=code=>run(`(()=>{const p=ProjectileStateService.get(Training.player,'levina-spear');return ${code}})()`);
assert.equal(run('Training.player.stamina'),800);
assert.equal(spear('p.baseSpeed'),38.64);
assert.equal(spear('p.attack.damageRatio'),1.5);
assert.equal(spear('p.targetPoint.x'),700);
setClock(2000);
run("Training.mouseWorld=()=>({x:900,y:500});PointerHoldInputService.press('lmb')");
setClock(2250);
run("PointerHoldInputService.release('lmb')");
assert.equal(run('Training.player.stamina'),650);
assert.equal(spear('p.behavior.waypoint.queue[0].x'),900);
run("WaypointProjectileService.arrive(ProjectileStateService.get(Training.player,'levina-spear'))");
assert.equal(spear('p.baseSpeed'),28.98);
run("ProjectileStateService.get(Training.player,'levina-spear').x=800;Training.dummy.x=800");
const dummyHealth=run('Training.dummy.health');
run("Training.use('rmb')");
assert.equal(run('Training.dummy.health'),dummyHealth-250);
assert.equal(spear('p.behavior.returning.phase'),'returning');
assert.equal(run('Training.player.stamina'),50);
console.log('PASS Levina charged waypoint costs and speed, spear-area damage and return');
start('levina');
run("PointerHoldInputService.press('lmb');PointerHoldInputService.release('lmb')");
run("ProjectileStateService.get(Training.player,'levina-spear').x=800;Training.player.counterReadyUntil=9999;Training.use('counter')");
setClock(1500);
assert.ok(run('CounterModuleService.finish(Training.player,0)'));
assert.equal(spear('p.behavior.returning.phase'),'returning');
assert.equal(run("MovementAbilityService.state(Training.player,'movement:levina-counter-teleport').distance"),300);

start('levina');
run("Training.player.stamina=1000;PointerHoldInputService.press('lmb')");
assert.equal(run('ChargedAttackService.hasGauge(Training.player)'),true);
assert.equal(run('Training.player.character.attacks.lmb.cd'),100);
for(const [progress,color] of [[0,'166,59,70'],[.5,'211,157,163'],[1,'255,255,255']]){
  assert.equal(run(`WaypointProjectileService.chargeColor('166,59,70',{charge:{},resolvedChargeProgress:${progress}})`),color);
}

assert.equal(run("['lmb','returnLmb'].some(key=>Training.player.character.attacks[key].modules.some(module=>module.type==='movement.knockback'))"),false);

start('levina');
run("PointerHoldInputService.press('lmb')");
setClock(1500);
run('ChargedAttackService.update(Training.player,performance.now())');
assert.equal(run('Training.player.attackPreview.parts[0].type'),'projectile-path');
assert.equal(run('Training.player.attackPreview.parts[0].range'),200);
assert.equal(run('Training.player.attackPreview.parts[0].anchorX'),500);
run("PointerHoldInputService.release('lmb')");
setClock(2000);
run("Training.mouseWorld=()=>({x:950,y:500});PointerHoldInputService.press('lmb')");
assert.equal(run('Training.player.attackPreview.parts[0].anchorX'),700);
assert.equal(run('Training.player.attackPreview.parts[0].range'),250);
run("PointerHoldInputService.release('lmb')");

start('elin');
run(`Training.player.teamId='blue';Training.dummy.teamId='red';
  Training.dummy.x=900;Training.dummy.y=500;
  globalThis.elinAlly=EntityService.create({id:'elin-test-ally',kind:'player',teamId:'blue',
    x:905,y:500,radius:20,maxHealth:900,maxStamina:1000,stamina:1000,speed:4,baseDamage:100});
  SummonDeployService.update(performance.now(),1);
  Training.mouseWorld=()=>({x:1100,y:600});Training.player.stamina=1500;`);
assert.equal(run("SummonDeployService.entity(Training.player,'spirit')"),null);
assert.ok(run("Training.use('rmb',null,{requireExecution:true})"));
run(`globalThis.elinGhost=SummonDeployService.entity(Training.player,'spirit');
  Training.mouseWorld=()=>({x:900,y:500});`);
assert.equal(run('Training.player.stamina'),750);
assert.equal(run("BuffService.resolveRaw(elinGhost,'wallPass',performance.now()+60000)"),1);
const ghostWeapon=()=>run("ModeGearPresentationService.sampleWeapons(elinGhost,1,performance.now()).images.map(image=>image.config.style).join(',')");
assert.equal(ghostWeapon(),'spirit-shield');
setClock(1500);
assert.equal(run('Training.player.maxHealth'),1200);
assert.equal(run('elinGhost.maxHealth'),1200);
assert.equal(run('elinGhost.summonSpec.passWalls'),true);
assert.ok(run("Training.use('rmb',null,{requireExecution:true})"));
const recipient=()=>run("EntityTargetReferenceService.resolve(SummonDeployService.state(Training.player,'spirit').recipientEntityId)?.id");
assert.equal(recipient(),'elin-test-ally');
assert.equal(ghostWeapon(),'spirit-shield');
run('SummonDeployService.update(performance.now(),1)');
assert.equal(run('SummonAIService.state(elinGhost).commandAnchorId'),'elin-test-ally');
assert.equal(run('SummonAIService.state(elinGhost).targetId'),run('Training.dummy.id'));
assert.equal(ghostWeapon(),'spirit-shield');
const guardCircle=()=>JSON.parse(run(`JSON.stringify((()=>{
  const arcs=[];
  const ctx=new Proxy({arc:(x,y,r)=>arcs.push([x,y,r])},{get:(obj,key)=>obj[key]??(()=>{})});
  SummonVisualPresentationService.range(ctx,elinGhost);
  return arcs.find(arc=>arc[2]===500)??null;
})())`));
assert.deepEqual(guardCircle(),[905,500,500]);
assert.equal(run('elinGhost.speed'),4.5);
assert.equal(run('elinGhost.summonSpec.ai.idleWander.moveSpeed'),3.0);
run('Training.dummy.x=1450;SummonDeployService.update(performance.now(),1)');
assert.equal(run('SummonAIService.state(elinGhost).targetId'),null);
run('Training.dummy.x=900');
setClock(2100);
run("elinAlly.x=400;Training.use('rmb');SummonDeployService.update(performance.now(),1)");
assert.equal(recipient(),run('Training.dummy.id'));
assert.equal(ghostWeapon(),'spirit-goggles');
assert.equal(guardCircle(),null);
assert.equal(run('SummonAIService.state(elinGhost).targetId'),run('Training.dummy.id'));
run('Training.player.alive=false;SummonDeployService.update(performance.now(),1)');
assert.equal(run('SummonAIService.state(elinGhost).commandAnchorId'),'elin-test-ally');
assert.equal(run('SummonAIService.state(elinGhost).targetId'),run('Training.dummy.id'));
assert.equal(ghostWeapon(),'spirit-shield');
assert.equal(run('elinGhost.speed'),4.5);
assert.equal(run('elinGhost.summonSpec.ai.idleWander.moveSpeed'),3.0);
run('Training.dummy.x=1450;SummonDeployService.update(performance.now(),1)');
assert.equal(run('SummonAIService.state(elinGhost).targetId'),null);
run('Training.dummy.x=900');
run('Training.player.alive=true;SummonDeployService.update(performance.now(),1)');
assert.equal(recipient(),undefined);
assert.equal(ghostWeapon(),'spirit-shield');
assert.equal(run('SummonAIService.state(elinGhost).commandAnchorId'),run('Training.player.id'));
assert.equal(run('Training.player.character.attacks.lmbExplosion.modules[0].wallPolicy'),'ignore');
assert.equal(run('Training.player.character.attacks.lmb.modules[0].targetPointResolve'),undefined);

start('lete');
run(`Training.player.teamId='blue';Training.dummy.teamId='red';Training.dummy.x=900;
  EntityService.create({id:'lete-test-ally',kind:'player',teamId:'blue',
    x:905,y:500,radius:20,maxHealth:900,maxStamina:1000,stamina:1000,speed:4,baseDamage:100});
  Training.mouseWorld=()=>({x:900,y:500});Training.player.stamina=1500;`);
assert.ok(run("Training.use('rmb',null,{requireExecution:true})"));
assert.equal(run("EntityTargetReferenceService.resolve(SummonDeployService.state(Training.player,'mailbox').recipientEntityId)?.id"),'lete-test-ally');
console.log('PASS Elin spirit commands and revival, Lete ally-first selection');
