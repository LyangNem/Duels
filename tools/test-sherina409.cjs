const assert=require('node:assert/strict');const {run,setClock}=require('./support/runtime-harness.cjs');
setClock(1000);run(`Training.selectedCharacterId='sherina';Training.start();Training.settings.infiniteStamina=false;Training.player.x=500;Training.player.y=500;Training.dummy.x=800;Training.dummy.y=500;Training.dummy.healthPolicy.invulnerable=false;DebugMapService.walls=()=>[];DebugMapService.movementWalls=()=>[];var s=Training.player,t=Training.dummy,ch=s.character;`);
assert.equal(run('!!AttackModuleService.projectile(ch.attacks.lmb)'),false);assert.equal(run('!!AttackModuleService.projectile(ch.attacks.counter)'),false);
for(const [progress,range] of [[0,159.6],[.5,478.8],[1,798]]){
 run('Training.fx.length=0;InstalledAreaFieldService.clearAll?.(s);');
 run(`var a=ChargedAttackService.dynamicSpec(ch.attacks.lmb,${progress});TriggeredAttackService.execute(s,a,0);`);
 assert.ok(Math.abs(run('Training.fx.find(f=>f.damage).range')-range)<1e-6);assert.ok(Math.abs(run('InstalledAreaFieldService.states(s,"sherina-lmb-echo").at(-1).module.range')-range)<1e-6);
 const p=run('AttackPreviewService.fromAttack(s,a,0,2000)');assert.ok(Math.abs(p.parts[0].range-range)<1e-6);
}
// Wall-passing direct attack uses actual progressive hit timing; no projectile exists.
run(`s.actionState.clear();s._recentProjectilePathFields=new Map();Training.fx.length=0;t.health=10000;DebugMapService.walls=()=>[{x:640,y:400,w:20,h:200}];TriggeredAttackService.execute(s,ch.attacks.lmb,0);`);
setClock(1150);run('EffectSpawnService.update(1150)');assert.equal(run('t.health'),10000);
setClock(1180);run('EffectSpawnService.update(1180)');assert.equal(run('t.health'),9750);assert.equal(run('ProjectileService.items.length'),0);
// Lian's guard clips the echo and the path reused by RMB.
setClock(2000);run(`Training.fx.length=0;s.actionState.clear();s._recentProjectilePathFields=new Map();DebugMapService.walls=()=>[];t.character=GAME_DATA.characters.lian;t.health=10000;var guard=t.character.attacks.lmb.modules.find(m=>m.type==='attack.guard');AttackGuardService.active.clear();AttackGuardService.activate(t,guard,Math.PI,2060);TriggeredAttackService.execute(s,ch.attacks.lmb,0);`);
setClock(2180);run('EffectSpawnService.update(2180)');assert.equal(run('t.health'),10000,'guard must block the initial strike');assert.equal(run('InstalledAreaFieldService.states(s,"sherina-lmb-echo").length'),1);assert.equal(run('s._recentProjectilePathFields.get("sherina-lmb-echo").length'),1);
run(`AttackGuardService.active.clear();InstalledAreaFieldService.update(2180)`);setClock(2680);run('InstalledAreaFieldService.update(2680)');assert.equal(run('t.health'),10000,'echo must not damage behind the guard');
const clippedRange=run('InstalledAreaFieldService.states(s,"sherina-lmb-echo")[0].module.range');
assert.ok(clippedRange>0&&clippedRange<280);
assert.equal(run('s._recentProjectilePathFields.get("sherina-lmb-echo")[0].module.range'),clippedRange);
assert.equal(run('EffectSpawnService.keyed.get(InstalledAreaFieldService.states(s,"sherina-lmb-echo")[0].areaEffectKey).range'),clippedRange);
run('StaminaService.set(s,2000);Training.use("rmb")');assert.equal(run('InstalledAreaFieldService.states(s,"sherina-rmb-echo").length'),1);assert.equal(run('InstalledAreaFieldService.states(s,"sherina-rmb-echo")[0].module.halfWidth'),45);
assert.equal(run('InstalledAreaFieldService.states(s,"sherina-rmb-echo")[0].module.range'),clippedRange);
// All three counter lines share exact preview angle/geometry and independent echoes.
setClock(3000);run('Training.fx.length=0;s.actionState.clear();TriggeredAttackService.execute(s,ch.attacks.counter,0);var preview=AttackPreviewService.fromAttack(s,ch.attacks.counter,0,4000);');
assert.equal(run('Training.fx.filter(f=>f.damage).length'),3);assert.equal(run('InstalledAreaFieldService.states(s,"sherina-counter-echo").length'),3);assert.equal(run('preview.parts.length'),3);
assert.ok(run("Training.fx.filter(f=>f.damage).every(f=>Math.abs(f.dur-475)<1e-6)"));
for(let i=0;i<3;i++)assert.equal(run(`preview.parts[${i}].angle`),run(`Training.fx.filter(f=>f.damage)[${i}].angle`));
assert.equal(run('ch.attacks.lmb.damageRatio'),1.25);assert.equal(run('ch.attacks.counter.damageRatio'),1.25);assert.equal(run('ch.attacks.counterEchoTick.damageRatio'),.75);
assert.notEqual(run("JSON.stringify(WEAPON_IMAGE_DEFS['service-pistol'])"),run('JSON.stringify(WEAPON_IMAGE_DEFS.pistol)'));assert.ok(run("WEAPON_IMAGE_DEFS['service-pistol'].paths.some(p=>p.fillColor)"));
console.log('PASS409 real progressive strike/charge/preview/wallpass/guard + retained damaging echo/doubling/three-way counter; distinct layered pistol');
// Independent online clients: charge release creates the same traveling hit and echo.
const hp=require('node:path').join(__dirname,'support/runtime-harness.cjs');
function peer(pid){delete require.cache[require.resolve(hp)];const h=require(hp);h.run(`Training.selectedCharacterId='sherina';Training.start();Training.settings.infiniteStamina=false;Training.sessionMode='online';OnlineDuelService.active=true;OnlineDuelService.localPid='${pid}';OnlineDuelService.roundToken=1;OnlineDuelService.remotePids=['${pid==='P1'?'P2':'P1'}'];RoomService.localPid='${pid}';EntityService.clear();Training.remotePlayers=new Map();globalThis.sent=[];RoomService.sendGameplay=p=>{sent.push(p);return true};for(const [id,x] of [['P1',500],['P2',800]]){const e=EntityService.create({id:'net:'+id,kind:'player',teamId:id,simulationAuthorityPid:id,x,y:500,radius:20,maxHealth:10000,stamina:2000,maxStamina:2000,baseDamage:200,speed:4});e.character=GAME_DATA.characters.sherina;if(id==='${pid}')Training.player=e;else Training.remotePlayers.set(id,e)}var source=EntityService.items.get('net:P1'),target=EntityService.items.get('net:P2');DebugMapService.walls=()=>[];DebugMapService.movementWalls=()=>[];Training.mouseWorld=()=>({x:1000,y:500});Training.aimAngle=()=>0;`);return h}
const peers=[peer('P1'),peer('P2')];
function flush(){for(let pass=0;pass<12;pass++){let changed=false;for(let i=0;i<2;i++){for(const packet of JSON.parse(peers[i].run('JSON.stringify(sent.splice(0))'))){changed=true;peers[1-i].c.packet=packet;peers[1-i].run(`OnlineDuelService.receive('P${i+1}',packet)`);}}if(!changed)return;}throw Error('loop')}
peers[0].run('Training.use("lmb")');flush();for(const h of peers)h.setClock(1700);peers[0].run('Training.releaseInput("lmb")');flush();
for(const h of peers){assert.equal(h.run('ProjectileService.items.length'),0);assert.equal(h.run('InstalledAreaFieldService.states(source,"sherina-lmb-echo").length'),1);h.setClock(1880);h.run('EffectSpawnService.update(1880)')}flush();assert.equal(peers[1].run('target.health'),9750);
console.log('PASS409 independent online runtimes: real full-charge input/release, no projectile, replicated echo, victim-owned progressive 250 damage');

