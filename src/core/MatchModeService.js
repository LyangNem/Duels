

const MatchModeService=Object.freeze({
  DUEL:'duel',
  FFA:'ffa',
  TEAM:'team',
  TEAM3:'team3',
  participants(members){
    return [
      ...(members?.values?.()||members||[])
    ].filter(member=>
      member&&
      !member.spectator&&
      member.departed!==true&&
      member.connected!==false
    );
  },
  teamCounts(members){
    const counts=new Map();

    for(const member of this.participants(members)){
      if(!member?.team)continue;

      counts.set(
        member.team,
        (counts.get(member.team)||0)+1
      );
    }

    return counts;
  },
  isExactTwoVsTwo(members){
    const list=this.participants(members);
    if(list.length!==4)return false;

    const counts=this.teamCounts(list);

    return (
      counts.size===2&&
      [...counts.values()].every(
        count=>count===2
      )
    );
  },
  resolve(members){
    const list=this.participants(members);
    const count=list.length;

    if(count<2||count>6)return null;

    if(count===2){
      const first=list[0];
      const second=list[1];

      if(
        !first?.team||
        !second?.team||
        first.team===second.team
      ){
        return null;
      }

      return this.DUEL;
    }

    if(this.isExactTwoVsTwo(list)){
      return this.TEAM;
    }

    // 팀전 전용 편성 이외에는 자유전 규칙을 사용한다.
    const counts=this.teamCounts(list);
    if(counts.size<2)return null;
    if(count===6){
      const sizes=[...counts.values()];
      if(sizes.length===2&&sizes.every(size=>size===3))return this.TEAM3;

    }

    return this.FFA;
  },
  isFfa(mode){
    return mode===this.FFA;
  },
  isTeam(mode){
    return mode===this.TEAM||mode===this.TEAM3;
  },
});