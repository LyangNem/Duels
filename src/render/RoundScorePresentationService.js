

const RoundScorePresentationService=Object.freeze({
  pids(scores=null){
    const active=RoomService.matchPids();
    if(active.length)return active;

    return Object.keys(scores||{})
      .sort((a,b)=>a.localeCompare(b));
  },
  pip(teamColor,filled){
    const pip=document.createElement('span');
    pip.className=
      `round-score-pip${filled?' filled':''}`;
    pip.style.setProperty(
      '--score-color',
      teamColor
    );
    return pip;
  },
  side(pid,scores,winsNeeded,{reverse=false}={}){
    const side=document.createElement('div');
    side.className=
      `round-score-side${reverse?' reverse':''}`;

    const member=RoomService.members.get(pid);
    const team=
      RoomTeams[member?.team]||
      RoomTeams.red;
    const score=
      Math.max(
        0,
        Number(scores?.[pid])||0
      );

    const name=document.createElement('span');
    name.className='round-score-name';
    name.textContent=PlayerDisplayNameService.resolve(pid,member?.profile);
    name.title=name.textContent;

    const pips=document.createElement('span');
    pips.className='round-score-pips';

    for(let index=0;index<winsNeeded;index++){
      pips.appendChild(
        this.pip(
          team.color,
          index<score
        )
      );
    }

    if(reverse){
      side.append(pips,name);
    }else{
      side.append(name,pips);
    }

    return side;
  },
  row(left,right=null){
    const row=document.createElement('div');
    row.className='round-score-row';
    row.append(left);

    if(!right){
      row.classList.add('round-score-row-solo');
      return row;
    }

    const separator=document.createElement('span');
    separator.className='round-score-separator';
    separator.textContent=':';
    row.append(separator,right);
    return row;
  },
  spectatorCount(){
    let count=0;
    for(const member of RoomService.members.values()){
      if(member?.spectating===true)count++;
    }
    return count;
  },
  render(container,scores,winsRequired){
    if(!container)return false;

    const pids=this.pids(scores);
    const winsNeeded=
      Math.max(
        1,
        Math.min(
          8,
          Math.floor(Number(winsRequired))||1
        )
      );

    container.replaceChildren();

    for(let index=0;index<pids.length;index+=2){
      const left=this.side(pids[index],scores,winsNeeded);
      const rightPid=pids[index+1];
      const right=rightPid?this.side(rightPid,scores,winsNeeded,{reverse:true}):null;
      container.appendChild(this.row(left,right));
    }

    const spectatorCount=
      this.spectatorCount();

    if(spectatorCount>0){
      const badge=document.createElement('span');
      badge.className='round-score-spectators';
      badge.textContent=
        `${spectatorCount}명 관전 중`;
      container.appendChild(badge);
    }

    container.style.display=pids.length?'flex':'none';
    return true;
  }
});