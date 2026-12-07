// Node built-ins only. Exercise real room handlers with controlled Peer events/time.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
function harness(identity="local"){
 let now=0,sequence=0;const timers=new Map(),peers=[],ui=[];
 class Emitter{constructor(){this.handlers={}}on(k,f){(this.handlers[k]||=[]).push(f);return this}emit(k,...args){for(const f of this.handlers[k]||[])f(...args)}}
 class Channel extends Emitter{constructor(){super();this.open=false;this.sent=[];this.closes=0}send(p){this.sent.push(p)}close(){this.open=false;this.closes++;this.emit('close')}ready(){this.open=true;this.emit('open')}}
 class Peer extends Emitter{constructor(id){super();this.id=id;this.open=false;this.destroyed=false;this.channels=[];peers.push(this)}destroy(){this.destroyed=true;this.open=false;for(const c of this.channels)c.close()}connect(id){const c=new Channel();c.target=id;this.channels.push(c);return c}ready(){this.open=true;this.emit('open',this.id)}reconnect(){this.disconnected=false;this.reconnections=(this.reconnections||0)+1}}
 const noop=new Proxy({active:false},{get:(o,k)=>k in o?o[k]:()=>{}});
 const sandbox={window:{Peer},performance:{now:()=>now},Training:{keys:new Set()},PointerHoldInputService:{releaseAll(){}},Date:{now:()=>now},console,Math,Set,Map,crypto:{randomUUID:()=>`instance-${++sequence}`},setTimeout:(f,ms)=>{const id=++sequence;timers.set(id,{f,at:now+ms});return id},clearTimeout:id=>timers.delete(id),
 RoomUI:new Proxy({},{get:(_,key)=>(...args)=>ui.push([key,...args])}),NetworkPayloadCodec:{decode:p=>p,send:(c,p)=>{if(!c?.open)return false;c.send(p);return true},transport:p=>p,sendEncoded:(c,p)=>{if(c.open)c.send(p)}},PeerRuntime:{ensure:()=>Promise.resolve(Peer)},
 RoomIdentityService:{key:()=> 'session-'+identity,deviceKey:()=> 'device',profileKey:(p,s)=>'guest:'+s},PlayerProfileService:{snapshot:()=>({name:'local'})},RoomTeams:{red:{},blue:{},yellow:{},green:{}},
 CharacterRecordProgressionService:noop,OnlineDuelService:noop,OnlineChatService:noop,CombatEventToastService:noop,PlayerDisplayNameService:{resolve:()=> 'old'},RoomMemberCleanupService:{pruneDeparted:()=>{}},RoomMatchLifecycleService:{matchActive:r=>r.duelPhase!=='room',reevaluateRemainingPlayers:()=>false,onHostMemberDisconnected:(r,p)=>{r.members.delete(p)}},RoomConnectionService:null};
 vm.createContext(sandbox);
 vm.runInContext(fs.readFileSync(root+'/src/core/initialization-000.js','utf8'),sandbox);
 vm.runInContext(fs.readFileSync(root+'/src/network/RoomConnectionService.js','utf8')+'\nglobalThis.transport=RoomConnectionService;',sandbox);
 // lexical service above is used directly by the real RoomService below.
 vm.runInContext(fs.readFileSync(root+'/src/network/RoomService.js','utf8')+'\nglobalThis.room=RoomService;',sandbox);
 const r=sandbox.room,t=sandbox.transport;r.reset();const broadcast=r.broadcast,resumeDelegatedHostPhase=r.resumeDelegatedHostPhase;
 // UI/game presentation is outside transport scope. State construction remains real.
 r.resolveCharacterBanConsensus=()=>{};r.broadcast=()=>{};r.resumeDelegatedHostPhase=()=>{};
 const tick=ms=>{const end=now+ms;let limit=1000;while(limit--){const next=[...timers].filter(([,x])=>x.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];if(!next)break;timers.delete(next[0]);now=next[1].at;next[1].f()}assert(limit>0,'timer loop');now=end};
 return{r,t,peers,ui,timers,Channel,tick,sandbox,broadcast,resumeDelegatedHostPhase};
}
function displayPids(h){
 const grid={children:[],replaceChildren(){this.children=[]},appendChild(node){this.children.push(node)}};
 const context={RoomService:h.r,CharacterBanUI:{sync(){}},document:{querySelectorAll:()=>[],getElementById:id=>id==='room-member-grid'?grid:null,createElement:()=>({})}};
 // Run the real UI renderer with only card appearance stubbed out.
 vm.runInNewContext(fs.readFileSync(root+'/src/ui/RoomUI.js','utf8')+';RoomUI.render.call({profileModes:new Map(),profileCard:member=>({pid:member.pid})});',context);
 return grid.children.filter(n=>n.pid).map(n=>n.pid);
}
async function test(name,fn){await fn();console.log('PASS '+name)}
(async()=>{
 await test('충격 전달/반사 패킷은 실제 Room 호스트 전달·클라이언트 수신 통과',async()=>{
  const h=harness(),received=[],sent=[];
  vm.runInContext(fs.readFileSync(root+'/src/core/ROOM_GAMEPLAY_PACKET_TYPES.js','utf8'),h.sandbox);
  vm.runInContext('const ROOM_CHAT_PACKET_TYPES=new Set();',h.sandbox);
  h.sandbox.OnlineDuelService={receive:(pid,p)=>received.push([pid,p.type])};h.r.sendToPeers=p=>sent.push(p);h.r.isHost=true;
  for(const type of ['duel-projectile-relay','duel-projectile-redirect','duel-projectile-impact-confirmed'])assert.equal(h.r.receiveGameplay('P2',{type,sourcePid:'P2'}),true);
  assert.equal(received.length,3);assert.equal(sent.length,3);
  h.r.isHost=false;for(const type of ['duel-projectile-relay','duel-projectile-redirect','duel-projectile-impact-confirmed'])assert.equal(h.r.handleClientPacket({type,sourcePid:'P1'}),true);
  assert.equal(received.length,6);
 });

 await test('복제 탭의 sessionStorage가 같아도 창별 세션·같은 창 재연결 키 유지',async()=>{
  const source=fs.readFileSync(root+'/src/core/RoomIdentityService.js','utf8')+';globalThis.identity=RoomIdentityService;';let sequence=0;const store=new Map([['duels3.room.sessionIdentity.v1','copied-session']]);
  const shared={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
  const page=()=>{const context={Date,Math,sessionStorage:shared,localStorage:shared,crypto:{randomUUID:()=>`page-${++sequence}`}};vm.runInNewContext(source,context);return context.identity};
  const a=page(),b=page();assert.notEqual(a.key(),b.key());assert.equal(a.key(),a.key());assert.equal(a.deviceKey(),b.deviceKey());assert.notEqual(a.profileKey({isGuest:true}),b.profileKey({isGuest:true}));assert.equal(a.profileKey({accountId:'same'}),b.profileKey({accountId:'same'}));
 });
 await test('같은 계정/기기여도 다른 창의 세션은 독립 참가·중복 연결만 거절',async()=>{
  const h=harness();await h.r.host();h.peers[0].ready();const profile={accountId:'same',isGuest:false};h.r.members.get('P1').profile=profile;
  const add=key=>{const c=new h.Channel();c.ready();h.r.bindHostConnection(c);c.emit('data',{type:'hello',protocol:55,code:h.r.code,profile,sessionKey:key,deviceKey:'device',identityKey:'account:same'});return c};
  assert.equal(add('tab-a').sent[0].pid,'P2');assert.equal(add('tab-b').sent[0].pid,'P3');assert.equal(h.r.members.size,3);assert.equal(add('tab-a').sent[0].reason,'duplicate');assert.deepEqual(displayPids(h),['P1','P2','P3']);
 });
 await test('번호 확보 전 권한 없음 / 중복 생성 차단 / 충돌 번호 재시도',async()=>{const h=harness();await h.r.host();assert.equal(h.r.isHost,false);assert.equal(h.r.code,'');await h.r.host();assert.equal(h.peers.length,1);const old=h.peers[0];old.emit('error',{type:'unavailable-id'});assert.equal(h.peers.length,2);old.ready();assert.equal(h.r.isHost,false);h.peers[1].ready();assert.equal(h.r.isHost,true);assert.match(h.r.code,/^[1-9]\d{3}$/);assert.match(h.peers[1].id,/^duels3-room-v55-/)});
 await test('취소 후 늦은 모듈 로딩 / open / data 무시',async()=>{const h=harness();let resolve;h.sandbox.PeerRuntime.ensure=()=>new Promise(r=>resolve=r);const task=h.r.host();h.r.reset();resolve();await task;assert.equal(h.peers.length,0);h.sandbox.PeerRuntime.ensure=()=>Promise.resolve();await h.r.join('1234');const p=h.peers[0];h.r.reset();p.ready();assert.equal(p.channels.length,0);assert.equal(h.r.localPid,null)});
 await test('생성 시간 초과는 자원 정리 후 재시도 가능',async()=>{const h=harness();await h.r.host();h.tick(12000);assert.equal(h.r.peer,null);assert.equal(h.r.code,'');assert.equal(h.timers.size,0);await h.r.host();h.peers.at(-1).ready();assert.equal(h.r.isHost,true)});
 await test('참가 승인 / 6명 제한 / 중복 세션 / 버전 / 승인 없는 채널 정리',async()=>{const h=harness();await h.r.host();h.peers[0].ready();const hello=(key,extra={})=>({type:'hello',protocol:55,code:h.r.code,profile:{},sessionKey:key,...extra});const add=packet=>{const c=new h.Channel();c.ready();h.r.bindHostConnection(c);c.emit('data',packet);return c};for(let i=2;i<=6;i++){const c=add(hello('session-'+i));assert.equal(c.sent[0].type,'room-assign')};assert.equal(h.r.members.size,6);const full=add(hello('seven'));assert.equal(full.sent[0].type,'room-full');const dup=add(hello('session-2'));assert.equal(dup.sent[0].reason,'duplicate');const bad=add(hello('bad',{protocol:54}));assert.equal(bad.sent[0].reason,'version');bad.emit('data',hello('now-valid'));assert.equal(h.r.members.size,6);const quiet=new h.Channel();quiet.ready();h.r.bindHostConnection(quiet);h.tick(10000);assert.equal(quiet.closes,1);assert.equal(h.r.members.size,6)});
 await test('잘못된 승계는 신규 참가자로 등록하지 않음 / 준비 변경 phase 제한',async()=>{const h=harness();await h.r.host();h.peers[0].ready();const c=new h.Channel();c.ready();h.r.bindHostConnection(c);c.emit('data',{type:'hello',protocol:55,code:h.r.code,roomInstance:h.r.roomInstance,profile:{},sessionKey:'x',migration:true,migrationEpoch:0,desiredPid:'P2'});assert.equal(c.sent[0].reason,'migration');assert.equal(h.r.members.size,1);const good=new h.Channel();good.ready();h.r.bindHostConnection(good);good.emit('data',{type:'hello',protocol:55,code:h.r.code,profile:{},sessionKey:'x'});h.r.duelPhase='playing';good.emit('data',{type:'ready',ready:true});good.emit('data',{type:'team-request',team:'green'});assert.equal(h.r.members.get('P2').ready,false);assert.notEqual(h.r.members.get('P2').team,'green')});
 await test('클라이언트 실패는 close/error/timeout 중 한 번만 처리',async()=>{const h=harness();await h.r.join('1234');h.peers[0].ready();const c=new h.Channel();let failures=0;h.r.attachClientConnection(c,{onFailure:()=>failures++});c.emit('error',{});c.emit('close');h.tick(10000);assert.equal(failures,1)});
 await test('이전 소켓 data/close가 새 연결에 영향 없음',async()=>{const h=harness();await h.r.join('1234');h.peers[0].ready();const old=h.peers[0].channels[0],fresh=new h.Channel();h.r.attachClientConnection(fresh);old.emit('data',{type:'room-assign',pid:'P4',state:{}});old.emit('close');assert.equal(h.r.hostConnection,fresh);assert.equal(h.r.localPid,null);h.r.reset();fresh.emit('data',{type:'room-assign'});assert.equal(h.r.localPid,null);assert.equal(h.timers.size,0)});
 await test('신호 서버 재연결은 살아 있는 방을 초기화하지 않음',async()=>{const h=harness();await h.r.host();const p=h.peers[0];p.ready();p.disconnected=true;p.emit('disconnected');h.tick(1000);assert.equal(p.reconnections,1);assert.equal(h.r.isHost,true);assert.equal(h.r.peer,p)});
 await test('실제 참가 승인 후 상태 적용 / 잘못된 방 응답 무시',async()=>{const h=harness();await h.r.join('1234');h.peers[0].ready();const c=h.peers[0].channels[0];c.ready();assert.equal(c.sent[0].protocol,55);const member=h.r.createMember('P2',{}, {sessionKey:h.r.localSessionKey});const state={...h.r.snapshot(),code:'1234',roomInstance:'real-room',protocol:55,members:[member]};c.emit('data',{type:'room-assign',pid:'P2',state:{...state,code:'9999'}});assert.equal(h.r.localPid,null);c.emit('data',{type:'room-assign',pid:'P2',state});assert.equal(h.r.localPid,'P2');assert.equal(h.r.roomInstance,'real-room');assert.equal(h.timers.size,1);c.emit('data',{type:'room-state',...state,roomInstance:'wrong-room',currentRound:8});assert.equal(h.r.currentRound,1)});
 await test('승계 재접속 승인에 기존 PID·세션·방 인스턴스 모두 필요',async()=>{const h=harness();await h.r.join('1234');h.peers[0].ready();h.r.localPid='P2';h.r.roomInstance='same-room';h.r._migrationEpoch=2;const c=new h.Channel();let accepted=0;h.r.attachClientConnection(c,{migration:true,desiredPid:'P2',onAccepted:()=>accepted++});const member=h.r.createMember('P2',{}, {sessionKey:h.r.localSessionKey});const state={...h.r.snapshot(),members:[member]};c.emit('data',{type:'room-assign',pid:'P2',migration:true,state:{...state,roomInstance:'different'}});assert.equal(accepted,0);c.emit('data',{type:'room-assign',pid:'P2',migration:true,state});assert.equal(accepted,1);h.r.duelPhase='playing';c.emit('close');assert.equal(h.r._migrationEpoch,2)});
 await test('승계 번호 확보 전 권한 없음 / 같은 코드·PID·점수 유지',async()=>{const h=harness();await h.r.join('1234');h.peers[0].ready();h.r.localPid='P2';h.r.roomInstance='match-room';h.r.members.set('P2',h.r.createMember('P2',{}, {sessionKey:h.r.localSessionKey}));h.r.roundScores.set('P2',3);h.r._migrationEpoch=1;h.t.migrate(h.r,0,1);h.tick(250);const p=h.peers.at(-1);assert.equal(h.r.isHost,false);assert.equal(p.id,'duels3-room-v55-1234');p.ready();assert.equal(h.r.isHost,true);assert.equal(h.r.localPid,'P2');assert.equal(h.r.code,'1234');assert.equal(h.r.roundScores.get('P2'),3);assert.equal(h.r.roomInstance,'match-room');assert.equal(h.t.state,'connected');assert.equal(h.timers.size,0)});
 await test('4인 실제 핸드셰이크와 호스트 이탈 후 두 클라이언트 기존 PID 재접속',async()=>{
   const host=harness('host'),clients=[harness('a'),harness('b'),harness('c')];host.r.broadcast=host.broadcast;await host.r.host();host.peers[0].ready();
   const wire=(server,client)=>{const cp=client.peers.at(-1),out=cp.channels.at(-1),incoming=new server.Channel();out.send=p=>{out.sent.push(p);incoming.emit('data',structuredClone(p))};incoming.send=p=>{incoming.sent.push(p);out.emit('data',structuredClone(p))};incoming.ready();server.r.bindHostConnection(incoming);out.ready();return [out,incoming]};
   const wires=[];for(const client of clients){await client.r.join(host.r.code);client.peers[0].ready();wires.push(wire(host,client))}
   assert.equal(host.r.members.size,4);for(const client of clients)assert.equal(client.r.members.size,4);
   assert.deepEqual(displayPids(host),['P1','P2','P3','P4']);
   for(const client of clients)assert.deepEqual(displayPids(client),['P1','P2','P3','P4']);
   for(const h of [host,...clients])h.r.duelPhase='playing';
   const code=host.r.code,instance=host.r.roomInstance;host.r.reset();for(const [out] of wires)out.close();
   const winner=clients[0];winner.r.broadcast=winner.broadcast;
   winner.r.resumeDelegatedHostPhase=winner.resumeDelegatedHostPhase;
   winner.tick(250);winner.peers.at(-1).ready();assert.equal(winner.r.isHost,true);
   assert.equal(winner.r.duelPhase,'playing');
   assert.notEqual(vm.runInContext('DuelSimulationClock.pausedAt',winner.sandbox),null);
   for(const client of clients.slice(1)){client.tick(250);const channels=wire(winner,client);assert.equal(channels[1].sent[0].migration,true);assert.equal(client.r.roomInstance,instance);assert.equal(client.r.code,code);assert.equal(client.t.state,'connected')}
   assert.equal(winner.r.localPid,'P2');assert.equal(clients[1].r.localPid,'P3');assert.equal(clients[2].r.localPid,'P4');assert.equal(winner.r.members.size,3);
   assert.deepEqual(displayPids(winner),['P2','P3','P4']);
   // The successor remains paused until the surviving peers acknowledge it.
   for(const h of clients)assert.notEqual(vm.runInContext('DuelSimulationClock.pausedAt',h.sandbox),null);
   for(const h of clients)h.tick(749);
   for(const h of clients)assert.notEqual(vm.runInContext('DuelSimulationClock.pausedAt',h.sandbox),null);
   for(const h of clients)h.tick(2);
   for(const h of clients)assert.equal(vm.runInContext('DuelSimulationClock.pausedAt',h.sandbox),null);
   // The former host gets the empty P1 identity, but appears last after rejoining.
   winner.r.duelPhase='room';
   await host.r.join(code);host.peers.at(-1).ready();wire(winner,host);
   assert.equal(host.r.localPid,'P1');assert.equal(winner.r.members.get('P1').host,false);
   for(const h of [winner,host,...clients.slice(1)])assert.deepEqual(displayPids(h),['P2','P3','P4','P1'],h.r.localPid+' '+JSON.stringify([...winner.r.connections].map(([p,c])=>[p,c.open])));
 });
 await test('입장 순서 기본값·null은 새 순서 / 방장 명시 0 보존',async()=>{const h=harness();const host=h.r.createMember('P1',{}, {joinOrder:0});h.r.members.set('P1',host);assert.equal(host.joinOrder,0);const a=h.r.createMember('P2',{});h.r.members.set('P2',a);const b=h.r.createMember('P3',{}, {joinOrder:null});assert.equal(a.joinOrder,1);assert.equal(b.joinOrder,2);for(const value of ['',false,-1,Infinity,NaN])assert(h.r.createMember('P4',{}, {joinOrder:value}).joinOrder>2)});
 await test('중간 참가자 이탈·재입장은 마지막 카드 / 빈 슬롯은 뒤',async()=>{const h=harness();await h.r.host();h.peers[0].ready();const add=key=>{const c=new h.Channel();c.ready();h.r.bindHostConnection(c);c.emit('data',{type:'hello',protocol:55,code:h.r.code,profile:{},sessionKey:key});return c};const a=add('a');add('b');assert.deepEqual(displayPids(h),['P1','P2','P3']);a.close();assert.deepEqual(displayPids(h),['P1','P3']);add('a');assert.deepEqual(displayPids(h),['P1','P3','P2']);assert.equal(h.r.members.get('P2').joinOrder,3)});
 await test('마지막 참가자가 떠난 뒤 snapshot·승계에도 입장 순번 유지',async()=>{const source=harness();for(let i=1;i<=4;i++)source.r.members.set('P'+i,source.r.createMember('P'+i,{}, {joinOrder:i-1}));source.r.members.delete('P4');const next=harness();next.r.acceptState(source.r.snapshot());assert.equal(next.r._joinSequence,3);assert.equal(next.r.createMember('P4',{}).joinOrder,4);const fallback=harness();const state=source.r.snapshot();delete state.joinSequence;fallback.r.acceptState(state);assert.equal(fallback.r.createMember('P4',{}).joinOrder,3)});
 await test('PeerJS CDN 실패·제한 시간 후 로더 재시도',async()=>{const h=harness();const scripts=[];h.sandbox.window.Peer=undefined;h.sandbox.document={createElement:()=>({remove(){this.removed=true}}),head:{appendChild:s=>scripts.push(s)}};vm.runInContext(fs.readFileSync(root+'/src/core/PeerRuntime.js','utf8')+';globalThis.loader=PeerRuntime;',h.sandbox);const pending=h.sandbox.loader.ensure();const result=pending.catch(e=>e);assert.equal(h.sandbox.loader.ensure(),pending);scripts[0].onerror();h.tick(10000);assert.match((await result).message,/네트워크/);assert.equal(h.sandbox.loader.loading,null);const retry=h.sandbox.loader.ensure();h.sandbox.window.Peer=function(){};scripts.at(-1).onload();await retry;assert.equal(h.sandbox.loader.loading,null);assert.equal(h.timers.size,0)});
 await test('승계 무응답은 제한 시간 후 종료 / 취소 후 재시도 없음',async()=>{const h=harness();await h.r.join('1234');h.peers[0].ready();h.r.localPid='P2';h.r._migrationEpoch=1;h.t.migrate(h.r,0,1);h.tick(45000);assert.equal(h.r.peer,null);assert.equal(h.timers.size,0);const count=h.peers.length;h.tick(60000);assert.equal(h.peers.length,count)});
 await test('명시적 퇴장과 응답없는 채널 정리·살아있는 응답은 유지·이전세대는 무시',async()=>{const h=harness(),c=new h.Channel();c.ready();let lost=0;h.t.watchChannel(c,()=>true,()=>lost++);h.tick(5000);assert.equal(c.sent.at(-1).type,'room-ping');c.emit('data',{type:'room-ping'});assert.equal(c.sent.at(-1).type,'room-pong');for(let i=0;i<5;i++){h.tick(60000);c.emit('data',{type:'room-pong'})}assert.equal(lost,0);c.emit('data',{type:'room-leave'});assert.equal(lost,1);c.emit('close');h.tick(100000);assert.equal(lost,1);const dead=new h.Channel();dead.ready();h.t.watchChannel(dead,()=>true,()=>lost++);h.tick(95000);assert.equal(lost,2);const old=new h.Channel();old.ready();h.t.watchChannel(old,()=>false,()=>lost++);h.tick(100000);assert.equal(lost,2);assert.equal(h.timers.size,0)});
 await test('경기 응답 제한 10초 / 네이티브 채널 종료를 즉시 한 번 처리',async()=>{
  const h=harness(),silent=new h.Channel(),closed=new h.Channel();
  let lost=0;silent.ready();
  h.t.watchChannel(silent,()=>true,()=>lost++,()=>true);
  h.tick(9999);assert.equal(lost,0);
  h.tick(1);assert.equal(lost,1);
  const listeners=new Map();
  closed.dataChannel={readyState:'open',addEventListener:(event,handler)=>listeners.set(event,handler),
    removeEventListener:event=>listeners.delete(event)};
  closed.ready();h.t.watchChannel(closed,()=>true,()=>lost++,()=>true);
  listeners.get('close')();closed.emit('close');
  assert.equal(lost,2);assert.equal(h.timers.size,0);
 });
 await test('호스트 실제 핸들러는 close 누락에도 room-leave로 roster정리',async()=>{const h=harness();await h.r.host();h.peers[0].ready();const c=new h.Channel();c.ready();h.r.bindHostConnection(c);c.emit('data',{type:'hello',protocol:55,code:h.r.code,profile:{},sessionKey:'depart'});assert.equal(h.r.members.has('P2'),true);c.emit('data',{type:'room-leave'});assert.equal(h.r.members.has('P2'),false);assert.equal(h.r.connections.has('P2'),false)});
 await test('승계 후 돌아오지 않은 멤버만 정리',async()=>{
   const h=harness();h.r.isHost=true;h.r.localPid='P2';h.r.duelPhase='playing';
   for(const pid of ['P2','P3','P4'])h.r.members.set(pid,h.r.createMember(pid,{}));
   h.r.activeMatchPids=new Set(['P2','P3','P4']);
   h.r.reconcileMigratedConnections();
   h.tick(1000);
   const connected=new h.Channel();connected.ready();h.r.connections.set('P3',connected);
   h.r.reconcileMigratedConnections();
   h.tick(11000);
   assert.deepEqual([...h.r.members.keys()],['P2','P3']);
   assert.equal(h.r._migrationReconnectTimer,0);
 });
 await test('비방장 공격자의 확정은 중계하고 남의 확정은 거부',async()=>{
   const h=harness(),forwarded=[];
   vm.runInContext(fs.readFileSync(root+'/src/core/ROOM_GAMEPLAY_PACKET_TYPES.js','utf8'),h.sandbox);
   vm.runInContext('const ROOM_CHAT_PACKET_TYPES=new Set();',h.sandbox);
   h.r.isHost=true; h.r.sendToPeers=packet=>forwarded.push(packet);
   const channel=new h.Channel();channel.ready();
   channel._duelsClockSample={at:0,offset:25};h.r.connections.set('P2',channel);
   const packet={type:'duel-direct-projectile-commit',projectileOwnerPid:'P2',sentAt:150};
   assert.equal(h.r.receiveGameplay('P3',packet),false);
   assert.equal(h.r.receiveGameplay('P2',packet),true);
   assert.equal(forwarded.length,1);
   assert.equal(forwarded[0].hostContactSentAt,125);
 });
 await test('대기실 방장 나가기 승계 통지, 기존 연결은 전송 뒤 정리',async()=>{
   const h=harness();await h.r.host();h.peers[0].ready();
   const connection=new h.Channel();connection.ready();h.r.connections.set('P2',connection);
   const peer=h.r.peer;
   assert.equal(h.r.leave(),true);
   assert.deepEqual(connection.sent.map(packet=>packet.type),['room-leave']);
   assert.equal(h.r.localPid,null);assert.equal(connection.open,true);
   h.tick(200);
   assert.equal(connection.open,false);assert.equal(peer.destroyed,true);
 });
 await test('경기 중 방장 나가기 패킷이 채널 정리 전에 전송됨',async()=>{
   const h=harness();await h.r.host();h.peers[0].ready();h.r.duelPhase='playing';
   const connection=new h.Channel();connection.ready();h.r.connections.set('P2',connection);
   const peer=h.r.peer;
   h.r.leave();
   assert.deepEqual(connection.sent.map(packet=>packet.type),['room-leave']);
   assert.equal(connection.open,true);
   h.tick(200);
   assert.equal(connection.open,false);assert.equal(peer.destroyed,true);
 });
 await test('대기실 방장 이탈 뒤 기존 방 코드·팀·준비·설정 유지',async()=>{
   for(const failure of ['notice','close','silent']){
     const h=harness();await h.r.join('1234');h.peers[0].ready();
     const connection=h.peers[0].channels[0];connection.ready();
     const former=h.r.createMember('P1',{}, {host:true,joinOrder:0});
     const member=h.r.createMember('P2',{}, {sessionKey:h.r.localSessionKey,team:'blue',joinOrder:1});
     const other=h.r.createMember('P3',{}, {team:'red',joinOrder:2,sessionKey:'remaining'});
     other.ready=true;
     connection.emit('data',{type:'room-assign',pid:'P2',state:{
       ...h.r.snapshot(),roomInstance:'lobby',members:[former,member,other],
       settings:{...h.r.settings,gameMode:'tag'}
     }});
     if(failure==='notice')connection.emit('data',{type:'room-leave'});
     else if(failure==='close')connection.close();
     else h.tick(10000);
     assert.equal(h.t.state,'migrating');
     assert.match(h.ui.at(-2)[1],/새 방장/);
     h.tick(250);h.peers.at(-1).ready();
     assert.equal(h.r.localPid,'P2');assert.equal(h.r.isHost,true);
     assert.equal(h.r.code,'1234');assert.equal(h.r.roomInstance,'lobby');
     assert.equal(h.r.duelPhase,'room');assert.equal(h.r.settings.gameMode,'tag');
     assert.equal(h.r.members.has('P1'),false);
     assert.equal(h.r.members.get('P3').team,'red');
     assert.equal(h.r.members.get('P3').ready,true);
     assert.match(h.r.startBlockReason(),/재연결/);
     const incoming=new h.Channel();incoming.ready();h.r.bindHostConnection(incoming);
     incoming.emit('data',{type:'hello',protocol:h.t.protocol,code:h.r.code,
       migration:true,migrationEpoch:h.r._migrationEpoch,roomInstance:h.r.roomInstance,
       desiredPid:'P3',sessionKey:'remaining',profile:{}});
     assert.equal(incoming.sent[0].pid,'P3');
     assert.equal(incoming.sent[0].state.settings.gameMode,'tag');
     assert.equal(h.r._migrationReconnectTimer,0);
     assert.equal(vm.runInContext('DuelSimulationClock.pausedAt',h.sandbox),null);
   }
 });
 await test('전원 동기화 후에만 동시 재개 및 정지 시간 제외',async()=>{
   const [host,guest,late]=['P1','P2','P3'].map(pid=>{
     const h=harness(pid);h.r.localPid=pid;h.r.duelPhase='playing';h.r.roundToken=9;
     for(const id of ['P1','P2','P3'])h.r.members.set(id,h.r.createMember(id,{}));
     h.r.activeMatchPids=new Set(['P1','P2','P3']);return h;
   });
   host.r.isHost=true;
   const sent=[];
   host.r.sendToPeers=packet=>sent.push(packet);
   for(const h of [guest,late]){
     h.r.hostConnection={_duelsClockSample:{offset:0}};
     h.r.sendGameplay=packet=>host.r.receiveGameplay(h.r.localPid,packet);
   }
   host.r.beginCombatPause();
   guest.r.handleClientPacket(sent[0]);
   for(const h of [host,guest,late])h.tick(3000);
   assert.equal(sent.length,1);
   assert.equal(vm.runInContext('performance.now()',host.sandbox),0);
   assert.equal(vm.runInContext('performance.now()',guest.sandbox),0);
   assert.equal(host.r.receiveCombatPauseReady('P3',{id:'old',roundToken:9}),false);
   late.r.handleClientPacket(sent[0]);
   assert.equal(sent[1].type,'duel-combat-resume');
   for(const h of [guest,late])h.r.handleClientPacket(sent[1]);
   for(const h of [host,guest,late])h.tick(749);
   for(const h of [host,guest,late])assert.notEqual(vm.runInContext('DuelSimulationClock.pausedAt',h.sandbox),null);
   for(const h of [host,guest,late])h.tick(2);
   for(const h of [host,guest,late])assert.equal(vm.runInContext('DuelSimulationClock.pausedAt',h.sandbox),null);
   assert.equal(vm.runInContext('performance.now()',host.sandbox),1);
   assert.equal(vm.runInContext('performance.now()',guest.sandbox),1);
 });
 await test('승계 중 미복귀 인원을 제외해도 기존 확인을 보존하고 동시 재개',async()=>{
   const h=harness();h.r.isHost=true;h.r.localPid='P2';h.r.duelPhase='playing';h.r.roundToken=3;
   for(const pid of ['P2','P3','P4'])h.r.members.set(pid,h.r.createMember(pid,{}));
   h.r.activeMatchPids=new Set(['P2','P3','P4']);
   const sent=[];h.r.sendToPeers=p=>sent.push(p);
   const connected=new h.Channel();connected.ready();h.r.connections.set('P3',connected);
   h.r.reconcileMigratedConnections();h.r.beginCombatPause();
   h.r.receiveCombatPauseReady('P3',sent[0]);
   h.tick(12000);
   assert.deepEqual(sent.map(p=>p.type),['duel-combat-pause','duel-combat-resume']);
   h.tick(750);
   assert.equal(vm.runInContext('DuelSimulationClock.pausedAt',h.sandbox),null);
 });
 await test('동기화 실패는 수신 시각과 시계가 다른 접속자도 동일한 목표 시각에 종료',async()=>{
   const host=harness(),guest=harness();
   for(const h of [host,guest]){
     h.r.duelPhase='playing';h.r.roundToken=3;
     for(const pid of ['P1','P2'])h.r.members.set(pid,h.r.createMember(pid,{}));
     h.r.activeMatchPids=new Set(['P1','P2']);
   }
   host.r.localPid='P1';host.r.isHost=true;guest.r.localPid='P2';
   guest.tick(5000);guest.r.hostConnection={_duelsClockSample:{offset:-5000}};
   const sent=[];host.r.sendToPeers=p=>sent.push(p);
   let hostEnded=false,guestEnded=false;
   host.r.abortMatchToRoom=()=>{hostEnded=true};
   guest.sandbox.OnlineDuelService={returnToRoomAfterMatch(){guestEnded=true}};
   host.r.beginCombatPause();guest.r.handleClientPacket(sent[0]);
   host.tick(16000);guest.tick(16120);
   guest.r.handleClientPacket(sent[1]);guest.r.handleClientPacket(sent[0]);
   host.tick(749);guest.tick(629);
   assert.equal(hostEnded,false);assert.equal(guestEnded,false);
   host.tick(1);guest.tick(1);
   assert.equal(hostEnded,true);assert.equal(guestEnded,true);
 });
 await test('명시적 방장 퇴장 시 승계 실패도 공통 마감에 종료',async()=>{
   for(const delay of [0,270]){
     const h=harness();h.r.code='1234';h.r.localPid='P2';h.r._migrationEpoch=1;
     h.tick(delay);h.t.migrate(h.r,0,1,45000);
     h.tick(44999-delay);assert.equal(h.t.state,'migrating');
     h.tick(1);assert.equal(h.t.state,'failed');
   }
 });
 await test('일시정지 동기화 실패는 진행 재개 대신 경기 중단',async()=>{
   const h=harness();h.r.localPid='P1';h.r.isHost=true;h.r.duelPhase='playing';h.r.roundToken=9;
   for(const id of ['P1','P2'])h.r.members.set(id,h.r.createMember(id,{}));
   h.r.activeMatchPids=new Set(['P1','P2']);
   let reason='';
   h.r.abortMatchToRoom=text=>{reason=text;h.r.clearCombatPause()};
   h.r.beginCombatPause();
   h.tick(16750);
   assert.match(reason,/동기화/);
   assert.equal(vm.runInContext('DuelSimulationClock.pausedAt',h.sandbox),null);
 });
})().catch(e=>{console.error(e);process.exitCode=1});
