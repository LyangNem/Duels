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
