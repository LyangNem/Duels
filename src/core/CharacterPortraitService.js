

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
  async applyMasterX(node,characterId,{foregroundOnly=false}={}){
    const source=layer=>ProfileCharacterImageService.source(characterId,{masterX:true,layer});
    const layerNames=foregroundOnly?['foreground']:['background','foreground'];
    const layers=await Promise.all(layerNames.map(layer=>
      CharacterCardPortraitService.load(source(layer))
    )).catch(()=>null);
    const images=layers||(foregroundOnly?null:await CharacterCardPortraitService.load(source())
      .then(image=>[image],()=>null));
    if(!images)return;
    for(const image of images){
      image.alt='';
      image.draggable=false;
    }
    node.classList.toggle('master-x-profile-layers',images.length===2);
    node.replaceChildren(...images);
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
      this.applyMasterX(node,character.id,options);
    }
    return node;
  }
});