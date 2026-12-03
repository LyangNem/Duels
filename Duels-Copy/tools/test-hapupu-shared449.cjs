const assert=require('node:assert/strict'),path=require('node:path').join(__dirname,'support/runtime-harness.cjs');
function fresh(pid){delete require.cache[require.resolve(path)];const h=require(path);h.run(`Training.selectedCharacterId='hapupu';Training.start();Training.sessionMode='online';OnlineDuelService.active=true;OnlineDuelService.localPid='${pid}';OnlineDuelService.roundToken=1;OnlineDuelService.remotePids=['P1','P2','P3'].filter(id=>id!=='${pid}');RoomService.localPid='${pid}';EntityService.clear();Training.remotePlayers=new Map();globalThis.sent=[];RoomService.sendGameplay=p=>{sent.push(p);return true};for(const [id,x] of [['P1',500],['P2',505],['P3',620]]){const e=EntityService.create({id:'net:'+id,kind:'player',character:GAME_DATA.characters.hapupu,teamId:id==='P3'?'b':'a',simulationAuthorityPid:id,x,y:500,radius:20,maxHealth:3000,stamina:2000,maxStamina:2000,baseDamage:100,speed:4.25});e.health=3000;e.character=GAME_DATA.characters.hapupu;if(id==='${pid}')Training.player=e;else Training.remotePlayers.set(id,e)}var source=EntityService.items.get('net:P1'),ally=EntityService.items.get('net:P2'),enemy=EntityService.items.get('net:P3');DebugMapService.walls=()=>[];DebugMapService.movementWalls=()=>[];Training.mouseWorld=()=>({x:620,y:500});Training.aimAngle=()=>0;`);return h}
let all=['P1','P2','P3'].map(fresh);
function flush(){for(let pass=0;pass<12;pass++){let changed=false;for(let i=0;i<all.length;i++){const packets=JSON.parse(all[i].run('JSON.stringify(sent.splice(0))'));for(const packet of packets){changed=true;for(let j=0;j<all.length;j++){if(j===i)continue;all[j].c.packet=packet;all[j].run(`OnlineDuelService.receive('P${i+1}',packet)`);}}}if(!changed)return}throw Error('packet loop')}

for(const i of [0,1]){
 all[i].run('Training.use("lmb")');flush();
}
const victim=all[2];
assert.equal(victim.run('StackMarkService.statesForTarget(enemy).length'),1);
assert.equal(victim.run('StackMarkService.statesForTarget(enemy)[0].state.stacks'),2);
assert.equal(victim.run('StackMarkService.statesForTarget(enemy)[0].source.id'),'net:P2');
const snapshot=victim.run('JSON.stringify(NetworkCombatSnapshotService.serialize(enemy))');
all[0].run(`NetworkCombatSnapshotService.apply(enemy,${snapshot})`);
assert.equal(all[0].run('StackMarkService.statesForTarget(enemy)[0].state.stacks'),2);
for(const h of all)h.run('source.x=100');
victim.run('StackMarkService.update(enemy)');flush();
assert.equal(victim.run('enemy.health'),2800);
for(const h of all)h.run('ally.x=100');
victim.run('StackMarkService.update(enemy);StackMarkService.update(enemy)');flush();
assert.equal(victim.run('enemy.health'),2350);
assert.equal(victim.run('StackMarkService.statesForTarget(enemy).length'),0);
console.log('PASS two allied confirmed hits, snapshot, only last attacker triggers the burst exactly once');
