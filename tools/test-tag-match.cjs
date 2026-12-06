const assert=require('node:assert/strict');
const {c,run,setClock}=require('./support/runtime-harness.cjs');

c.queueMicrotask=()=>{};
setClock(1000);
run(`
  RoomService.localPid='P1';
  RoomService.isHost=true;
  RoomService.settings.gameMode='tag';
  RoomService.matchMode='duel';
  RoomService.duelPhase='select';
  RoomService.members=new Map([
    ['P1',{pid:'P1',team:'red',profile:{displayName:'A'}}],
    ['P2',{pid:'P2',team:'blue',profile:{displayName:'B'}}]
  ]);
  RoomService.activeMatchPids=new Set(['P1','P2']);
  var sent=[];
  RoomService.sendToPeers=packet=>sent.push(packet);
  RoomService.sendGameplay=packet=>sent.push(packet);
`);

assert.equal(run("RoomService.receiveCharacterReady('P1','lime',['lime','lime','prill'])"),false);
assert.equal(run("RoomService.receiveCharacterReady('P1','lime',['lime','reika','prill'])"),true);
assert.equal(run("RoomService.receiveCharacterReady('P2','phase',['phase','van','bell'])"),true);
assert.equal(run("RoomService.tagRosters.size"),2);

run(`
  OnlineDuelService.startRound({
    mode:'duel',selections:RoomService.selectionObject(),
    tagRosters:Object.fromEntries(RoomService.tagRosters),
    round:1,roundToken:1,teams:{P1:'red',P2:'blue'}
  });
  var player=Training.player, remote=Training.remotePlayers.get('P2');
  player.health=456;
  player.stamina=321;
`);
run(`
  ModeStateService.set(player,'test-weapon-mode','alternate');
  player.cooldowns.set('test-cooldown',9000);
  player.abilityPending.set('test-pending',1800);
  player.lastStaminaUse=900;
  player.nextHealthRegenAt=2500;
  CounterStockService.acquire(player,5000,1000);
  BuffService.set(player,'damage',0.25,'bench-buff',1800);
  CCService.add(player,'slow',2000,'bench-slow');
  player.shield=77;
  player.shieldDecay={interval:1000,nextTickAt:1700,maxHealthRatio:0.1};
  var summon=EntityService.create({id:'tag-bench-summon',kind:'summon',ownerId:player.id,health:500,maxHealth:500});
  summon.health=240;
  summon.cooldowns.set('summon-test',2200);
  var linkedShot={source:player,networkKey:'bench-test-shot',createdAt:1000};
  ProjectileStateService.set(player,'bench-test-shot',linkedShot);
  ProjectileService.items.push(linkedShot);
  player.actionState.set('test-progress',{
    kind:ProgressStateService.KIND,stateKey:'test-progress',value:4,max:8,
    thresholdModifiers:[{stat:'damage',threshold:3,value:0.25,sourceId:'test-tag-progress'}]
  });
  player.actionState.set('test-waypoint-hold',{kind:WaypointProjectileService.HOLD_KIND});
  player.actionState.set('test-formula',{kind:FormulaSequenceService.KIND});
  var worldCallbacks=0, actionCallbacks=0;
  SimulationScheduleService.scheduleContinuation({source:player,at:1500,lifetime:'world',continue:()=>worldCallbacks++});
  SimulationScheduleService.scheduleContinuation({source:player,at:1500,continue:()=>actionCallbacks++});
`);
assert.equal(run('TagMatchService.switchLocal(1)'),true);
assert.equal(run("ModeStateService.state(player,'test-weapon-mode')"),null);
assert.equal(run("player.cooldowns.has('test-cooldown')"),false);
assert.equal(run("player.actionState.has('test-progress')"),false);
assert.equal(run("player.tagRoster.members[0].bench.state.actionState.get('test-progress').value"),4);
assert.equal(run("player.actionState.has('test-waypoint-hold')||player.actionState.has('test-formula')"),false);
assert.equal(run("player.buffs.has('damage')||CCService.has(player,'slow')||EntityService.items.has(summon.id)"),false);
assert.equal(run("linkedShot.tagPaused&&ProjectileService.findByNetworkKey(player,'bench-test-shot')===null"),true);
assert.equal(run("SimulationScheduleService.update(1500);worldCallbacks===1&&actionCallbacks===0"),true);

