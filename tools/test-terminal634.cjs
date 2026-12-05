const assert=require('node:assert/strict');
const {run,c}=require('./support/runtime-harness.cjs');

function start(character,attack){
  run(`OnlineDuelService.active=false; Training.sessionMode='training';Training.selectedCharacterId='${character}';Training.start();
    var p=Training.player,t=Training.dummy;
    p.x=500;p.y=500;t.x=590;t.y=500;t.healthPolicy.invulnerable=false;
    DebugMapService.walls=()=>[];DebugMapService.movementWalls=()=>[];
    TriggeredAttackService.execute(p,p.character.attacks.${attack},0);
    var shot=ProjectileService.items.find(q=>q.behavior?.impact?.authoritativeTerminal);
  `);
  assert.ok(run('!!shot'));
}

for(const [character,attack] of [['veleu','rmb'],['runef','fire']]){
  start(character,attack);
  const health=run('t.health');
  run('p.alive=false;ProjectileService.removeInstalledOwnedBy(p,{preserveFlyingTerminal:true})');
  assert.ok(run('ProjectileService.items.includes(shot)'));
  run('ProjectileService.updateOutbound(shot,ProjectileService.items.indexOf(shot),10,performance.now())');
  assert.ok(run('t.health')<health,character+' explodes on contact after the shooter is KO’d');
  assert.ok(run('!ProjectileService.items.includes(shot)'));
}


run(`Training.selectedCharacterId='runef';Training.start();
  TriggeredAttackService.execute(Training.player,Training.player.character.attacks.lmb,0,{skipWindup:true});
  var reconnectShot=ProjectileService.items[0],reconnectX=reconnectShot.x;
  Training.sessionMode='online';OnlineDuelService.active=true;RoomConnectionService.state='migrating';
  for(let frame=0;frame<10;frame++)Training.update(16,1000+frame*16);`);
assert.ok(run('ProjectileService.items.includes(reconnectShot)&&reconnectShot.x===reconnectX'));
console.log('PASS reconnect does not advance or expire the local projectile');

run(`RoomConnectionService.state='connected';RoomService.freezeCombat();
 var stoppedAt=performance.now();var expiry=stoppedAt+500;`);
require('./support/runtime-harness.cjs').setClock(4500);
run('Training.update(16,performance.now())');
assert.ok(run('ProjectileService.items.includes(reconnectShot)&&reconnectShot.x===reconnectX&&expiry-performance.now()===500'));
run('RoomService.clearCombatPause()');
require('./support/runtime-harness.cjs').setClock(4700);
assert.equal(run('expiry-performance.now()'),300);
console.log('PASS paused combat preserves projectile position and absolute gameplay deadlines');

run(`RoomService.localPid='P1';RoomService.isHost=true;
 RoomService.members.set('P1',{pid:'P1',team:'red'});
 RoomService.activeMatchPids=new Set(['P1']);
 RoomService.settings.gameMode='normal';RoomService.settings.respawnCount=1;
 OnlineDuelService.localPid='P1';OnlineDuelService.roundToken=77;OnlineDuelService.roundResolving=false;
 OnlineDuelService.roundTeamRespawns=new Map();
 var respawnPlayer=Training.player;
 RoomService.freezeCombat();
 var acceptedRespawn=OnlineDuelService.applyRoundRespawn({pid:'P1',roundToken:77,roundRespawns:1,teamRespawns:1});
`);
assert.ok(run('acceptedRespawn && !respawnPlayer.alive'));
require('./support/runtime-harness.cjs').setClock(10000);
run('SimulationScheduleService.update();');
assert.equal(run('respawnPlayer.alive'),false);
run('RoomService.clearCombatPause()');
require('./support/runtime-harness.cjs').setClock(13001);
run('SimulationScheduleService.update();');
assert.equal(run('respawnPlayer.alive'),true);
console.log('PASS respawn countdown stays frozen and resumes using combat time');

run(`RoomService.duelPhase='playing'; OnlineDuelService.active=true; OnlineDuelService.roundResolving=false;
 RoomService.members.set('P2',{pid:'P2',connected:true,team:'blue'});
 RoomService.activeMatchPids=new Set(['P1','P2']);
 OnlineDuelService._deadPids.add('P2');
 var abortCalls=0; RoomService.abortMatchToRoom=()=>{abortCalls++;return true};
 RoomService.freezeCombat();RoomMatchLifecycleService.reevaluateRemainingPlayers(RoomService);
`);
assert.equal(run('abortCalls'),0);
run('RoomService.clearCombatPause();RoomMatchLifecycleService.reevaluateRemainingPlayers(RoomService)');
assert.equal(run('abortCalls'),0);
console.log('PASS migration does not treat defeated connected players as disconnected members');