// The front reaches the guard at x=680 before it reaches the defender at x=800.
for(const [i,id] of ['cyien','shello'].entries()){
 const now=5000+i*2000;setClock(now);
 run(`Training.selectedCharacterId='sherina';Training.start();
 s=Training.player;t=Training.dummy;s.x=500;t.x=800;s.y=t.y=500;
 t.healthPolicy.invulnerable=false;t.character=GAME_DATA.characters.${id};
 DebugMapService.walls=()=>[];AttackGuardService.active.clear();
 var frontGuard=t.character.attacks.rmb.modules.find(m=>m.type==='attack.guard');
 AttackGuardService.activate(t,{...frontGuard,duration:100},Math.PI,${now+60});
 TriggeredAttackService.execute(s,s.character.attacks.lmb,0);`);
 setClock(now+145);run(`EffectSpawnService.update(${now+145});InstalledAreaFieldService.update(${now+145});`);
 assert.equal(run("Training.fx.filter(f=>f.type==='parry').length"),1,id);
 assert.equal(run('t.health'),10000);
 setClock(now+180);run(`EffectSpawnService.update(${now+180});InstalledAreaFieldService.update(${now+180})`);
 assert.equal(run('t.health'),10000,'blocked strike must stay blocked after guard expires');
 setClock(now+700);run(`InstalledAreaFieldService.update(${now+700})`);
 assert.equal(run('t.health'),10000,'echo must end before the defender');
 assert.ok(run('InstalledAreaFieldService.states(s,"sherina-lmb-echo")[0].module.range')<280);
}
console.log('PASS advancing front parry for Cyien and Shello, including expiry and retained echo');