assert.equal(run('TagMatchService.switchLocal(2)'),false);
setClock(6100);
assert.equal(run('TagMatchService.switchLocal(0)&&player.health===456&&player.stamina===321'),true);
assert.equal(run("ModeStateService.current(player,'test-weapon-mode')"),'alternate');
assert.equal(run("player.cooldowns.get('test-cooldown')"),14100);
assert.equal(run("player.abilityPending.get('test-pending')"),6900);
assert.equal(run('player.lastStaminaUse'),6000);
assert.equal(run('player.nextHealthRegenAt'),7600);
assert.equal(run("CounterStockService.ready(player,6100)&&CCService.has(player,'slow',6100)"),true);
assert.equal(run("player.buffs.get('damage').find(b=>b.sourceId==='bench-buff').end"),7900);
assert.equal(run('player.shield===77&&player.shieldDecay.nextTickAt===6800'),true);
assert.equal(run("player.actionState.has('test-waypoint-hold')&&player.actionState.has('test-formula')"),true);
assert.equal(run("EntityService.items.get(summon.id)===summon&&summon.health===240&&summon.cooldowns.get('summon-test')===7300"),true);
assert.equal(run("!linkedShot.tagPaused&&linkedShot.createdAt===6100&&ProjectileStateService.get(player,'bench-test-shot')===linkedShot"),true);
run('ProjectileStateService.remove(linkedShot)');
assert.equal(run("SimulationScheduleService.update(6599);actionCallbacks"),0);
assert.equal(run("SimulationScheduleService.update(6600);actionCallbacks"),1);
assert.equal(run("player.actionState.get('test-progress').value"),4);

setClock(6200);
assert.equal(run('HealthService.damage(player,100000,6200).targetReplaced'),true);
assert.equal(run("CCService.has(player,'silence',6200)"),true);
setClock(8400);
assert.equal(run('HealthService.damage(player,100000,8400).targetReplaced'),true);
setClock(10600);
assert.equal(run('HealthService.damage(player,100000,10600).defeated'),true);
assert.equal(run("sent.filter(packet=>packet.type==='duel-tag-switch').length"),4);

assert.equal(run(`OnlineDuelService.receive('P2',{
  type:'duel-tag-switch',roundToken:1,health:777,stamina:999,
  tag:{slot:1,revision:1,lockMs:4999,members:[{health:123},{health:777},{health:1000}]}
})`),true);
assert.equal(run('remote.character.id'),'van');
assert.equal(run('remote.tagRoster.seen.has(1)'),false);
assert.equal(run(`TagMatchService.receive(remote,{
  tag:{slot:0,revision:0,members:[{},{},{}]}
})`),false);
assert.equal(run('remote.character.id'),'van');
run(`
  RoomService.duelPhase='between';
  RoomService._betweenPacket={charChoices:['bell'],loserPids:[]};
`);
assert.equal(run("RoomService.receiveBetweenReady('P1',{roster:['lime','reika','van']})"),false);
assert.equal(run("RoomService.receiveBetweenReady('P1',{roster:['bell','lime','reika']})"),true);
assert.equal(run("RoomService.betweenSelections.get('P1').resolvedCharacterId"),'bell');
console.log('PASS tag roster validation, slot resources, forced tag, final defeat, remote switch, and between-round selection');

const allyIcons=run(`(()=>{
  const enemyTeam=remote.teamId;
  remote.teamId=Training.player.teamId;
  try{
    Training.renderAugHud();
    return document.getElementById('aug-hud').children.find(row=>row.dataset.pid==='P2')
      .children.slice(1).map(icon=>icon.textContent).join('');
  }finally{
    remote.teamId=enemyTeam;
  }
})()`);
assert.equal(allyIcons,'PVB');
assert.equal(run('remote.tagRoster.seen.has(2)'),false);

