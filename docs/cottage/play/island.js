// A playable, time-compressed web scene using the published Mosslume sprite sheets.
// Coordinates are in 288 x 216 world pixels. The browser draws at an integer scale.
function createIslandGame(box, onChange) {
  const scene = box.querySelector('.island-screen');
  const canvas = scene.querySelector('canvas');
  const layer = canvas.getContext('2d', {alpha:false});
  const atlas = new Image();
  const sprites = {"walkright":[0,0,256,64],"standright":[258,0,64,64],"workerright":[324,0,256,64],"restright":[582,0,64,64],"walkup":[0,66,256,64],"standup":[258,66,64,64],"workerup":[324,66,256,64],"restup":[582,66,64,64],"walkdown":[0,132,256,64],"standdown":[258,132,64,64],"workerdown":[324,132,256,64],"restdown":[582,132,64,64],"walkleft":[0,198,256,64],"standleft":[258,198,64,64],"workerleft":[324,198,256,64],"restleft":[582,198,64,64],"chop":[0,264,384,64],"mine":[0,330,384,64],"carry":[386,330,64,64],"work":[452,330,64,64],"willow":[518,330,64,80],"young-tree":[584,330,29,33],"stump":[615,330,18,10],"rock-intact":[635,330,26,17],"rock-damaged":[663,330,26,17],"rock-cracked":[691,330,26,17],"rock-depleted":[719,330,25,8],"berry-ripe":[0,412,28,19],"berry-empty":[30,412,28,19],"fallen-branch":[60,412,20,14],"seedling":[82,412,8,8],"sapling":[92,412,18,22],"plank-floor":[112,412,32,32],"chest-closed":[146,412,24,18],"chest-open":[172,412,24,27],"cottage-closed-dark":[198,412,96,112],"cottage-open-lit":[296,412,96,112],"cottage-closed-lit":[394,412,96,112],"bed":[492,412,32,44],"woven-rug":[526,412,52,36],"chair":[580,412,20,30],"potted-plant":[602,412,13,18],"table":[617,412,42,31],"wall-lamp":[661,412,9,19],"window-lit":[672,412,11,10],"noticeboard":[685,412,48,40],"axe":[735,412,32,32],"log":[0,526,32,32],"stone":[34,526,32,32],"pickaxe":[68,526,32,32],"hammer":[102,526,32,32],"wood-wall":[136,526,32,32],"campfire":[170,526,32,32],"lantern":[204,526,32,32],"workbench":[238,526,32,32],"mushroom":[272,526,32,32],"plank":[306,526,32,32],"berry":[340,526,32,32],"walls":[374,526,96,112],"roof":[472,526,96,112],"door-open":[570,526,96,112],"door-closed":[668,526,96,112],"windows-lit":[0,640,96,112],"windows-dark":[98,640,96,112]};
  const W=288, H=216, PI=Math.PI, tau=2*PI;
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const mix=(a,b,t)=>a+(b-a)*t;
  const floor=document.createElement('canvas');
  floor.width=W;floor.height=H;
  let pen=floor.getContext('2d'),rng=37;
  const rand=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/4294967296);
  const pick=a=>a[Math.floor(rand()*a.length)];
  const rect=(x,y,w,h,c)=>{pen.fillStyle=c;pen.fillRect(Math.round(x),Math.round(y),w,h)};
  function ellipse(x,y,w,h,c){
    pen.fillStyle=c;pen.beginPath();pen.ellipse(x,y,w,h,0,0,tau);pen.fill();
  }
  function light(x,y,r,colour){
    const glow=pen.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,colour);glow.addColorStop(1,'rgba(255,173,40,0)');
    pen.fillStyle=glow;pen.fillRect(x-r,y-r,2*r,2*r);
  }
  // Sprite anchors are the bottom centre and each animation strip uses a 64px cell.
  function sprite(id,x,y,s=1,i=-1,flip=false,turn=0) {
    const [u,v,sw,h]=sprites[id], w=i<0 ? sw : 64;
    pen.save();pen.translate(Math.round(x),Math.round(y));
    if(turn)pen.rotate(turn);
    pen.scale(flip?-s:s,s);
    pen.drawImage(atlas,u+(i<0?0:i*w),v,w,h,-Math.round(w/2),i<0?-h:-52,w,h);
    pen.restore();
  }
  const shadow=(x,y,w=11,h=3)=>ellipse(x,y,w,h,'rgba(26,49,37,.35)');
  const coast=(x,y)=>{
    const a=(x-151)/141,b=(y-105)/107;
    return (1-Math.pow(a**4+b**4,.25))*110+3.5*Math.sin(x*.088+y*.097)+1.7*Math.sin(x*.181-y*.068)+3*Math.sin(y*.136);
  };
  const water=[],trees=[],flora=[];
  function terrain() {
    pen.imageSmoothingEnabled=false;
    for(let y=0;y<H;y+=3)for(let x=0;x<W;x+=3){
      const d=coast(x,y);
      const path=Math.min(Math.abs(y-149-6*Math.sin(x*.054))*.92+Math.max(0,54-x,x-226),
        Math.abs(x-153-3*Math.sin(y*.13))*.76+Math.max(0,112-y,y-188),
        Math.abs(x-221+4*Math.sin(y*.07))+Math.max(0,98-y,y-147));
      const sand=path<8+1.4*Math.sin(y*.2+x*.1)+rand()*2;
      const wave=Math.cos(x*.21+y*.14)+Math.cos(y*.32-x*.07);
      const colour=d<-12?(wave<-.8?'#0e7799':wave>.5?'#138fa9':'#1084a4'):
          d<-7?'#15acbb':d<-4?'#39c6c2':d<-1?'#a6e7cd':
          d<2?'#e1b26e':d<5?'#f9d790':d<8?'#ccae60':d<10?'#50743a':
          d<12?'#65883e':sand?(wave>.8?'#edc370':'#e6b868'):
          wave>.55?'#a8c95a':wave<-1?'#96bd50':'#a2c655';
      rect(x,y,3,3,colour);
      if(d<-3&&rand()<.082)water.push([x,y,rand()*tau]);
      if(d>13&&rand()<.46)rect(x+rand()*2,y+rand()*2,rand()>.8?2:1,1,sand?pick(['#d8a358','#fed287']):pick(['#84b547','#92bd47','#c5dc69','#89ae43']));
      if(d>15&&!sand&&rand()<.059){
        rect(x,y,1,2,'#638f39');rect(x+1,y+1,1,1,'#59823c');rect(x+2,y-1,1,2,'#7da13f');
        if(rand()<.43){const flower=pick(['#fff4b3','#f49760','#ffdb6a']);rect(x,y-1,2,1,flower);rect(x+2,y-2,1,1,flower);}
      }
    }
    for(const [x,y,s] of [[29,64,1.29],[45,42,1.35],[73,49,1.75],[102,35,1.4],[125,42,1.65],[151,34,1.22],[180,46,1.65],[212,40,1.8],[236,55,1.7],[258,66,1.58],[48,89,1.85],[22,131,1.48],[41,150,1.22],[47,187,1.4],[75,200,1.64],[111,194,1.1],[214,194,1.25],[248,177,1.8],[264,154,1.5],[259,99,1.18],[82,84,1.05]]){
      trees.push({x,y,s,kind:([48,212,248,102].includes(x)?'willow':'young-tree')});
      ellipse(x+3,y-1,14*s,5*s,'#39563444');
    }
    for(const [id,x,y,s] of [
      ['berry-ripe',71,101,.9],['berry-empty',44,119,.8],['berry-ripe',204,65,.84],
      ['berry-ripe',187,193,.98],['berry-empty',90,179,.65],['sapling',225,76,.8],
      ['rock-intact',55,120,.62],['rock-intact',224,168,.62],['rock-depleted',104,179,.72],
      ['mushroom',58,91,.38],['mushroom',65,94,.28],['mushroom',214,183,.37],
      ['fallen-branch',89,62,.72],['fallen-branch',251,129,.75],['seedling',202,83,.78],
      ['noticeboard',73,66,.73],['workbench',231,97,.94],['lantern',58,161,.53],['lantern',191,159,.54]
    ]){flora.push({id,x,y,s});shadow(x,y-1,8*s,2*s)}
    pen=layer;pen.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);pen.imageSmoothingEnabled=false;
  }
  const actor=(x,y,dir)=>({x,y,dir,moving:false,steps:0});
  let player,carpenter,t,cut,broken,build,opened,inside,night,auto,freeze,held,job,fx,after,started,worker,delay,keys,notice,ready=false,visible=false;
  let frame=0,last=0;
  const tree={x:124,y:110},rock={x:178,y:118};
  function init(demo){
    t=0;cut=broken=build=night=0;opened=inside=freeze=held=false;
    job=worker=notice=null;auto=demo;delay=.12;keys=new Set();fx=[];after=started=0;
    player=actor(68,157,'right');carpenter=actor(222,151,'left');
    if(ready){paint();updateUI();wake()}
  }
  function face(a,x,y){a.dir=Math.abs(x)>Math.abs(y)?(x>0?'right':'left'):(y>0?'down':'up')}
  function walk(a,x,y,speed,dt){
    const dx=x-a.x,dy=y-a.y,d=Math.hypot(dx,dy),delta=dt*speed;
    if(d<delta+.01){a.x=x;a.y=y;a.moving=false;return true}
    face(a,dx,dy);a.x+=dx*delta/d;a.y+=dy*delta/d;a.moving=true;a.steps+=delta;
    return false;
  }
  function say(body,msg,time=1.25){notice={body,msg,until:t+time}}
  function burst(x,y,colours,n=12){
    for(let i=0;i<n;i++)fx.push({x,y,col:pick(colours),dx:rand()*52-26,dy:-rand()*43-11,life:.29+rand()*.36});
  }
  const chips=['#6c421b','#edb567','#f7e1a4','#fee776'],pebbles=['#dedcbd','#94949c','#515165'];
  function nextJob(){
    if(cut<2)return 'tree';
    if(broken<2)return 'rock';
    if(!opened)return 'chest';
    if(build<65)return 'pause';
    return inside?'out':'in';
  }
  function doJob(kind,x,y) {
    if(kind==='pause'){if(opened&&build<65)held=!held;return}
    if(kind==='move'){
      if(inside){x=clamp(x,125,184);y=clamp(y,105,131)}
      else {
        x=clamp(x,40,244);y=clamp(y,69,177);
        if(opened&&x>103&&x<202)y=Math.max(y,150);
      }
    }else if(kind==='tree'){if(cut===2)return;x=100;y=111}
    else if(kind==='rock'){if(broken===2)return;x=155;y=118}
    else if(kind==='chest'){
      if(opened)return;
      if(cut<2||broken<2){say(player,'先把地基清出来');return}
      x=207;y=120;
    }else if(kind==='in'){if(build<65||inside)return;x=154;y=144}
    else if(kind==='out'){if(!inside)return;x=154;y=136}
    else return;
    if(job?.kind===kind&&kind!=='move')return;
    job={kind,x,y,elapsed:0,here:false};
  }
  function play(dt){
    t+=dt;delay-=dt;
    player.moving=carpenter.moving=false;
    if(notice&&notice.until<t)notice=null;
    if(auto&&!job&&delay<=0&&(!opened||build===65)){
      if(inside){init(true);return}
      doJob(nextJob());
    }
    if(keys.size){
      const dx=Number(keys.has('right'))-Number(keys.has('left')),dy=Number(keys.has('down'))-Number(keys.has('up'));
      if(dx||dy)doJob('move',player.x+dx*7,player.y+dy*7);
    }
    if(job){
      const a=job;
      // Once work starts the player walks around the building footprint.
      const cross=opened&&!inside&&player.y<150&&((player.x>=202&&a.x<202)||(player.x<=103&&a.x>103));
      if(cross)walk(player,player.x,150,74,dt);
      else if(opened&&!inside&&a.kind==='move'&&a.y<147&&((a.x<=103&&player.x>103)||(a.x>=202&&player.x<202))){
        walk(player,a.x,150,74,dt);
      }
      else if(!a.here)a.here=walk(player,a.x,a.y,74,dt);
      if(a.here){
        const old=a.elapsed;a.elapsed+=dt;
        if(['tree','rock'].includes(a.kind)){
          player.dir='right';
          const isTree=a.kind==='tree',ob=isTree?tree:rock;
          for(const hit of [.36,.98]){
            if(old<hit&&a.elapsed>=hit){
              if(isTree)cut=Math.min(cut+1,2);else broken=Math.min(broken+1,2);
              burst(ob.x-4,ob.y-7,isTree?chips:pebbles);
              if((isTree?cut:broken)===2){
                if(isTree)after=t;else started=t;
              }
            }
          }
          if(a.elapsed>=1.4){job=null;delay=.38;player.dir='down'}
        }else if(a.kind==='chest'){
          player.dir='right';opened=true;worker={phase:'collect',elapsed:0};
          say(carpenter,'建材齐了，我来搭！',1.25);job=null;doJob('move',118,156);
        }else if(a.kind==='in'){
          player.dir='up';
          if(a.elapsed>.4){inside=true;player.x=154;player.y=129;job=null;delay=2.15;doJob('move',166,115);say(player,'我们的第一间木屋！',2.1)}
        }else if(a.kind==='out'){
          inside=false;player.dir='down';player.y=149;job=null;
        }else job=null;
      }
    }
    if(!worker&&!inside){
      const x=219+15*Math.cos(t*1.45),y=144+9*Math.sin(t*1.45);
      walk(carpenter,x,y,26,dt);
    }
    if(worker&&!held){
      worker.elapsed+=dt;
      if(worker.phase==='collect'){
        if(walk(carpenter,229,130,48,dt)&&worker.elapsed>=.87){worker.phase='carry';worker.elapsed=0}
      }else if(worker.phase==='carry'){
        if(walk(carpenter,110,89,78,dt)){worker.phase='build';worker.elapsed=0}
      }else if(worker.phase==='build'){
        const prev=build;build=Math.min(65,Math.floor(worker.elapsed*11.5));
        if(build<42){
          const row=Math.floor(build/7),n=build%7;
          walk(carpenter,118+12*(row%2?6-n:n),87+row*12,129,dt);
        }else if(build<55)walk(carpenter,192,124,68,dt);
        else walk(carpenter,185,149,52,dt);
        if(build!==prev)burst(carpenter.x-3,carpenter.y-3,chips,3);
        if(build===65){worker.phase='home';delay=1.35;say(carpenter,'门装好了，进屋吧！',1.47);burst(155,75,['#fffaac','#fff7e4','#f6bd4b'],24)}
      }else walk(carpenter,193,148,46,dt);
    }
    if(build>36&&!held)night=clamp(night+dt*.28,0,1);
    for(const d of fx){d.x+=d.dx*dt;d.y+=d.dy*dt;d.dy+=149*dt;d.life-=dt}
    fx=fx.filter(d=>d.life>0);
  }
  function figure(a,helper){
    shadow(a.x,a.y,10,3);
    const i=Math.floor(a.steps/6)%4;
    if(!helper&&job?.here&&['tree','rock'].includes(job.kind)){
      const phase=job.elapsed%0.62;
      sprite(job.kind==='tree'?'chop':'mine',a.x,a.y,1.06,Math.min(5,Math.floor(phase*9.65)));return;
    }
    const building=helper&&worker?.phase==='build'&&!held;
    const bob=a.moving?i%2:Math.round(Math.sin(t*3+(helper?1:0))*.65);
    if(building&&Math.floor(worker.elapsed*7)%3!==1)sprite('work',a.x,a.y+bob,1.08);
    else if(a.moving)sprite((helper?'worker':'walk')+a.dir,a.x,a.y-bob,1.08,i);
    else sprite((helper?'rest':'stand')+a.dir,a.x,a.y-bob,1.08,0);
    if(helper&&worker?.phase==='carry')sprite('plank',a.x-4,a.y-10-bob,.64);
    if(building)sprite('hammer',a.x-11,a.y-13,.62,-1,true,-.7+Math.sin(worker.elapsed*17)*.9);
  }
  function foundation(){
    if(!opened){
      for(const [x,y,dx,dy] of [[112,64,1,1],[196,64,-1,1],[112,136,1,-1],[196,136,-1,-1]]){
        rect(x,y,10*dx,2*dy,'#fff7bbbf');rect(x,y,2*dx,10*dy,'#fff7bbbf');
      }
    }
    for(let j=0;j<Math.min(42,build);j++){
      const r=Math.floor(j/7),c=r%2?6-j%7:j%7;
      sprite('plank-floor',118+12*c,76+12*r,12/32);
    }
    if(build>42)sprite('bed',139,116,.81);
    if(build>43&&build<65){
      for(let j=0;j<build-43;j++) {
        const c=j<7?j:j<15?(j%2?0:6):j-15+(j>=18?1:0);
        const r=j<7?0:j<15?1+Math.floor((j-7)/2):5;
        sprite('wood-wall',118+c*12,77+r*12,.56);
      }
    }
    if(inside){
      pen.strokeStyle='#613823';pen.lineWidth=4;pen.strokeRect(112,64,84,72);
      sprite('woven-rug',163,130,.59);sprite('table',171,95,.68);
      sprite('chair',181,115,.62);sprite('potted-plant',119,86,.9);
      sprite('wall-lamp',152,83,.92);light(152,84,45,'#ffdb6b88');
    }
  }
  function collect(point,id,when){
    const p=t-when;
    if(p>=0&&p<1.04){pen.save();pen.globalAlpha=clamp(3-p*3,0,1);sprite(id,point.x-17*p,point.y-8-29*Math.sin(p*2.7),.75);pen.restore()}
  }
  function paint(){
    const ctx=pen;
    ctx.drawImage(floor,0,0);
    for(const [x,y,z] of water){
      const k=Math.sin(z+t*2.65),h=Math.sin(t*1.8+z);
      if(k>-.3)rect(x+Math.round(h*3),y,Math.round(k*4+3),1,k>.88?'#deffff':'#75e6df');
    }
    const layers=[];
    const at=(z,f)=>layers.push([z,f]);
    for(const a of trees)at(a.y,()=>sprite(a.kind,a.x,a.y,a.kind==='willow'?a.s*.61:a.s,-1,false,.016*Math.sin(t*2+a.x)));
    for(const a of flora)at(a.y,()=>sprite(a.id,a.x,a.y,a.s));
    at(66,foundation);
    if(!opened){
      at(110,()=>{
        shadow(tree.x,tree.y,18,5);
        if(cut<2)sprite('young-tree',tree.x,tree.y,1.86,-1,false,(cut===1?.105:.024)*Math.sin(t*(cut===1?22:2)));
        else{
          sprite('stump',tree.x,tree.y,1.1);
          const a=(t-after)/.37;
          if(a<1){ctx.save();ctx.globalAlpha=1-a*a;sprite('young-tree',tree.x,tree.y,1.86,-1,false,a*a*1.2);ctx.restore()}
          collect(tree,'log',after);
        }
      });
      at(118,()=>{shadow(178,116,16,4);sprite(['rock-intact','rock-damaged','rock-depleted'][broken],178,118,1.36);if(broken===2)collect(rock,'stone',started)});
    }
    at(116,()=>{shadow(228,116,14,4);sprite(opened?'chest-open':'chest-closed',228,116,1.13)});
    at(149,()=>{shadow(77,149,11);sprite('campfire',77,149,.81+Math.sin(t*10)*.04);light(77,137,18,'#ffac4055')});
    if(build===65&&!inside){
      at(138,()=>{ellipse(160,137,47,8,'#49331c55');sprite(job?.kind==='in'&&job.here?'cottage-open-lit':'cottage-closed-lit',154,143,1.12)});
    }
    at(player.y,()=>figure(player,false));at(carpenter.y,()=>figure(carpenter,true));
    layers.sort((a,b)=>a[0]-b[0]).forEach(x=>x[1]());
    for(const d of fx)rect(d.x,d.y,2,2,d.col);
    if(night>0){
      ctx.save();ctx.globalAlpha=night;
      ctx.fillStyle='rgba(25,27,75,.55)';
      ctx.beginPath();ctx.rect(0,0,W,H);
      if(inside)ctx.rect(112,64,84,72);
      ctx.fill('evenodd');
      if(inside){light(154,99,60,'#ffca6230')}
      else if(build===65){
        for(const x of [123,185]){light(x,121,29,'#ffb231a8');rect(x-4,116,8,9,'#ffe180bb')}
        light(154,94,67,'#fd995136');
      }
      for(let j=0;j<18;j++){
        const f=t*.78+j;
        ctx.globalAlpha=night*clamp(.5+.5*Math.sin(f*2.6),0,1);
        const x=(j*77)%230+26+Math.cos(f)*6,y=(j*113)%135+43+Math.sin(f)*8;
        rect(x,y,1.5,1.5,'#fff493');light(x,y,4,'#ffff8877');
      }
      ctx.restore();
    }
    for(const [x,y] of [[77,136],[58,151],[191,150]]){
      light(x,y,14+(x===77?22:7)*night+Math.sin(t*7),x===77?'#ff9433ce':'#ffb63683');
      if(x!==77)rect(x-1,y,3,3,'#ffe69d');
    }
    for(let j=0;j<6;j++){
      const f=(t*1.28+j*.19)%1;
      rect(76+Math.sin(j+t*4)*4,137-f*19,1,1,j%2?'#ffe578':'#ff9a31');
    }
    if(job?.kind==='move'&&!keys.size){ctx.strokeStyle='#ffffb5';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(job.x,job.y,5,2.5,0,0,tau);ctx.stroke()}
    // The walking characters use four different directions, with a glow only on the next target.
    const target=nextJob();
    let point=target==='tree'?[124,50]:target==='rock'?[178,94]:target==='chest'?[228,89]:target==='in'?[154,112]:null;
    if(point){
      const [x,y]=point,dy=Math.round(Math.sin(t*5)*2);
      for(let i=0;i<5;i++){
        rect(x-6+i,y-7+i+dy,13-2*i,3,'#533517');rect(x-5+i,y-7+i+dy,11-2*i,2,'#fff596');
      }
    }
    const N=box.querySelector('.island-bubble');
    N.hidden=!notice;
    if(notice){if(N.textContent!==notice.msg)N.textContent=notice.msg;N.style.left=clamp(notice.body.x/W*100,26,74)+'%';N.style.top=(notice.body.y-41)/H*100+'%'}
  }
  const find=s=>box.querySelector(s);
  const primary=find('.island-act'),playMode=find('.island-mode'),pause=find('.island-pause');
  let signature='';
  const resume=find('.resume-game');
  let saved=null,storeFailed=false,sequence=0,lastKey='';
  function storageLabel(){
    resume.hidden=!saved||(!auto&&(cut||broken||opened));
    find('.island-key').textContent=auto?(freeze?'演示已暂停 · 点场景接手':'自动演示中 · 点场景接手'):
      storeFailed?'本机无法存档 · 可继续试玩':lastKey&&resume.hidden?'本机自动存档 · 空格互动':'点地面移动 · 方向键移动 · 空格互动';
  }
  function remember(){
    // The automatic loop never writes to the visitor's manual game.
    if(auto||!ready||storeFailed||(cut!==2&&broken!==2))return;
    if(build%5!==0&&!held&&build!==65)return;
    const state={version:1,cut:cut===2,mined:broken===2,opened,build,inside};
    const key=JSON.stringify(state);
    if(lastKey===key)return;
    lastKey=key;
    const token=++sequence;
    caseTools.saveCottage(state).then(value=>{
      if(token!==sequence)return;
      saved=value;storageLabel();
    }).catch(()=>{if(token===sequence){storeFailed=true;storageLabel()}});
  }
  caseTools.loadCottage().then(value=>{
    if(sequence===0){saved=value;storageLabel()}
  }).catch(()=>{if(!sequence){storeFailed=true;storageLabel()}});
  resume.addEventListener('click',()=>{
    if(!ready||!saved)return;
    const checkpoint=saved;
    init(false);
    cut=checkpoint.cut?2:0;broken=checkpoint.mined?2:0;
    after=started=-2;opened=checkpoint.opened;build=checkpoint.build;inside=checkpoint.inside;
    if(opened){
      const done=build===65;
      held=!done;
      night=done?1:Math.max(0,(build-36)*.28/11.5);
      player=inside?actor(166,115,'down'):actor(118,156,'right');
      const row=Math.floor(build/7),col=row%2?6-build%7:build%7;
      carpenter=build>=42?actor(191,149,'left'):actor(118+12*col,87+row*12,'down');
      worker={phase:done?'home':build?'build':'carry',elapsed:build/11.5};
      if(!build)carpenter=actor(229,130,'left');
    }
    say(player,'接着上次的进度玩！',1.3);
    signature='';paint();updateUI();canvas.focus({preventScroll:true});wake();
  });
  function updateUI(){
    remember();
    const next=nextJob();
    const step=next==='tree'||next==='rock'?1:next==='chest'||next==='pause'?2:3;
    const phase=worker?.phase==='build'&&!build?'铺设地板':build===65?'木屋落成':build>=64?'安装房门':build>=43?'搭建墙体':build===42?'放置床铺':build?'铺设地板':'搬运建材';
    const sig=[next,phase,held,auto,freeze,inside,cut===2,broken===2].join();
    const count=opened?build+' / 65':Number(cut===2)+Number(broken===2)+' / 2';
    if(find('.island-num').textContent!==count){
      find('.island-meter').style.setProperty('--done',(build/65*100)+'%');
      find('.island-num').textContent=count;
    }
    if(sig===signature)return;
    signature=sig;
    const titles={
      tree:['去砍树',broken===2?'点亮起的树，挥斧清理地基。':'点树或岩石，清出一块空地。','点亮起的树或岩石。角色会走到旁边，自动换上斧头或矿镐。点地面也能自由走动。'],
      rock:['去采石','点岩石，换上矿镐开采。','点岩石清出最后一块地。建房材料提前备在右侧箱子里，接下来交给木匠。'],
      chest:['请木匠开工','点右侧木箱，取出建材。','地基已经清好。点木箱让木匠来取建材，再看他走到地基旁开工。'],
      pause:[held?'继续施工':'暂停施工',held?'进度已保留，点继续接着盖。':'木匠在施工。试试暂停再继续。','手动试玩在本机保存进度。刷新后点「继续上次」，施工会保持暂停，点「继续施工」后再动工。自动演示不会覆盖存档。'],
      in:['走进木屋','天黑了，点门进屋看看。','点门让角色走进房子，查看铺好的地板和床。屋内可以移动，也能出门回到营地。'],
      out:['回到屋外','第一间木屋落成，今晚有家了。','点击屋内地板走动，或回到屋外。想自己从头玩一次，可以点「重玩」。']
    };
    const [action,tip,help]=titles[next];
    find('.island-label').textContent=opened?(held?'施工暂停':phase):'清理地基';
    find('.island-meter').hidden=!opened;
    find('.island-tip').textContent=tip;
    find('.island-step').textContent=inside?'完成':step+' / 3';
    storageLabel();
    primary.textContent=action;
    playMode.textContent=auto?'自己玩':'自动演示';
    pause.textContent=freeze?'继续演示':'暂停演示';
    pause.hidden=!auto;
    onChange(help);
  }
  function useManual(){
    auto=false;freeze=false;wake();
    updateUI();
  }
  function action(kind=nextJob()){useManual();doJob(kind);updateUI()}
  function targetAt(x,y){
    if(inside)return y>127&&Math.abs(x-154)<18?'out':'move';
    if(cut<2&&Math.abs(x-124)<23&&y>36&&y<120)return 'tree';
    if(broken<2&&Math.abs(x-178)<24&&y>77&&y<128)return 'rock';
    if(!opened&&Math.abs(x-228)<21&&y>77&&y<130)return 'chest';
    if(opened&&build<65&&Math.abs(x-carpenter.x)<15&&Math.abs(y-carpenter.y+17)<22)return 'pause';
    if(build===65&&x>104&&x<204&&y>30&&y<147)return 'in';
    return 'move';
  }
  canvas.addEventListener('click',e=>{
    if(!ready)return;
    const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
    useManual();canvas.focus({preventScroll:true});
    doJob(targetAt(x,y),x,y);
    updateUI();
  });
  const direction={arrowright:'right',arrowleft:'left',arrowup:'up',arrowdown:'down',a:'left',d:'right',s:'down',w:'up'};
  canvas.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
    const key=e.key.toLowerCase(),dir=direction[key];
    if(!dir&&key!==' '&&key!=='enter')return;
    e.preventDefault();e.stopPropagation();
    if(e.repeat)return;
    if(dir){useManual();keys.add(dir)}else action();
  });
  canvas.addEventListener('keyup',e=>keys.delete(direction[e.key.toLowerCase()]));
  canvas.addEventListener('blur',()=>keys.clear());
  primary.addEventListener('click',()=>action());
  playMode.addEventListener('click',()=>{init(!auto);canvas.focus({preventScroll:true})});
  pause.addEventListener('click',()=>{freeze=!freeze;updateUI();wake()});
  find('.island-reset').addEventListener('click',()=>{init(false);canvas.focus({preventScroll:true})});
  function drawFrame(now){
    frame=0;
    if(!visible||!ready||document.hidden||freeze)return;
    let delta=Math.min(.15,Math.max(0,(now-last)/1000));last=now;
    while(delta>0){const step=Math.min(delta,1/60);play(step);delta-=step}
    paint();updateUI();
    frame=requestAnimationFrame(drawFrame);
  }
  function wake(){
    if(!frame&&ready&&visible&&!document.hidden){
      last=performance.now();frame=requestAnimationFrame(drawFrame);
    }
  }
  const obs=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(!visible)keys.clear();
    wake();
  });
  obs.observe(canvas);
  document.addEventListener('visibilitychange',()=>{
    keys.clear();
    if(document.hidden&&!auto&&worker&&build<65){held=true;remember();signature=''}
    wake();
  });
  init(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  // Send the compact indexed sprite sheet with this script. The original sheet
  // remains available if a browser disallows embedded image data.
  updateUI();
  atlas.onload=()=>{
    terrain();ready=true;paint();updateUI();
    scene.setAttribute('aria-busy','false');wake();
  };
  atlas.onerror=()=>{
    if(atlas.src.startsWith('data:')){
      atlas.src='assets/island/sprites.png';
      return;
    }
    find('.island-tip').textContent='场景暂时未加载，请刷新后重试。';
  };
  atlas.src='data:image/png;base64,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';
  return {refresh(){signature='';updateUI();wake()}};
}
