

/* 캐릭터 카드 배경 초점 */
const CharacterCardPortraitService=Object.freeze({
  cache:new Map(),
  prefetch:{plan:null,completed:new Map(),running:false},
  masterXHoverCards:new WeakSet(),
  fallback:Object.freeze({x:50,y:22}),
  async focus(source,loadedImage=null){
    if(!source)return this.fallback;
    if(this.cache.has(source))return this.cache.get(source);

    const request=this.detect(source,loadedImage).catch(()=>this.fallback);
    this.cache.set(source,request);
    return request;
  },
  async load(source,loadedImage=null,priority=null){
    if(
      loadedImage?.complete&&
      loadedImage.naturalWidth>0&&
      loadedImage.naturalHeight>0
    ){
      return loadedImage;
    }

    const image=new Image();
    image.crossOrigin='anonymous';
    image.decoding='async';
    if(priority)image.fetchPriority=priority;
    image.src=source;
    await image.decode();
    return image;
  },
  scheduleAccountArt(account){
    const state=this.prefetch;
    if(!account||account.isGuest||!DisplaySettings.state.characterCardIllustrations){
      state.plan=null;
      return false;
    }

    const characters=ProfileCharacterService.all();
    const rewards=characters.filter(({id})=>
      CharacterRecordService.masterStage(CharacterRecordService.points(id,account))?.level===10
    );
    if(!rewards.length){
      state.plan=null;
      return false;
    }

    const configured=rewards.filter(({id})=>!ProfileCharacterImageService.usesDefaultArt(account,id));
    const mainId=PlayerProfileService.normalizeMainCharacter(account);
    const plan=new Map();
    const addDefault=id=>{
      if(id)plan.set(ProfileCharacterImageService.source(id),{id,reward:false});
    };
    const addReward=({id})=>plan.set(ProfileCharacterImageService.source(id,{masterX:true}),{id,reward:true});

    addDefault(mainId);
    configured.forEach(addReward);
    characters.forEach(({id})=>addDefault(id));
    rewards.forEach(addReward);

    state.plan=plan;
    if(!state.running)void this.runAccountArtQueue();
    return true;
  },
  async runAccountArtQueue(){
    const state=this.prefetch;
    state.running=true;
    try{
      while(state.plan&&DisplaySettings.state.characterCardIllustrations){
        const next=[...state.plan].find(([source])=>!state.completed.has(source));
        if(!next)break;
        const [source,{id,reward}]=next;
        if(reward){
          const layers=['background','foreground'].map(layer=>
            ProfileCharacterImageService.source(id,{masterX:true,layer})
          );
          let layered=true;
          for(const layer of layers){
            if(!await this.prefetchPortrait(layer))layered=false;
          }
          if(layered)state.completed.set(source,true);
        }
        if(!state.completed.has(source))await this.prefetchPortrait(source);
      }
    }finally{
      state.running=false;
    }
  },
  async prefetchPortrait(source){
    const completed=this.prefetch.completed;
    if(completed.has(source))return completed.get(source);
    const loaded=await this.load(source,null,'low').then(()=>true,()=>false);
    completed.set(source,loaded);
    return loaded;
  },
  silhouetteFocus(image){
    const width=128;
    const height=160;
    const canvas=document.createElement('canvas');
    canvas.width=width;
    canvas.height=height;

    const ctx=canvas.getContext('2d',{
      alpha:true,
      willReadFrequently:true
    });
    if(!ctx)return this.fallback;

    ctx.clearRect(0,0,width,height);

    const scale=Math.min(
      width/image.naturalWidth,
      height/image.naturalHeight
    );
    const drawWidth=image.naturalWidth*scale;
    const drawHeight=image.naturalHeight*scale;
    const drawX=(width-drawWidth)*.5;
    const drawY=(height-drawHeight)*.5;
    ctx.drawImage(image,drawX,drawY,drawWidth,drawHeight);

    const pixels=ctx.getImageData(0,0,width,height).data;
    let minX=width;
    let maxX=-1;
    let minY=height;
    let maxY=-1;
    let opaqueCount=0;

    for(let y=0;y<height;y++){
      for(let x=0;x<width;x++){
        const alpha=pixels[(y*width+x)*4+3];
        if(alpha<24)continue;

        opaqueCount++;
        if(x<minX)minX=x;
        if(x>maxX)maxX=x;
        if(y<minY)minY=y;
        if(y>maxY)maxY=y;
      }
    }

    if(
      opaqueCount<80||
      maxX<minX||
      maxY<minY
    ){
      return this.fallback;
    }

    const bodyWidth=maxX-minX+1;
    const bodyHeight=maxY-minY+1;

    const headBottom=Math.min(
      maxY,
      minY+Math.max(16,Math.round(bodyHeight*.38))
    );

    let weight=0;
    let weightedX=0;
    let weightedY=0;

    for(let y=minY;y<=headBottom;y++){
      const vertical=
        1.25-
        .45*((y-minY)/Math.max(1,headBottom-minY));

      for(let x=minX;x<=maxX;x++){
        const alpha=pixels[(y*width+x)*4+3]/255;
        if(alpha<.10)continue;

        const centerBias=
          .72+
          .28*Math.max(
            0,
            1-Math.abs(
              (x-(minX+maxX)*.5)/
              Math.max(1,bodyWidth*.5)
            )
          );

        const w=alpha*vertical*centerBias;
        weight+=w;
        weightedX+=x*w;
        weightedY+=y*w;
      }
    }

    if(weight<=0)return this.fallback;

    const headX=weightedX/weight;
    const headY=weightedY/weight;

    return {
      x:Math.max(16,Math.min(84,headX/width*100)),
      y:Math.max(7,Math.min(40,headY/height*100-2))
    };
  },
  async detect(source,loadedImage=null){
    const image=await this.load(source,loadedImage);
    return this.silhouetteFocus(image);
  },
  sync(root=document){
    if(!root)return;

    if(!DisplaySettings.state.characterCardIllustrations){
      for(const background of root.querySelectorAll('.char-card-portrait-bg')){
        background.remove();
      }
      return;
    }

    for(const card of root.querySelectorAll('.char-card[data-id]')){
      if(card.querySelector(':scope > .char-card-portrait-bg'))continue;
      const character=CharacterCardDataService.get(card.dataset.id);
      if(character)this.attach(card,character);
    }
  },
  animateEntrance(root=document){
    if(
      !root||
      !DisplaySettings.state.characterCardIllustrations
    )return false;

    const cards=root.matches?.('.char-card[data-id]')
      ?[root]
      :[
        ...root.querySelectorAll(
          '.char-card[data-id]'
        )
      ];

    let animated=0;

    for(const [index,card] of cards.entries()){
      const background=card.querySelector(
        ':scope > .char-card-portrait-bg.loaded'
      );
      if(!background)continue;


      for(const animation of background.getAnimations?.()||[]){
        if(animation.id==='duels-portrait-enter'){
          animation.cancel();
        }
      }

      const animation=background.animate(
        [{opacity:0},{opacity:getComputedStyle(background).opacity}],
        {
          duration:420,
          delay:index*10,
          easing:'cubic-bezier(.2,.76,.24,1)',
          fill:'both'
        }
      );

      animation.id='duels-portrait-enter';
      animation.addEventListener(
        'finish',
        ()=>animation.cancel(),
        {once:true}
      );

      animated++;
    }

    return animated>0;
  },
  animateMasterXDrift(portrait){
    if(typeof portrait.animate!=='function')return;
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    if(motion.matches)return;
    const layers=[...portrait.children];
    const targets=layers.length
      ? [{element:layers[0],x:2,y:2},{element:layers[1],x:4,y:3}]
      : [{element:portrait,x:2,y:2}];
    const phaseX=Math.PI/3;
    const phaseY=Math.PI/2;
    // Blend waves with different periods so velocity carries through direction changes.
    const path=Array.from({length:145},(_,index)=>{
      const angle=(index%144)/144*2*Math.PI;
      return {
        x:.68*Math.sin(7*angle+phaseX)+.32*Math.sin(4*angle+phaseY),
        y:.65*Math.sin(9*angle+phaseY)+.35*Math.sin(5*angle+phaseX)
      };
    });
    for(const {element,x,y} of targets){
      const drift=element.animate(path.map(point=>({
        transform:`translate(${point.x*x}px,${point.y*y}px)`
      })),{duration:36000,iterations:Infinity,composite:'add',id:'master-x-drift'});
      // Late-loading cards join the same document timeline phase.
      drift.startTime=0;
    }
  },
  bindMasterXHover(card){
    if(this.masterXHoverCards.has(card))return;
    this.masterXHoverCards.add(card);
    const portrait=()=>card.querySelector(':scope > .master-x-portrait.loaded:not(.portrait-outgoing)');
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    card.addEventListener('pointermove',event=>{
      if(event.pointerType==='touch'||motion.matches)return;
      const background=portrait();
      if(!background)return;
      const rect=card.getBoundingClientRect();
      if(!rect.width||!rect.height)return;
      const x=Math.max(0,Math.min(1,(event.clientX-rect.left)/rect.width));
      const y=Math.max(0,Math.min(1,(event.clientY-rect.top)/rect.height));
      background.style.setProperty('--master-x-shift-x',`${(x-.5)*18}px`);
      background.style.setProperty('--master-x-shift-y',`${(y-.5)*14}px`);
    });
    card.addEventListener('pointerleave',()=>{
      const background=portrait();
      for(const property of ['shift-x','shift-y']){
        background?.style.removeProperty(`--master-x-${property}`);
      }
    });
  },
  refreshArt(card,character){
    const portraits=[...card.querySelectorAll(':scope > .char-card-portrait-bg')];
    if(!portraits.length)return;
    const previous=portraits.find(portrait=>
      portrait.classList.contains('loaded')&&!portrait.classList.contains('portrait-outgoing')
    );
    for(const portrait of portraits){
      if(portrait!==previous)portrait.remove();
    }
    for(const animation of previous?.getAnimations?.()||[]){
      if(animation.id==='portrait-art-reveal')animation.cancel();
    }
    this.attach(card,character,null,{previous});
  },
  revealArt(card,previous,next){
    previous.classList.add('portrait-outgoing');
    if(!next.animate||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
      previous.remove();
      return;
    }
    const timing={duration:320,easing:'ease-in-out',fill:'both'};
    const previousOpacity=getComputedStyle(previous).opacity;
    const nextOpacity=getComputedStyle(next).opacity;
    const flash=document.createElement('div');
    flash.className='portrait-swap-flash';
    flash.setAttribute('aria-hidden','true');
    card.append(flash);
    const incoming=next.animate(
      [{opacity:0},{opacity:nextOpacity}],
      {...timing,id:'portrait-art-reveal'}
    );
    const outgoing=previous.animate(
      [{opacity:previousOpacity},{opacity:0}],timing
    );
    const glint=flash.animate(
      [{opacity:0},{opacity:.22,offset:.32},{opacity:0}],timing
    );
    const start=document.timeline.currentTime;
    if(start!==null){
      incoming.startTime=start;
      outgoing.startTime=start;
      glint.startTime=start;
    }
    const clean=()=>{
      previous.remove();
      flash.remove();
      incoming.cancel();
    };
    incoming.finished.then(clean,clean);
  },
  attach(card,character,onReady=null,{useReward=true,previous=null}={}){
    if(
      !card||
      !character||
      !DisplaySettings.state.characterCardIllustrations||
      (!previous&&card.querySelector(':scope > .char-card-portrait-bg'))
    )return null;

    const reward=useReward&&card.dataset.aceRewardArt==='true';
    const source=ProfileCharacterImageService.source(character.id,{masterX:reward});
    if(!source)return;

    const background=document.createElement('div');
    background.className='char-card-portrait-bg';

    background.style.setProperty('--portrait-focus-x','50%');
    background.style.setProperty('--portrait-focus-y','22%');

    const image=new Image();
    image.crossOrigin='anonymous';
    image.decoding='async';

    const show=async(focusSource,focusImage)=>{
      if(!background.isConnected)return;

      const focus=await this.focus(focusSource,focusImage);
      if(!background.isConnected)return;
      const focusX=Math.max(22,Math.min(78,focus.x));
      const focusY=Math.max(10,Math.min(30,focus.y-1));
      background.style.setProperty('--portrait-focus-x',`${focusX}%`);
      background.style.setProperty('--portrait-focus-y',`${focusY}%`);

      requestAnimationFrame(()=>{
        if(!background.isConnected)return;
        const replacing=previous?.parentNode===card;
        if(replacing)background.style.transition='none';
        background.classList.add('loaded');
        if(reward){
          background.classList.add('master-x-portrait');
          this.bindMasterXHover(card);
          this.animateMasterXDrift(background);
        }
        if(replacing){
          this.revealArt(card,previous,background);
          void background.offsetWidth;
          background.style.removeProperty('transition');
        }
        onReady?.(background,card);
      });
    };
    image.addEventListener('load',()=>show(source,image),{once:true});

    image.addEventListener('error',()=>{
      if(background.parentNode!==card)return;
      background.remove();
      if(reward&&!previous)this.attach(card,character,onReady,{useReward:false});
    },{once:true});

    if(previous)previous.before(background);
    else card.prepend(background);
    const showSingle=()=>{
      if(background.parentNode!==card)return;
      background.style.backgroundImage=`url("${source}")`;
      image.src=source;
    };
    if(reward){
      const layers=['background','foreground'];
      const sources=layers.map(layer=>ProfileCharacterImageService.source(character.id,{masterX:true,layer}));
      Promise.all(sources.map(url=>this.load(url))).then(images=>{
        if(background.parentNode!==card)return;
        background.classList.add('master-x-layered');
        for(const [index,layer] of layers.entries()){
          const element=document.createElement('div');
          element.className=`master-x-layer master-x-layer-${layer}`;
          element.style.backgroundImage=`url("${sources[index]}")`;
          if(layer==='foreground'){
            element.style.setProperty('--master-x-character-mask',element.style.backgroundImage);
          }
          background.appendChild(element);
        }
        show(sources[1],images[1]);
      },showSingle);
    }else showSingle();
    return background;
  }
});