const layout=JSON.parse(run(`(()=>{
  TagMatchService.renderHud();
  const rows=document.getElementById('aug-hud').children;
  const peer=rows.find(row=>row.dataset.pid==='P2');
  const before=peer.children.filter(icon=>icon.dataset.tagSlot!==undefined).map(icon=>[icon.dataset.tagSlot,icon.textContent]);
  const masked=CombatHudRosterService.label(remote).includes('??');
  TagMatchService.revealAll();
  const revealed=remote.tagRoster.seen.size===3&&!CombatHudRosterService.label(remote).includes('??');
  OnlineDuelService.showBetween({
    tagRosters:Object.fromEntries(RoomService.tagRosters),charChoices:['bell'],nextRound:2
  });
  const current=document.getElementById('between-current-grid');
  const choices=document.getElementById('between-char-grid');
  return JSON.stringify({before,masked,revealed,sections:[current.children.length,choices.children.length],used:TagMatchService.previousRoundUsed.get('P2')});
})()`));
assert.deepEqual(layout,{
  before:[['0','P'],['1','?'],['2','?']],masked:true,revealed:true,
  sections:[3,1],used:['phase','van']
});
console.log('PASS historical tag HUD icons, hidden labels, and two between-round card rows');

assert.equal(run("Training.remotePlayers.size"),0);
assert.equal(run("JSON.stringify((TagMatchService.capturePreviousRound({P2:['bell','invalid']}),TagMatchService.previousRoundUsed.get('P2')))"),'["phase","van","bell"]');
assert.equal(run("JSON.stringify((TagMatchService.capturePreviousRound(),TagMatchService.previousRoundUsed.get('P2')))"),'["phase","van","bell"]');
console.log('PASS previous round usage survives a repeated preparation screen without live entities');
assert.equal(run(`JSON.stringify(document.getElementById('aug-hud').children
  .find(row=>row.dataset.pid==='P2').children.slice(1).map(icon=>icon.dataset.id))`),'["phase","van","bell"]');
for(const mode of ['normal','augment']){
  assert.equal(run(`(()=>{
    RoomService.settings.gameMode='${mode}';
    OnlineDuelService.showBetween({gameMode:'${mode}',selections:{P1:'lime'},charChoices:['bell'],nextRound:2});
    const panel=document.getElementById('between-current-roster');
    const cards=document.getElementById('between-current-grid').children;
    return !panel.hidden&&cards.length===1&&cards[0].dataset.id==='lime';
  })()`),true);
}

const edits=JSON.parse(run(`(()=>{
  TagMatchService.selection=['lime','reika','prill'];
  const click=id=>{
    TagMatchService.pick(id);
    return {ids:[...TagMatchService.selection],ready:TagMatchService.validRoster(TagMatchService.selection)};
  };
  return JSON.stringify([click('reika'),click('reika'),click('bell'),click('bell')]);
})()`));
assert.deepEqual(edits,[
  {ids:['lime','prill'],ready:false},
  {ids:['lime','prill','reika'],ready:true},
  {ids:['prill','reika','bell'],ready:true},
  {ids:['prill','reika'],ready:false}
]);
console.log('PASS tag roster removal, reorder and three-character ready requirement');

run(`
  var sixPids=Array.from({length:6},(_,index)=>'P'+(index+1));
  var sixTeams=teams=>Object.fromEntries(sixPids.map((pid,index)=>[pid,teams[index]]));
  var sixMode=teams=>MatchModeService.resolve(teams.map(team=>({team})));
`);
assert.equal(run("sixMode(['red','red','red','purple','purple','purple'])"),'team3');
assert.equal(run("sixMode(['red','red','mint','mint','purple','purple'])"),'ffa');
assert.equal(run("sixMode(['red','red','red','red','mint','mint'])"),'ffa');
assert.equal(run("sixMode(['red','blue','yellow','green','mint','purple'])"),'ffa');
assert.equal(run(`MatchMapService.playable('team3').length===3 &&
  MatchMapService.playable('team3').every(map=>{
    DebugMapService.set(map.id);
    const points=MatchSpawnService.pointMap(sixPids,'team3',sixTeams(['red','red','red','purple','purple','purple']));
    return map.cols===64&&map.rows===44&&points.P1.x===points.P3.x&&points.P4.x===points.P6.x&&
      points.P1.x!==points.P4.x&&new Set(Object.values(points).map(point=>point.x+','+point.y)).size===6&&
      Object.values(points).every(point=>MatchSpawnService.pointClear(point.x,point.y));
  })`),true);
