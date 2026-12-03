const assert=require('node:assert/strict');
const {run,c}=require('./support/runtime-harness.cjs');
c.queueMicrotask=()=>{};
run("RoomService.localPid='P1';AccountState.current={characterRecords:{bell:1200}};RoomService.members=new Map([['P1',{profile:{characterRecords:{bell:1}}}],['P2',{profile:{characterRecords:{bell:3400}}}]]);");
const points=[1200,3400];
for(const [i,pid] of ['P1','P2'].entries()){
  assert.match(run(`OnlineDuelService.createBetweenResultCharacterCard('bell','label','','${pid}').children[0].innerHTML`),new RegExp('RECORD.* · '+points[i]+'<'));
}
run("OnlineDuelService.showStartAugment({gameMode:'normal',selections:{P1:'bell',P2:'bell'}})");
for(const [i,html] of run("[...document.getElementById('start-aug-char-row').children].map(x=>x.innerHTML)").entries()){
  assert.match(html,new RegExp('RECORD.* · '+points[i]+'<'));
}
assert.equal(run("GAME_DATA.characters.gae.tooltipSkills.find(x=>x.name==='/fix').text"),'체력을 회복하며 재생 부여');
console.log('PASS preparation tooltips use the card owner record; FIX copy');
