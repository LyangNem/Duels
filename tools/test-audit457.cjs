const assert=require('node:assert/strict');
const hpath=require.resolve('./support/runtime-harness.cjs');
function client(pid,character='runef'){
  delete require.cache[hpath];
  const h=require(hpath);
  h.run(`Training.selectedCharacterId='${character}';Training.start();EntityService.clear();Training.remotePlayers=new Map();
    Training.sessionMode='online';OnlineDuelService.active=true;OnlineDuelService.localPid='${pid}';
    OnlineDuelService.roundToken=1;OnlineDuelService.remotePids=['P1','P2','P3'].filter(id=>id!=='${pid}');
    RoomService.localPid='${pid}';globalThis.sent=[];RoomService.sendGameplay=p=>{sent.push(p);return true};
    for(const [id,x,y] of [['P1',400,500],['P2',895,500],['P3',1100,545]]){
      const char=GAME_DATA.characters[id==='P1'?'${character}':'lian'];
      const e=EntityService.create({id:'net:'+id,kind:'player',character:char,teamId:id==='P1'||('${character}'==='bell'&&id==='P2')?'a':'b',simulationAuthorityPid:id,x,y,radius:20,maxHealth:1000,stamina:2000,maxStamina:2000,baseDamage:100,speed:4});
      e.character=char;if(id==='${pid}')Training.player=e;else Training.remotePlayers.set(id,e);
    }
    var source=EntityService.items.get('net:P1'),guard=EntityService.items.get('net:P2'),target=EntityService.items.get('net:P3');
    DebugMapService.walls=()=>[];DebugMapService.movementWalls=()=>[];`);
  h.packet=(kind)=>JSON.parse(h.run('JSON.stringify(sent.find(x=>x.type==='+JSON.stringify(kind)+')||null)'));
  h.receive=(sender,packet)=>{assert.ok(packet);h.c.packet=packet;return h.run('OnlineDuelService.receive('+JSON.stringify(sender)+',packet)');};
  return h;
}
const advance='for(let i=0;i<150;i++)ProjectileService.update(1)';
const health=h=>h.run('target.health');
function settle(h){h.setClock(1050);h.run('SimulationScheduleService.update(1050)');}
for(const [char,key,damage] of [['runef','fire',400],['siro','rmb',80],['veleu','rmb',400],['kines','lmb',100],['elin','lmb',100],['ezrail','lmb',150]]){
  for(const block of [true,false]){
    if(char==='elin'&&!block)continue; // Orb ignores body collisions and bursts at its destination.
    const [owner,defender,victim]=['P1','P2','P3'].map(pid=>client(pid,char));
    for(const h of [owner,defender,victim])h.run(`var attack=source.character.attacks['${key}'];target.x=source.x+attack.range;target.y=545;
      guard.x=target.x-45;TriggeredAttackService.execute(source,attack,0,{targetPoint:{x:target.x,y:500}});`);
    if(block)defender.run("AttackGuardService.activate(guard,{shape:'circle',range:35,duration:3000},0)");
    defender.run(advance);
    const kind=block?'duel-projectile-guard-resolved':'duel-projectile-impact-confirmed';
    const report=defender.packet(kind);assert.ok(report,char+' defender terminal event');
    owner.run('guard.y=760;'+advance);victim.run('guard.y=760;'+advance);
    assert.equal(health(victim),1000,char+' remote range expiry cannot hurt');
    owner.setClock(1049);
    owner.run('SimulationScheduleService.update(1049)');
    assert.equal(owner.packet('duel-projectile-impact-confirmed'),null,char+' waits for earlier collision reports');
    owner.receive('P2',report);victim.receive('P2',report);
    assert.equal(health(victim),1000);
    settle(owner);
    const commit=owner.packet('duel-projectile-impact-confirmed');
    if(block){
      assert.equal(commit,null,char+' delayed guard cancels queued range');
      assert.equal(victim.run('CCService.has(target,"burn")'),false);
    }else{
      assert.equal(commit?.terminalCommit,true);
      assert.deepEqual(commit.impactPoint,report.impactPoint,char+' target contact replaces range');
      victim.receive('P1',commit);victim.receive('P1',commit);
      assert.equal(health(victim),1000-damage,char+' one authoritative explosion');
    }
  }
}
console.log('PASS delayed guard and target reports, duplicate commits: Runef, Siro, Veleu, Kines, Elin and Ezrail');
{
 const [owner,ally,other]=['P1','P2','P3'].map(pid=>client(pid,'bell'));
 for(const h of [owner,ally,other])h.run('source.health=guard.health=100;guard.x=700;Training.mouseWorld=()=>({x:700,y:500});Training.aimAngle=()=>0');
 owner.run('CounterStockService.acquire(source,5000,1000,1000);Training.use("counter")');
 const action=owner.packet('duel-action');
 assert.equal(action.confirmedCounterKind,'normal');
 assert.equal(ally.run('CounterStockService.ready(source,1000)'),false);
 for(const h of [ally,other]){assert.equal(h.receive('P1',action),true);assert.equal(h.run('source.counterWindup.targetEntityId'),'net:P2');}
 for(const h of [owner,ally,other])h.setClock(1300);
 owner.run('CounterModuleService.update(source,1300,()=>0)');
 for(const h of [ally,other])h.receive('P1',owner.packet('duel-counter-resolve'));
 for(const h of [owner,ally,other])h.run(advance);
 assert.equal(owner.run('source.health'),400);
 assert.equal(ally.run('guard.health'),400);
}
console.log('PASS counter replay with no replicated stock, caster and ally heal');
{
 const h=client('P3');
 h.run("BuffService.set(source,'stealth',1,'prior',650,{fadeDuration:400});");
 h.setClock(1500);
 h.run("BuffService.set(source,'stealth',1,'smoke',1200,{fadeDuration:500});");
 h.setClock(1651);
 assert.equal(h.run('StealthPresentationService.state(target,source).alpha'),0);
 h.run('Training.spectating=true;Training.onlineConfig={spectatorOnly:true}');
 assert.equal(h.run('StealthPresentationService.state(null,source).hideWorldUi'),true);
 const p={type:'duel-presentation',kind:'stealth-reveal',entityId:'net:P2',roundToken:1,presentationId:'early',data:{duration:600}};
 assert.equal(h.receive('P2',p),true);
 h.run("guard.teamId='a';BuffService.set(guard,'stealth',1,'snapshot',1800,{fadeDuration:400});BuffService.live(guard,'stealth')[0].start=1000;");
 h.setClock(1951);
 assert.equal(h.run('StealthPresentationService.state(target,guard).alpha'),.6);
}
console.log('PASS stealth continuity, neutral spectator and reveal before snapshot');
{
  const [owner,ally,victim]=['P1','P2','P3'].map(pid=>client(pid,'ezrail'));
  for(const h of [owner,ally,victim])h.run(`var attack=source.character.attacks.lmb;
    guard.teamId='a';guard.x=source.x+attack.range-45;target.x=source.x+attack.range;target.y=545;
    TriggeredAttackService.execute(source,attack,0);`);
  ally.run(advance);
  const contact=ally.packet('duel-projectile-impact-confirmed');
  assert.ok(contact,'ally-owned contact is reported');
  owner.run('guard.y=760;'+advance);
  owner.receive('P2',contact);settle(owner);
  const outcome=owner.packet('duel-projectile-impact-confirmed');
  assert.deepEqual(outcome.impactPoint,contact.impactPoint);
  victim.receive('P1',outcome);
  assert.equal(health(victim),850);
}
{
  const h=client('P1','nanamnang');
  assert.match(h.run("CharacterDescriptionService.html(source.character)"),/피격 시 회복 취소/);
}
console.log('PASS Ezrail ally contact and Nanamnang description');