assert.equal(run(`MatchMapService.playable('ffa').every(map=>{
  DebugMapService.set(map.id);
  const points=MatchSpawnService.pointMap(sixPids,'ffa',sixTeams(['red','mint','purple','red','mint','purple']));
  const pairs=[['P1','P4'],['P2','P5'],['P3','P6']];
  const centers=pairs.map(([a,b])=>({x:(points[a].x+points[b].x)/2,y:(points[a].y+points[b].y)/2}));
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const edges=centers.map((center,index)=>distance(center,centers[(index+1)%3]));
  return Object.values(points).every(point=>MatchSpawnService.pointClear(point.x,point.y))&&
    pairs.every(([a,b])=>Math.abs(distance(points[a],points[b])-100)<.001)&&
    Math.max(...edges)-Math.min(...edges)<.001;

})`),true);
console.log('PASS six players: team composition, map pools and clear grouped spawns');

run(`
  RoomService.duelPhase='room';
  RoomService.setSettings({gameMode:'normal',characterCount:99,augmentCount:99,respawnCount:99});
`);
assert.equal(run('RoomService.settings.characterCount'),30);
assert.equal(run('RoomService.settings.augmentCount'),30);
assert.equal(run('RoomService.settings.respawnCount'),8);
run(`
  RoomService.setSettings({respawnCount:1});
  RoomService.duelPhase='playing';
  RoomService.roundToken=3;
  OnlineDuelService.startRound({
    mode:'duel',selections:{P1:'lime',P2:'phase'},
    round:3,roundToken:3,teams:{P1:'red',P2:'blue'}
  });
  Training.player.alive=false;
  Training.player.health=0;
  Training.spectating=true;
`);
assert.equal(run('OnlineDuelService.reportLocalDeath()'),true);
assert.equal(run('Training.player.pendingRoundRespawn && !Training.player.alive'),true);
assert.equal(run('Training.playerRespawnAt-performance.now()'),3000);
assert.equal(run("sent.filter(packet=>packet.type==='duel-death-confirmed'&&packet.roundToken===3&&packet.deadPid==='P1'&&packet.roundRespawns===0).length"),1);
assert.equal(run("document.getElementById('aug-hud').children.flatMap(row=>row.children).filter(node=>node.className==='aug-player-label').flatMap(label=>label.children).filter(node=>node.className==='team-respawn-dots').flatMap(node=>node.children).filter(dot=>dot.className==='spent').length"),1);
assert.equal(run("OnlineDuelService.isRoundParticipantAlive('P1')"),true);
setClock(run('Training.playerRespawnAt+DuelSimulationClock.pausedDuration'));
run('SimulationScheduleService.update()');
assert.equal(run('Training.playerRespawnAt'),0);
assert.equal(run('Training.player.alive && !Training.spectating && Training.player.roundRespawns===1'),true);
assert.equal(run('Training.player.spawnProtectionUntil-performance.now()'),3000);
assert.equal(run('Training.dodge()'),true);
assert.equal(run('Training.player.spawnProtectionUntil'),0);
assert.equal(run("sent.some(packet=>packet.type==='duel-round-respawn'&&packet.pid==='P1')"),true);
assert.equal(run("OnlineDuelService.hostReportDeath('P1',3,{roundRespawns:0})"),false);
assert.equal(run("OnlineDuelService.isRoundParticipantAlive('P1')"),true);
run('Training.player.alive=false;Training.player.health=0;OnlineDuelService.reportLocalDeath()');
assert.equal(run("OnlineDuelService.isRoundParticipantAlive('P1')"),false);
run('OnlineDuelService.confirmHostDeaths(3)');
assert.equal(run("sent.filter(packet=>packet.type==='duel-death-confirmed'&&packet.roundToken===3&&packet.deadPid==='P1'&&packet.roundRespawns===1).length"),1);
assert.equal(run("OnlineDuelService._processedConfirmedDeathEffects.size"),2);
run("RoomService.members.get('P2').team='red'");
assert.equal(run("OnlineDuelService.hostReportDeath('P2',3,{roundRespawns:0})"),true);
assert.equal(run("OnlineDuelService.isRoundParticipantAlive('P2')"),false);
assert.equal(run("OnlineDuelService.roundTeamRespawns.get('red')"),1);
assert.equal(run("RoomService.settings.gameMode='tag';OnlineDuelService.roundRespawnLimit()"),0);
console.log('PASS choice limits, host respawn, duplicate death rejection and final elimination');


