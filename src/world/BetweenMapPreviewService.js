


const BetweenMapPreviewService=Object.freeze({
  map(mapId){
    if(!DebugMapService.maps.length){
      DebugMapService.rebuild();
    }
    return DebugMapService.maps.find(
      map=>map?.id===String(mapId||'')
    )||null;
  },
  render(mapId){
    const wrap=document.getElementById(
      'between-next-map-preview'
    );
    const canvas=document.getElementById(
      'between-next-map-canvas'
    );
    const label=document.getElementById(
      'between-next-map-label'
    );
    if(!wrap||!canvas)return false;

    const map=this.map(mapId);
    if(!map){
      wrap.classList.remove('show');
      return false;
    }

    const width=720;
    const worldWidth=Math.max(
      1,
      Number(map.worldWidth)||1
    );
    const worldHeight=Math.max(
      1,
      Number(map.worldHeight)||1
    );
    const height=Math.max(
      1,
      Math.round(
        width*worldHeight/worldWidth
      )
    );

    const ctx=canvas.getContext('2d');
    if(!ctx)return false;

    canvas.width=width;
    canvas.height=height;
    canvas.style.setProperty('--between-map-ratio',String(width/height));

    const floor=ctx.createLinearGradient(0,0,0,height);
    floor.addColorStop(0,'#192838');
    floor.addColorStop(1,'#0d1824');
    ctx.fillStyle=floor;
    ctx.fillRect(0,0,width,height);

    const sx=width/worldWidth;
    const sy=height/worldHeight;
    const cell=Math.max(1,Number(map.tileWorldSize)||50);
    ctx.strokeStyle='#9bc9f218';
    ctx.lineWidth=1;
    ctx.beginPath();
    for(let x=cell;x<worldWidth;x+=cell){
      ctx.moveTo(x*sx,0);
      ctx.lineTo(x*sx,height);
    }
    for(let y=cell;y<worldHeight;y+=cell){
      ctx.moveTo(0,0+y*sy);
      ctx.lineTo(width,y*sy);
    }
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.rect(0,0,width,height);
    ctx.clip();
    for(const wall of map.walls||[]){
      const x=wall.x*sx;
      const y=wall.y*sy;
      const w=Math.max(1,wall.w*sx);
      const h=Math.max(1,wall.h*sy);
      ctx.fillStyle='#060c14';
      ctx.fillRect(x+2,y+3,w,h);
      ctx.fillStyle='#4c647d';
      ctx.fillRect(x,y,w,h);
      ctx.fillStyle='#8ba8c4';
      ctx.fillRect(x,y,w,Math.min(2,h));
    }
    ctx.restore();

    ctx.strokeStyle='#7292af';
    ctx.lineWidth=2;
    ctx.strokeRect(1,1,Math.max(0,width-2),Math.max(0,height-2));

    if(label){
      label.textContent=`다음 맵 · ${map.name||'알 수 없음'}`;
    }
    wrap.classList.add('show');
    return true;
  }
});