// The defender reports the contact distance to the source client, including to
// an already widened copy of the same path.
for(const h of peers){
 h.setClock(9000);
 h.run('Training.fx.length=0;source.actionState.clear();source._recentProjectilePathFields=new Map();AttackGuardService.active.clear();');
}
peers[0].run('TriggeredAttackService.execute(source,source.character.attacks.lmb,0);');
flush();
peers[0].run('StaminaService.set(source,2000);Training.use("rmb");');
flush();
peers[1].run(`target.character=GAME_DATA.characters.lian;
 var shield=target.character.attacks.lmb.modules.find(m=>m.type==='attack.guard');
 AttackGuardService.activate(target,shield,Math.PI,9060);`);
for(const h of peers){
 h.setClock(9180);
 h.run('EffectSpawnService.update(9180);');
}
flush();
const echoRanges=h=>JSON.parse(h.run(`JSON.stringify(
 ['sherina-lmb-echo','sherina-rmb-echo'].map(key=>InstalledAreaFieldService.states(source,key)[0].module.range)
)`));
assert.deepEqual(echoRanges(peers[0]),echoRanges(peers[1]));
const [basic,widened]=echoRanges(peers[0]);
assert.ok(basic>0&&basic<280);
assert.equal(widened,basic);
console.log('PASS online guard clips both the original and widened echo on both peers');

// A narrow guard on the middle line must leave both angled counter paths intact.
setClock(11000);
run(`Training.selectedCharacterId='sherina';Training.start();
 s=Training.player;t=Training.dummy;s.x=500;t.x=800;s.y=t.y=500;
 t.healthPolicy.invulnerable=false;DebugMapService.walls=()=>[];
 AttackGuardService.active.clear();
 AttackGuardService.activate(t,{...guard,shape:'sector',range:100,halfAngle:.18,duration:200},Math.PI,11060);
 TriggeredAttackService.execute(s,s.character.attacks.counter,0);`);
setClock(11180);
run('EffectSpawnService.update(11180)');
const counterRanges=JSON.parse(run(`JSON.stringify(
 InstalledAreaFieldService.states(s,'sherina-counter-echo').map(state=>state.module.range)
)`));
assert.equal(counterRanges[0],798);
assert.ok(counterRanges[1]>0&&counterRanges[1]<280);
assert.equal(counterRanges[2],798);
console.log('PASS only the blocked counter path is clipped');