run(`
  RoomService.duelPhase='room';
  RoomService.settings.gameMode='normal';
  Training.showSelect=()=>true;
  RoomService.members=new Map(sixPids.map((pid,index)=>[pid,{
    pid,team:index<3?'red':'mint',ready:true,host:index===0,connected:true
  }]));
`);
assert.equal(run('RoomService.requestGameStart()'),true);
assert.equal(run('RoomService.matchMode'),'team3');
assert.equal(run('RoomService.activeMatchPids.size'),6);
console.log('PASS a six-player ready room starts through the normal host entry point');

for(const [gameMode,teams,expectedMode] of [
  ['normal',['red','blue','yellow','green','mint','purple'],'ffa'],
  ['augment',['red','red','blue','blue','mint','mint'],'ffa'],
  ['normal',['red','red','red','red','mint','mint'],'ffa'],
  ['tag',['red','red','red','mint','mint','mint'],'team3']
]){
  let countdownStep;
  c.setTimeout=(callback,delay)=>{
    if(delay===1000)countdownStep=callback;
    return 0;
  };
  c.testTeams=teams;
  c.testGameMode=gameMode;
  run(`
    RoomService.duelPhase='room';
    RoomService.settings.gameMode=testGameMode;
    RoomService.members=new Map(sixPids.map((pid,index)=>[pid,{
      pid,team:testTeams[index],ready:true,host:index===0,connected:true
    }]));
  `);
  assert.equal(run('RoomService.requestGameStart()'),true);
  assert.equal(run('RoomService.matchMode'),expectedMode);
  // A stale ready entry cannot replace a real player or keep everyone waiting.
  run("RoomService.characterReady.add('departed')");
  for(let i=0;i<6;i++){
    assert.equal(run(`RoomService.receiveCharacterReady('P${i+1}','lime',testGameMode==='tag'?['lime','reika','prill']:null)`),true);
    assert.equal(run('RoomService.duelPhase'),i<5?'select':'start-countdown');
  }
  for(let i=0;i<12;i++)countdownStep();
  assert.equal(run('RoomService.duelPhase'),'playing');
  assert.equal(run('Training.player?.character?.id'),'lime');
  assert.equal(run('Training.remotePlayers.size'),5);
}
console.log('PASS six distinct teams, 2v2v2, asymmetric and tag 3v3 reach the first playable round');

assert.equal(run(`(()=>{
  const board=document.createElement('div');
  const pids=RoomService.matchPids();
  const scores=Object.fromEntries(pids.map((pid,index)=>[pid,index]));
  RoundScorePresentationService.render(board,scores,8);
  const sides=board.children.flatMap(row=>[row.children[0],row.children[2]]);
  return board.children.length===3&&sides.every((side,index)=>{
    const [name,pips]=index%2?[side.children[1],side.children[0]]:side.children;
    const pid=pids[index];
    return name.textContent===PlayerDisplayNameService.resolve(pid,RoomService.members.get(pid)?.profile)&&
      pips.children.length===8&&pips.children.filter(pip=>pip.className.endsWith(' filled')).length===scores[pid];
  });
})()`),true);
console.log('PASS score HUD renders separate nicknames and score pips for all six players in 3v3');

run(`OnlineDuelService.active=true;OnlineDuelService.roundResolving=false;TagMatchService.roundActive=true;
  var nameColorPlayer={alive:true,tagRoster:{lockedUntil:1500}};
`);
assert.equal(run('TagMatchService.isSwitchLocked(nameColorPlayer,1499)'),true);
run('nameColorPlayer.statuses=new Map();nameColorPlayer.buffs=new Map()');
assert.equal(run('TagMatchService.isSwitchLocked(nameColorPlayer,1500)'),false);
run('TagMatchService.roundActive=false');
assert.equal(run('TagMatchService.isSwitchLocked(nameColorPlayer,1200)'),false);

