

/* 캐릭터 프로필 시각화 */
const CharacterPortraitService=Object.freeze({
  imageSource(character){
    if(!character)return '';

    const explicitKeys=[
      'profileImage',
      'portrait',
      'portraitUrl',
      'image',
      'imageUrl',
      'icon',
      'iconUrl',
      'sprite'
    ];

    for(const key of explicitKeys){
      const value=character[key];
      if(typeof value==='string'&&value.trim())return value.trim();
    }

    if(ProfileCharacterService.has(character.id)){
      return ProfileCharacterImageService.source(character.id);
    }

    return '';
  },
  async applyMasterX(node,characterId){
    const source=ProfileCharacterImageService.source(characterId,{masterX:true,layer:'foreground'});
    const image=await CharacterCardPortraitService.load(source).catch(()=>null);
    if(!image)return;
    image.alt='';
    image.draggable=false;
    node.replaceChildren(image);
    node.classList.add('has-image');
    node.classList.remove('color-only');
    node.style.background='#091018';
  },
  create(character,className='',recordPoints=0,options={}){
    const node=document.createElement('div');
    node.className=className;

    const color=character?.color||'#8292a0';
    node.style.setProperty('--profile-color',color);

    const source=this.imageSource(character);

    if(source){
      const image=document.createElement('img');
      image.src=source;
      image.alt='';
      image.draggable=false;
      image.loading='eager';

      image.addEventListener('load',()=>{
        if(image.parentNode!==node)return;
        node.classList.add('has-image');
        node.classList.remove('color-only');
        node.style.background='#091018';
      },{once:true});

      image.addEventListener('error',()=>{
        if(image.parentNode!==node)return;
        image.remove();
        node.classList.remove('has-image');
        node.classList.add('color-only');
        node.style.background=color;
      },{once:true});

      node.style.background='#091018';
      node.appendChild(image);
    }else{
      node.classList.add('color-only');
      node.style.background=color;
    }

    if(character&&!options.useDefaultArt&&CharacterRecordService.tier(recordPoints).masterLevel===10){
      this.applyMasterX(node,character.id);
    }
    return node;
  }
});