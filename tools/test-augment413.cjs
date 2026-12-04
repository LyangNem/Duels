const h=require('./support/runtime-harness.cjs');const {run:R,setClock:T}=h;h.c.queueMicrotask=queueMicrotask;
function init(id='airi',au=[]){T(1000);R(`Training.selectedCharacterId=${JSON.stringify(id)};Training.start();Training.settings.infiniteStamina=false;var s=Training.player,t=Training.dummy;DebugMapService.walls=()=>[];DebugMapService.movementWalls=()=>[];for(const e of [s,t]){e.healthPolicy.invulnerable=false;if(e.debugControl)e.debugControl.staminaInfinite=false;e.invincibleUntil=0;}s.x=500;s.y=500;t.x=600;t.y=500;t.health=t.maxHealth=10000;Training.mouseWorld=()=>({x:t.x,y:t.y});Training.aimAngle=()=>0;var aug=(...a)=>{s.augments=a;AugmentService.rebuild(s)},st=()=>CombatStatsService.current(s),prep=(id='lmb')=>AugmentService.prepareAttack(s,s.character.attacks[id]),dam=(a,b,n)=>DamagePipeline.apply({source:a,target:b,attack:s.character.attacks.lmb,amountOverride:n}); aug(...${JSON.stringify(au)});`);}
const assert=require('node:assert/strict');
const check=(expr)=>assert.ok(R(expr),expr);
(async()=>{
init('airi',['poison']);
for(const now of [1000,1500,2000,2500,3000]){
 T(now);R(`CCService.update(t,${now});dam(s,t,100)`);
}
check("t.health===9470&&CCService.active(t,'poison').nextTick===4000");
init('airi',['revival','last_stand']);
check("s.health=100;dam(t,s,100);s.health===1&&s.augmentState.lifeUses.size===1&&s.augmentState.lifeUses.has('last_stand:survive')");
init('airi',['thorn_armor']);
R("s.health=100;DamagePipeline.apply({source:t,target:s,attack:s.character.attacks.lmb,execution:AttackExecutionService.create(t,s.character.attacks.lmb),amountOverride:100})");
await Promise.resolve();check('!s.alive&&t.health===9970');
init('raise',['equiv_trade']);check('var before=s.stamina;Training.use("lmb");before-s.stamina===30');
init('gereta',['gum_shield']);R('s.stamina=0;Training.use("rmb")');T(1500);
check('ChargedAttackService.update(s,1500);var charge=ChargedAttackService.states(s)[0];charge.frozenProgress==null&&charge.drained>100');
init('airi',['gum_shield']);check('s.stamina=300;StaminaService.spend(s,400);s.health===1175&&s.stamina===0');
init('sherina',['big_weapon']);
check('var a=AugmentService.prepareAttack(s,ChargedAttackService.dynamicSpec(s.character.attacks.lmb,0.5));TriggeredAttackService.execute(s,a,0);Math.abs(a.range-574.56)<1e-6&&Training.fx.find(f=>f.damage)?.range===a.range');
init('sherbet',['pierce_shot']);check("prep().modules.find(x=>x.damage?.module).damage.module.wallPolicy==='ignore'");
init('airi',['last_dance','desperate_heart']);check('dam(t,s,2000);EntityRespawnService.revive(s);st().speedMult===1&&st().dodgeSpeedMult===1');
init();T(11000);check("s.health=100;s.debugControl={healthFrozen:true};aug('healing');HealthRegenService.update(s,11000);s.health===100");
T(12000);check('HealthRegenService.update(s,12000);s.health===120');
init('airi',['stun_shot']);T(5100);
check(`var primary=s.character.attacks.lmb,child={id:'test.basic-linked',tags:['스킬'],damageRatio:1,modules:[{type:'delivery.area',shape:'circle',range:150,wallPolicy:'ignore'}]};TriggeredAttackService.execute(s,child,0,{originAttack:primary});CCService.has(t,'stun')`);
init('geopin');check(`s.x=900;s.y=500;t.character=GAME_DATA.characters.roon;
var field={type:'field.area',stateKey:'test-slush',shape:'circle',range:125,duration:4000,containEnteredTargets:true,targetRelations:['enemy']};
var zone=InstalledAreaFieldService.activatePoint(t,field,{x:500,y:500},{now:1000});
var carry=s.character.abilities.rmb.releaseTrigger.modules.find(x=>x.type==='movement.path-carrier');
PathCarrierService.start({source:s,now:1000,dragPath:[{x:500,y:500},{x:550,y:500},{x:700,y:500}]},carry);
InstalledAreaFieldService.enforceContainment(t,zone,1000);s.x===900&&!zone.containedTargetKeys?.has(s.id)`);
console.log('PASS augment413 / linked stun and containment');
})().catch(e=>{console.error(e);process.exitCode=1});
