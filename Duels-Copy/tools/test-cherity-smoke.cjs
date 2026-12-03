const assert=require('node:assert/strict');
const {run,setClock}=require('./support/runtime-harness.cjs');
for(const module of ['rmb.modules[6].field','counter.modules[2]']){
  setClock(1000);
  run(`Training.selectedCharacterId='cherity';Training.start();DebugMapService.walls=()=>[];
    var p=Training.player,t=Training.dummy;p.x=600;p.y=600;t.x=1000;t.y=600;
    InstalledAreaFieldService.activatePoint(p,p.character.attacks.${module},{x:600,y:600},{broadcast:false});
    InstalledAreaFieldService.update(1000)`);
  assert.equal(run('StealthPresentationService.active(p)'),true,module);
  setClock(1550);
  run('InstalledAreaFieldService.update(1550)');
  assert.equal(run('StealthPresentationService.state(t,p).hideWorldUi'),true);
  run('p.x=300;InstalledAreaFieldService.update(1550)');
  assert.equal(run('StealthPresentationService.active(p)'),false);
  setClock(1600);
  run('p.x=600;InstalledAreaFieldService.update(1600)');
  assert.equal(run('StealthPresentationService.active(p)'),true);
  setClock(2501);
  run('InstalledAreaFieldService.update(2501)');
  assert.equal(run('StealthPresentationService.active(p)'),false);
}
console.log('PASS Cherity smoke: enter, hide, leave, re-enter, expire');

for(const duration of ['Infinity','1800']){
  setClock(3000);
  run(`Training.selectedCharacterId='cherity';Training.start();DebugMapService.walls=()=>[];
    p=Training.player;t=Training.dummy;p.x=300;p.y=600;t.x=1000;t.y=600;
    BuffService.set(p,'stealth',1,'existing-stealth',${duration},{fadeDuration:400,revealRadius:80});
    InstalledAreaFieldService.activatePoint(p,p.character.attacks.rmb.modules[6].field,{x:600,y:600},{broadcast:false});`);
  setClock(3500);
  assert.equal(run('StealthPresentationService.state(t,p).alpha'),0);
  run('p.x=600;InstalledAreaFieldService.update(3500)');
  assert.equal(run("BuffService.live(p,'stealth').length"),2);
  assert.equal(run('StealthPresentationService.state(t,p).alpha'),0);
  run('t.x=620');
  assert.equal(run('StealthPresentationService.state(t,p).alpha'),1);
}
console.log('PASS overlapping timed or sustained stealth stays hidden on smoke entry; close detection still works');