setClock(2000);
run(`
  RoomService.localPid='P1';
  RoomService.settings.gameMode='tag';
  RoomService.members.set('P1',{pid:'P1',team:'red'});
  RoomService.members.set('P2',{pid:'P2',team:'blue'});
  RoomService.tagRosters=new Map([['P1',['xianelli','ruvu','bell']],['P2',['phase','van','lime']]]);
  OnlineDuelService.startRound({
    mode:'duel',selections:{P1:'xianelli',P2:'phase'},
    tagRosters:Object.fromEntries(RoomService.tagRosters),
    round:1,roundToken:40,teams:{P1:'red',P2:'blue'}
  });
  player=Training.player;
  DebugMapService.walls=()=>[];
  player.x=500;player.y=500;
  player.health=300;
  player.stamina=0;
  var recallTarget=EntityService.create({id:'recall-hit-test',kind:'player',teamId:'blue',
    simulationAuthorityPid:'P1',x:650,y:500,maxHealth:1000,radius:20});
  var recallAlly=EntityService.create({id:'recall-ally-test',kind:'player',teamId:player.teamId,
    simulationAuthorityPid:'P1',x:690,y:500,maxHealth:1000,radius:20});
  const daggerAttack=player.character.attacks.lmb;
  var tagDagger={source:player,attack:daggerAttack,behavior:ProjectileModuleService.config(daggerAttack),
    networkKey:'tag-return-test',x:player.x+300,y:player.y,createdAt:2000,radius:12,hitIds:new Set()};
  ProjectileService.items.push(tagDagger);
  var daggerPickup=TargetPointProjectileService.arrival(tagDagger).linger.sourcePickupRestore.amount;
  var tagX=player.x,tagY=player.y;
`);
assert.equal(run('TagMatchService.switchLocal(1)'),true);
assert.equal(run('tagDagger.ownerRecallFinished&&tagDagger.x===tagX&&tagDagger.y===tagY'),true);
assert.ok(run('recallTarget.health')<1000);
assert.equal(run('recallAlly.health'),1000);
assert.equal(run('player.tagRoster.members[0].bench.state.stamina===daggerPickup'),true);
assert.equal(run("ProjectileService.findByNetworkKey(player,'tag-return-test')"),null);
run('ProjectileService.update(1);player.health=100;player.stamina=50;');
assert.equal(run('ProjectileService.items.includes(tagDagger)'),false);
assert.equal(run("KillRewardService.rewardLocalKiller({sourcePid:'P1',deadPid:'P2'})"),true);
assert.equal(run('player.health'),run('100+player.maxHealth*.30'));
assert.equal(run('player.stamina'),run('player.maxStamina'));
assert.equal(run('player.tagRoster.members[0].bench.state.health'),run('300+GAME_DATA.characters.xianelli.maxHealth*.30'));
assert.equal(run('player.tagRoster.members[0].bench.state.stamina'),run('GAME_DATA.stamina.max'));
assert.equal(run('player.tagRoster.members[2].killRewardRegenPending'),true);

run(`
  const returningAttack=player.character.attacks.rmb;
  var deathWeapon={source:player,attack:returningAttack,behavior:ProjectileModuleService.config(returningAttack),
    networkKey:'death-return-test',x:player.x+450,y:player.y,radius:12,hitIds:new Set()};
  recallTarget.health=1000;
  ProjectileService.items.push(deathWeapon);
  player.stamina=0;
  player.x+=20;
  var deathX=player.x,deathY=player.y;
`);
assert.equal(run('HealthService.damage(player,100000,2000).targetReplaced'),true);
assert.equal(run('deathWeapon.ownerRecallFinished&&deathWeapon.x===deathX&&deathWeapon.y===deathY'),true);
assert.ok(run('recallTarget.health')<1000);
assert.equal(run('player.tagRoster.members[1].bench.state.stamina'),0);
assert.equal(run('player.forcedNaturalRegenAt'),2500);
assert.equal(run("ProjectileService.recallOwnedWeapons(player,{defeated:true})"),0);
console.log('PASS tag and death recall damage, no death pickup reward, and kill recovery for all living slots');
