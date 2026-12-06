
'use strict';

// Keep network wall time and requestAnimationFrame timestamps independent of combat time.
const DuelSimulationClock={
  pausedAt:null,
  pausedDuration:0,
  rawNow(){return globalThis.performance.now()},
  at(raw){return (this.pausedAt??raw)-this.pausedDuration},
  pause(){if(this.pausedAt===null)this.pausedAt=this.rawNow()},
  resume(){
    if(this.pausedAt===null)return;
    this.pausedDuration+=Math.max(0,this.rawNow()-this.pausedAt);
    this.pausedAt=null;
  }
};
const performance={now:()=>DuelSimulationClock.at(DuelSimulationClock.rawNow())};
