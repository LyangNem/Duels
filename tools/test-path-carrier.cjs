/* Actual shared drag handlers -> route FX -> swept transport -> replicated FX. VM, not WebRTC. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');let now=1000,walls=[],pointer={x:400,y:100},sent=[];
const c=vm.createContext({console,Map,Set,WeakMap,Math,performance:{now:()=>now},EMPTY_RUNTIME_ITEMS:[],GAME_DATA:{frameMs:1000/60}});
function load(p,n){vm.runInContext(fs.readFileSync(path.join(root,p),'utf8')+`;globalThis.${n}=${n};`,c)}
for(const n of ['characterValue','characterCount','characterSum','characterProduct','freezeCharacterData','CHARACTER_RULES'])load('src/data/'+n+'.js',n);
c.CHARACTER_DATA={geopin:vm.runInContext('('+fs.readFileSync(path.join(root,'src/data/characters/geopin.js'),'utf8')+')',c)};load('src/data/CharacterDataService.js','CharacterDataService');const ch=c.CharacterDataService.compile('geopin');
c.EntityService={items:new Map(),create(spec){const e={...spec,health:spec.maxHealth,alive:true,actionState:new Map(),cooldowns:new Map(),statuses:new Map(),buffs:new Map()};this.items.set(e.id,e);return e}};c.EntitySimulationAuthorityService={isLocal:e=>e.local!==false};c.RelationService={relation:(a,b)=>a===b?'self':a.teamId===b.teamId?'ally':'enemy'};c.NetworkCollisionPositionService={point:e=>e};c.WorldBoundsService={width:()=>1000,height:()=>1000};c.DebugMapService={movementWalls:()=>walls,walls:()=>walls};c.DynamicWallService={all:()=>[]};c.InstalledAreaFieldService={containmentTravelDistance:(e,a,d)=>d,clear:()=>false};
c.Training={active:true,sessionMode:'training',fx:[],mouse:{x:400,y:100},mouseWorld:()=>pointer};c.OnlinePresentationSyncService={shouldSend:()=>true,send:(...args)=>sent.push(args)};c.AugmentService={attackCostMultiplier:()=>1,captureResourceConditionSnapshot:()=>null,syncConstantBuffs(){},syncVitals(){}};c.MovementAbilityService={clear:e=>{e.cleared=true}};
c.StaminaService={nominalBudget:e=>e.stamina,spend(e,n){if(e.stamina<n)return false;e.stamina-=n;return true}};c.TagMatchService={replaceDefeat:()=>false};c.EntityCharacterDeathResetService={reset(){}};c.AugmentEffectModuleService={runTrigger(){}};c.AugmentCooldownService={initializeEntity(){}};c.NaturalHealthRegenActivityService={mark(){}};c.NetworkCombatSnapshotService={serialize:()=>null,apply(){}};c.COMBAT_BUFF_DEFS={wallPass:{toggleOnly:true}};
for(const [p,n] of [['src/world/WorldGeometryService.js','WorldGeometryService'],['src/core/MovementService.js','MovementService'],['src/core/CollisionPolicyService.js','CollisionPolicyService'],['src/core/ColorService.js','ColorService'],['src/render/EffectSpawnService.js','EffectSpawnService'],['src/input/DragPathInputService.js','DragPathInputService'],['src/core/ModeStateService.js','ModeStateService'],['src/summons/SummonDeployService.js','SummonDeployService'],['src/core/ResourceValueService.js','ResourceValueService'],['src/core/BuffService.js','BuffService'],['src/combat/HealthService.js','HealthService'],['src/abilities/PathCarrierService.js','PathCarrierService'],['src/abilities/AbilityModuleService.js','AbilityModuleService']])load(p,n);
function actor(id,x=100,y=100,extra={}){const e={id,x,y,radius:20,kind:'player',alive:true,local:true,teamId:'A',color:ch.color,character:ch,actionState:new Map(),buffs:new Map(),maxHealth:1100,health:1100,stamina:1000,maxStamina:1000,...extra};c.EntityService.items.set(id,e);return e}
function reset(){c.EffectSpawnService.clearAll();c.EntityService.items.clear();now=1000;walls=[];sent=[];return actor('g')}
const carrierModule=ch.abilities.rmb.releaseTrigger.modules.find(m=>m.type==='movement.path-carrier');
function start(source,points){const context={source,dragPath:points,now,executed:true,dragReady:true};c.AbilityModuleService.handlers['movement.path-carrier'](context,()=>{},carrierModule);return c.Training.fx.at(-1)}
let count=0;function test(name,fn){fn();count++;console.log('PASS '+name)}
test('real drag press/release collects source path and dispatches new module only after successful attack',()=>{
 const e=reset(),ability=ch.abilities.rmb;pointer={x:600,y:300};const press={source:e,ability,now};c.AbilityModuleService.handlers['input.drag-path'](press,()=>{},ability.trigger.modules[0]);assert.equal(c.Training.fx.length,0);
 pointer={x:800,y:300};const release={source:e,ability,now:now+20};c.AbilityModuleService.handlers['input.drag-path'](release,()=>{},ability.releaseTrigger.modules[0]);assert.equal(release.dragReady,true);assert.equal(release.dragPath[0].x,600);assert.equal(release.dragPath.at(-1).x,800);
 c.AbilityModuleService.handlers['movement.path-carrier'](release,()=>{},carrierModule);assert.equal(c.Training.fx.length,0);release.executed=true;c.AbilityModuleService.handlers['movement.path-carrier'](release,()=>{},carrierModule);assert.equal(c.Training.fx.length,1);assert.equal(sent.length,1);
 c.AbilityModuleService.handlers['input.drag-path'](release,()=>{},ability.releaseTrigger.modules.at(-1));assert.equal(c.DragPathInputService.state(e,'drag:geopin:rmb'),null);
});
test('long frame crosses bend: both allies ride to endpoint; enemy/remote/summon excluded; end releases movement',()=>{
 const e=reset(),a=actor('a',200,100),b=actor('b',400,200),enemy=actor('enemy',200,100,{teamId:'B'}),remote=actor('remote',200,100,{local:false}),summon=actor('pet',200,100,{kind:'summon'}),off=actor('off',250,350);
 const effect=start(e,[{x:100,y:100},{x:400,y:100},{x:400,y:400}]);c.EffectSpawnService.update(now+300/carrierModule.speed*1000);assert.ok(Math.abs(a.x-400)<1e-6);assert.ok(Math.abs(a.y-100)<1e-6);assert.equal(c.PathCarrierService.carried(a),true);
 c.EffectSpawnService.update(now+600/carrierModule.speed*1000);for(const rider of [e,a,b]){assert.ok(Math.abs(rider.x-400)<1e-6);assert.ok(Math.abs(rider.y-400)<1e-6);assert.equal(c.PathCarrierService.carried(rider),false)}
 for(const unchanged of [enemy,remote,summon]){assert.ok(Math.abs(unchanged.x-200)<1e-6);assert.ok(Math.abs(unchanged.y-100)<1e-6)}assert.ok(Math.abs(off.y-350)<1e-6);
});
test('Butter and rider cross walls; map boundary still clips route',()=>{
 const e=reset();walls=[{x:250,y:50,w:25,h:200}];const ally=actor('behind',290,100);const effect=start(e,[{x:100,y:100},{x:700,y:100}]);assert.equal(effect.points.at(-1).x,700);c.EffectSpawnService.update(now+1000);assert.ok(Math.abs(e.x-700)<1e-6);assert.ok(Math.abs(ally.x-700)<1e-6);assert.equal(c.PathCarrierService.carried(e),false);
 reset();const g=actor('g',900,500);const edge=start(g,[{x:900,y:500},{x:1500,y:500}]);assert.equal(edge.points.at(-1).x,975);c.EffectSpawnService.update(now+1000);assert.ok(Math.abs(g.x-975)<1e-6);
});
test('replica restores timing and route but transports only its local allied player; serialization excludes live rider objects',()=>{
 const e=reset();e.local=false;const ally=actor('local-ally',200,100);const spec={type:'pathCarrier',sourceEntityId:e.id,points:[{x:100,y:100},{x:400,y:100}],x:100,y:100,total:300,speed:1200,pickupRange:45,targetRelations:['self','ally'],color:ch.color,start:1000,dur:410};
 const replica=c.EffectSpawnService.spawn(c.EffectSpawnService.restorePresentationSnapshot(c.EffectSpawnService.presentationSnapshot(spec,1000),1000),{source:e});c.EffectSpawnService.update(1100);assert.ok(Math.abs(ally.x-220)<1e-6);assert.ok(Math.abs(e.x-100)<1e-6);assert.equal(c.PathCarrierService.carried(ally),true);const snapshot=c.EffectSpawnService.presentationSnapshot(replica,1100);assert.equal(snapshot.carrierState,undefined);assert.doesNotThrow(()=>JSON.stringify(snapshot));c.EffectSpawnService.clearAll();assert.equal(c.PathCarrierService.carried(ally),false);
 const context={source:e,network:true,dragPath:spec.points,executed:true,dragReady:true,now};assert.equal(c.PathCarrierService.start(context,carrierModule),false);assert.equal(c.Training.fx.length,0);
});
test('source/rider death and keyed removal release carry; rendering works with actual color utility',()=>{
 const e=reset(),ally=actor('a',200,100);const effect=start(e,[{x:100,y:100},{x:400,y:100}]);c.EffectSpawnService.update(1100);assert.equal(c.PathCarrierService.carried(ally),true);ally.alive=false;c.EffectSpawnService.update(1120);assert.equal(ally.actionState.has(c.PathCarrierService.riderKey),false);e.alive=false;c.EffectSpawnService.update(1130);assert.equal(c.PathCarrierService.carried(e),false);assert.equal(effect.dur,0);
 const g=reset();const fx=start(g,[{x:100,y:100},{x:400,y:100}]);c.EffectSpawnService.update(1100);c.EffectSpawnService.removeKey(fx.effectKey);assert.equal(c.PathCarrierService.carried(g),false);
 const ctx=new Proxy({}, {get:(o,k)=>k in o?o[k]:()=>{},set:(o,k,v)=>(o[k]=v,true)});c.PathCarrierService.draw(ctx,fx,1100);
});
test('declared route distance limit removed: paths longer than1000 are accepted',()=>{
 const e=reset();const effect=start(e,[{x:100,y:100},{x:700,y:100},{x:700,y:700}]);assert.equal(effect.total,1200);assert.equal(effect.points.at(-1).x,700);assert.equal(effect.points.at(-1).y,700);assert.equal(carrierModule.maxDistance,undefined);
});
test('actual Butter summon spawns away, takes400 damage, releases riders and immediately resummons at full health',()=>{
 const e=reset(),ally=actor('ally',600,300);const effect=start(e,[{x:500,y:300},{x:900,y:300}]);let robot=c.SummonDeployService.entity(e,'butter');assert.equal(robot.kind,'summon');assert.equal(robot.maxHealth,400);assert.ok(Math.abs(robot.x-500)<1e-6);assert.ok(Math.abs(e.x-100)<1e-6);
 c.EffectSpawnService.update(1000+120/carrierModule.speed*1000);assert.ok(Math.abs(robot.x-620)<1e-6);assert.ok(Math.abs(ally.x-620)<1e-6);assert.ok(Math.abs(e.x-100)<1e-6);assert.equal(c.PathCarrierService.carried(ally),true);
 const result=c.HealthService.damage(robot,400,1100);assert.equal(result.healthDamage,400);assert.equal(result.defeated,true);c.SummonDeployService.updateAura(e,'butter',c.SummonDeployService.state(e,'butter'),ch.summons.butter,1100,1);c.EffectSpawnService.update(1110);assert.equal(c.PathCarrierService.carried(ally),false);assert.equal(c.SummonDeployService.entity(e,'butter'),null);assert.equal(effect.dur,0);assert.equal(c.SummonDeployService.state(e,'butter').destroyedUntil,1100);
 now=1110;start(e,[{x:500,y:500},{x:800,y:500}]);robot=c.SummonDeployService.entity(e,'butter');assert.equal(robot.health,400);assert.equal(c.SummonDeployService.state(e,'butter').destroyedUntil,0);
});
test('remote common summon and late snapshot cannot resurrect destroyed or replaced Butter',()=>{
 const e=reset();const effect=start(e,[{x:500,y:300},{x:900,y:300}]);const first=c.EffectSpawnService.presentationSnapshot(effect,1000);c.EffectSpawnService.clearAll();e.actionState.clear();e.local=false;
 const ally=actor('local-ally',600,300);const replay=c.EffectSpawnService.spawn(c.EffectSpawnService.restorePresentationSnapshot(first,1000),{source:e});c.EffectSpawnService.update(1000+120/carrierModule.speed*1000);assert.equal(c.SummonDeployService.entity(e,'butter').health,400);assert.ok(Math.abs(ally.x-620)<1e-6);assert.ok(Math.abs(e.x-100)<1e-6);
 const dead={...first.summonSnapshot,active:false,health:0,pathCarrierEnded:true};c.SummonDeployService.applyRemote(e,[dead],1110);c.EffectSpawnService.update(1110);assert.equal(c.PathCarrierService.carried(ally),false);c.SummonDeployService.applyRemote(e,[first.summonSnapshot],1111);assert.equal(c.SummonDeployService.entity(e,'butter'),null);
 const next={...first.summonSnapshot,pathCarrierSequence:2};c.SummonDeployService.applyRemote(e,[next],1120);assert.equal(c.SummonDeployService.entity(e,'butter').health,400);c.SummonDeployService.applyRemote(e,[dead],1121);assert.equal(c.SummonDeployService.entity(e,'butter').health,400);
});
test('wall passage buff is shared and removed on wall-internal drop; normal summon renderer is used',()=>{
 const e=reset(),ally=actor('rider',220,100);walls=[{x:250,y:50,w:100,h:200}];const effect=start(e,[{x:100,y:100},{x:700,y:100}]);c.EffectSpawnService.update(1000+180/carrierModule.speed*1000);const robot=c.SummonDeployService.entity(e,'butter');assert.ok(Math.abs(robot.x-280)<1e-6);assert.ok(Math.abs(ally.x-280)<1e-6);assert.equal(c.BuffService.resolveRaw(ally,'wallPass'),1);assert.equal(c.BuffService.resolveRaw(robot,'wallPass'),1);
 c.EffectSpawnService.removeKey(effect.effectKey);assert.equal(c.BuffService.resolveRaw(ally,'wallPass'),0);assert.equal(c.MovementService.collides(ally.x,ally.y,ally.radius),false);
 assert.equal(ch.summons.butter.presentation,undefined);load('src/summons/SummonVisualPresentationService.js','SummonVisualPresentationService');let circles=0;const ctx=new Proxy({}, {get:(o,k)=>k==='arc'?()=>circles++:k==='roundRect'?()=>assert.fail('special robot shape'):k in o?o[k]:()=>{},set:(o,k,v)=>(o[k]=v,true)});c.SummonVisualPresentationService.body(ctx,robot,1150);assert.ok(circles>0);
});
test('actual projectile hit redirects only non-piercing single shots to live carrier; remote rider snapshot identifies same carrier',()=>{
 const e=reset(),rider=actor('rider',600,300),attacker=actor('attacker',100,300,{teamId:'B'});start(e,[{x:500,y:300},{x:900,y:300}]);c.EffectSpawnService.update(1000+120/carrierModule.speed*1000);const robot=c.SummonDeployService.entity(e,'butter');const snapshot=c.PathCarrierService.serialize(rider);assert.equal(snapshot.ownerId,e.id);assert.equal(snapshot.stateKey,'butter');const remote=actor('remote-rider',620,300,{local:false});c.PathCarrierService.applyRemote(remote,JSON.parse(JSON.stringify(snapshot)));assert.equal(c.PathCarrierService.carrierFor(remote),robot);
 c.JustDodgeService={confirmProjectile:()=>false};c.AttackModuleService={onHit(){}};let hits=[];c.AttackHitTriggerService={damage:ctx=>{hits.push(ctx.target);const result=c.HealthService.damage(ctx.target,150,1100);return {...result,hit:result.applied,authoritative:true}}};load('src/projectiles/ProjectileService.js','ProjectileService');
 const service={...c.ProjectileService,confirmAuthoritativeHit(){}};const shot=(modules=[],extra={})=>({source:attacker,attack:{modules},behavior:{collisionPolicy:{passEnemies:false}},x:620,y:300,prevX:590,prevY:300,angle:0,radius:5,hitIds:new Set(),volley:{execution:null},...extra});
 assert.equal(service.hitTarget(shot(),rider),true);assert.equal(hits.at(-1),robot);assert.equal(robot.health,250);assert.equal(rider.health,1100);
 assert.equal(service.hitTarget(shot(),remote),true);assert.equal(hits.at(-1),robot);assert.equal(robot.health,100);assert.equal(remote.health,1100);
 assert.equal(service.hitTarget(shot([],{behavior:{collisionPolicy:{passEnemies:true}}}),rider),true);assert.equal(hits.at(-1),rider);assert.equal(rider.health,950);
 assert.equal(service.hitTarget(shot([{type:'delivery.range-projectile'}]),rider),true);assert.equal(hits.at(-1),rider);assert.equal(rider.health,800);
 robot.health=400;c.RelationService.canTarget=(source,target)=>target===robot;c.ProjectileTargetFilterService={allows:()=>true};c.ProjectileCollisionShapeService={hitsTarget:(p,target)=>target===rider,contactRatio:()=>.5};c.TargetPointProjectileService={arrival:()=>null};c.JustDodgeService.canConfirm=()=>false;c.ActionStateCombatPolicyService={isEvasionUntargetable:target=>target===rider};
 c.ProjectileImpactService={resolve(){}};const incoming=shot();incoming.travel=100;const pipeline={...service,items:[incoming],contactOrder:()=>[rider],finish(){}};assert.equal(pipeline.processTargets(incoming,0,1100),true);assert.equal(pipeline.items.length,0);assert.equal(hits.at(-1),robot);assert.equal(robot.health,250);assert.equal(rider.health,800);
 robot.alive=false;assert.equal(c.PathCarrierService.projectileTarget(shot(),rider),rider);robot.alive=true;c.PathCarrierService.applyRemote(remote,null);assert.equal(c.PathCarrierService.projectileTarget(shot(),remote),remote);
});
test('drag records the whole route, caps the usable part to recovered stamina, and quotes a release cost',()=>{
 const e=reset();c.Training.player=e;e.stamina=0;pointer={x:100,y:100};const ability=ch.abilities.rmb;
 c.DragPathInputService.start({source:e,ability,now},ability.trigger.modules[0]);
 pointer={x:400,y:100};now=1010;c.DragPathInputService.sample(now);
 assert.equal(e.stamina,0);
 const state=c.DragPathInputService.state(e,'drag:geopin:rmb');
 assert.equal(state.totalDistance,300);
 assert.equal(c.DragPathInputService.releaseData(e,ability).dragDistance,0);
 e.stamina=70;
 const partial=c.DragPathInputService.releaseData(e,ability);
 assert.equal(partial.dragDistance,100);assert.equal(partial.dragPath.at(-1).x,200);
 e.stamina=280;
 const release={source:e,ability,now};
 assert.equal(c.DragPathInputService.release(release,ability.releaseTrigger.modules[0]),true);
 assert.equal(release.dragDistance,300);assert.equal(release.releaseStaminaCost,210);assert.equal(e.stamina,280);
 c.Training.player=null;
});
test('last unsampled release segment uses the affordable portion of the route',()=>{
 const e=reset();c.Training.player=e;e.stamina=70;pointer={x:100,y:100};const ability=ch.abilities.rmb;
 c.DragPathInputService.start({source:e,ability,now},ability.trigger.modules[0]);
 pointer={x:300,y:100};const release={source:e,ability,now:1010};
 assert.equal(c.DragPathInputService.release(release,ability.releaseTrigger.modules[0]),true);
 assert.equal(e.stamina,70);assert.equal(release.releaseStaminaCost,70);assert.equal(release.dragDistance,100);
 assert.equal(release.dragPath.at(-1).x,200);assert.equal(release.dragReady,true);
 release.executed=true;c.AbilityModuleService.handlers['movement.path-carrier'](release,()=>{},carrierModule);
 assert.equal(c.SummonDeployService.entity(e,'butter').health,400);
 assert.equal(c.Training.fx.at(-1).total,100);assert.equal(c.Training.fx.at(-1).speed,carrierModule.speed);
 c.Training.player=null;
});
console.log('PASS '+count+' path carrier groups');
