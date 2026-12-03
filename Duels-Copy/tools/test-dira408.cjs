/* Actual runtime input/cooking/projectile/support/network replay regression. */
const assert=require('node:assert/strict');const {run,setClock}=require('./support/runtime-harness.cjs');
const eq=(s,v)=>assert.equal(run(s),v,s);
setClock(1000);run(`Training.selectedCharacterId='dira';Training.start();Training.settings.infiniteStamina=false;Training.settings.invulnerable=false;Training.player.x=500;Training.player.y=500;Training.dummy.x=900;Training.dummy.y=500;Training.dummy.invulnerable=false;DebugMapService.walls=()=>[];DebugMapService.movementWalls=()=>[];Training.mouseWorld=()=>({x:900,y:900});Training.aimAngle=()=>0;var d=Training.player,cs=CookingService.state(d,true),ch=d.character;`);
eq('ch.attacks.fryingPan.modules[0].radius',40);eq('ch.attacks.fryingPan.modules[0].hitRadius',40);eq('ch.attacks.fryingPan.modules[2].style.radius',45);eq('ch.attacks.ingredient.modules[0].radius',30);eq('ch.attacks.ingredient.modules[1].walls',true);eq('ch.cooking.ingredientCapacity',10);eq('ch.cooking.mealCapacity',5);eq('ch.cooking.mealStaminaRatioPerIngredient',.4);eq('!!ch.attacks.stove',false);eq('Object.keys(ch.summons||{}).length',0);eq('ch.tooltipSkills.some(s=>/스토브/.test(s.text+s.name))',false);
// An actual frying-pan hit grants two ingredients once, and ingredients pass walls.
run(`var ex=AttackExecutionService.create(d,ch.attacks.fryingPan,0);AttackModuleService.onHit(d,Training.dummy,ch.attacks.fryingPan,{execution:ex},0,{});AttackModuleService.onHit(d,Training.dummy,ch.attacks.fryingPan,{execution:ex},0,{});`);eq('cs.ingredients',1);
run(`CookingService.acquire(d,30);`);eq('cs.ingredients',10);eq('ch.worldGaugeModules[1].segments.length',10);
// Zero-stamina cook reserves at most ten, applies actual self stun even with CC immunity,
// produces no premature food, and does not deploy a summon.
run(`StaminaService.set(d,0);BuffService.set(d,{type:'ccImmune',sourceId:'test408',duration:3000});var beforeStamina=d.stamina;`);
eq("Training.use('rmb')",true);eq('d.stamina',0);eq('cs.ingredients',5);eq('cs.mealCount',0);eq('cs.cookingCount',5);eq("!!CCService.active(d,'stun',1000)",true);
eq("EntityService.items.size",2);
setClock(1499);run('SimulationScheduleService.update(1499)');eq('cs.mealCount',0);
setClock(1500);run('SimulationScheduleService.update(1500);CCService.update(d,1500)');eq('cs.mealCount',5);eq('cs.cookingCount',0);
setClock(1600);run("Training.use('rmb')");eq('cs.ingredients',5);eq('cs.mealCount',5);eq("!!CCService.active(d,'stun',1600)",false);
// Smaller recipes merge; only the space left to the old cap is consumed.
run('cs.mealCount=1.5;cs.ingredients=2;CookingService.syncReady(d)');eq("Training.use('rmb')",true);eq('cs.ingredients',0);eq('cs.mealCount',1.5);
setClock(2100);run('SimulationScheduleService.update(2100);CCService.update(d,2100)');eq('cs.mealCount',3.5);
run('CookingService.acquire(d,20)');setClock(2200);eq("Training.use('rmb')",true);eq('cs.ingredients',8.5);
setClock(2700);run('SimulationScheduleService.update(2700);CCService.update(d,2700)');eq('cs.mealCount',5);
// LMB stays a frying pan with food ready; RMB over self uses the saved recipe.
run('Training.mouseWorld=()=>({x:1200,y:900});StaminaService.set(d,2000);ProjectileService.clear();');
eq("Training.use('lmb')",true);eq('ProjectileService.items.some(p=>p.attack.id===ch.attacks.fryingPan.id)',true);eq('cs.mealCount',5);
setClock(3100);run(`ProjectileService.clear();Training.mouseWorld=()=>({x:d.x,y:d.y});d.health=200;StaminaService.set(d,500);Training.dummy.x=600;Training.dummy.y=500;var enemy=Training.dummy;var hpBefore=enemy.health;`);
eq("Training.use('rmb')",true);eq('cs.mealCount',0);eq('d.health',200);
eq('ProjectileService.items.length',1);eq("ProjectileService.items[0].scriptedMotion.mode",'anchored-arc');
setClock(3360);run('ScriptedProjectileMotionService.update(ProjectileService.items[0],1,3360)');eq('d.health',200);
setClock(3620);run('ScriptedProjectileMotionService.update(ProjectileService.items[0],1,3620)');eq('d.health',run('d.maxHealth'));eq('d.stamina',run('d.maxStamina'));eq('enemy.health',run('hpBefore'));
assert.ok(run('enemy.forcedMotion'),'eating should push nearby enemy');
// A real allied hit through a wall heals the ally, restores stamina and pushes from
// the eater, not from Dira. The ally intentionally uses a different character.
setClock(4000);run(`ProjectileService.clear();enemy.forcedMotion=null;enemy.x=880;enemy.y=500;var ally=EntityService.create({id:'ally408',kind:'player',teamId:d.teamId,x:800,y:500,maxHealth:1000,maxStamina:2000,stamina:0,radius:20});ally.character=GAME_DATA.characters.shubi;ally.health=100;cs.mealCount=1.5;CookingService.syncReady(d);Training.mouseWorld=()=>({x:800,y:500});DebugMapService.walls=()=>[{x:640,y:400,w:20,h:200}];`);
eq("Training.use('rmb')",true);eq('cs.mealCount',0);
for(let i=1;i<=30;i++){setClock(4000+i*17);run(`ProjectileService.update(1,${4000+i*17})`)}
eq('ally.health',400);assert.ok(Math.abs(run('ally.stamina')-1200)<1e-6);eq('enemy.forcedMotion.distance',240);eq('enemy.forcedMotion.directionX',1);
// Empty inventory consumes no resources and does not stun; snapshots retain separate caps.
setClock(5000);run(`cs.ingredients=0;cs.mealCount=0;CookingService.syncReady(d);Training.mouseWorld=()=>({x:1300,y:900});var savedStamina=d.stamina;Training.use('rmb');`);eq('d.stamina',run('savedStamina'));eq("!!CCService.active(d,'stun',5000)",false);
run(`CookingService.applyRemote(d,{ingredients:99,mealCount:99,thrownMealCount:99,cookingCount:99});`);eq('cs.ingredients',10);eq('cs.mealCount',5);eq('cs.thrownMealCount',5);
console.log('PASS408 actual cooking/input/self arc/allied wallpass hit/recipient-centered push, inventory/caps/merge/costs');
// Two independent online runtimes exchange actual ability and triggered-attack packets.
const harnessPath=require('node:path').join(__dirname,'support/runtime-harness.cjs');
function peer(pid){delete require.cache[require.resolve(harnessPath)];const h=require(harnessPath);h.run(`Training.selectedCharacterId='dira';Training.start();Training.settings.infiniteStamina=false;Training.sessionMode='online';OnlineDuelService.active=true;OnlineDuelService.localPid='${pid}';OnlineDuelService.roundToken=1;OnlineDuelService.remotePids=['${pid==='P1'?'P2':'P1'}'];RoomService.localPid='${pid}';EntityService.clear();Training.remotePlayers=new Map();globalThis.sent=[];RoomService.sendGameplay=p=>{sent.push(p);return true};for(const [id,x,team,char,authority] of [['P1',500,'A','dira','P1'],['P2',800,'A','shubi','P2'],['victim',880,'B','dira','P1']]){const ch=GAME_DATA.characters[char],e=EntityService.create({id:'net:'+id,kind:'player',teamId:team,simulationAuthorityPid:authority,x,y:500,radius:20,maxHealth:1000,stamina:2000,maxStamina:2000,baseDamage:ch.baseDamage,speed:4});e.character=ch;if(id==='${pid}')Training.player=e;else if(id!=='victim')Training.remotePlayers.set(id,e)}var source=EntityService.items.get('net:P1'),ally=EntityService.items.get('net:P2'),victim=EntityService.items.get('net:victim');ally.health=100;ally.stamina=0;DebugMapService.walls=()=>[];DebugMapService.movementWalls=()=>[];Training.mouseWorld=()=>({x:800,y:500});Training.aimAngle=()=>0;`);return h}
const peers=[peer('P1'),peer('P2')];
function flush(){for(let pass=0;pass<12;pass++){let changed=false;for(let i=0;i<2;i++){for(const packet of JSON.parse(peers[i].run('JSON.stringify(sent.splice(0))'))){changed=true;peers[1-i].c.packet=packet;peers[1-i].run(`OnlineDuelService.receive('P${i+1}',packet)`);}}if(!changed)return;}throw Error('packet loop')}
peers[0].run('CookingService.state(source,true).mealCount=1.5;CookingService.syncReady(source);Training.use("rmb")');flush();
assert.equal(peers[1].run('ProjectileService.items.filter(p=>p.attack.id==="attack.dira.meal").length'),1,'stale remote inventory must still replay the meal');
for(let i=1;i<=30;i++){for(const h of peers){h.setClock(1000+i*17);h.run(`ProjectileService.update(1,${1000+i*17})`)}flush();}
assert.equal(peers[1].run('ally.health'),400,'ally owner heals only once');assert.ok(Math.abs(peers[1].run('ally.stamina')-1200)<1e-6);assert.equal(peers[0].run('victim.forcedMotion.distance'),240,'other client receives recipient-origin push');
// Cooking itself is authoritatively owned, while both clients display the self stun.
for(const h of peers){h.setClock(2000);h.run('Training.mouseWorld=()=>({x:1300,y:900})')}
peers[0].run('CookingService.acquire(source,20);Training.use("rmb")');flush();
assert.equal(peers[0].run('CookingService.state(source).ingredients'),5);assert.ok(peers[1].run('!!CCService.active(source,"stun",2000)'));
for(const h of peers){h.setClock(2500);h.run('SimulationScheduleService.update(2500)')}flush();assert.equal(peers[0].run('CookingService.state(source).mealCount'),5);
console.log('PASS408 two online runtimes: stale-inventory meal replay, recipient-owned healing, remote victim push, zero-cost cooking/self-stun');
