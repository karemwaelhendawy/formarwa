(function(){
  'use strict';
  var PASS='1346';
  var WISHES=[
    'يا رب سنتك الجديدة تكون مليانة فرح وضحك.',
    'أتمنى كل أحلامك تقرب وتتحقق السنة دي.',
    'يا رب تنجحي في كل خطوة وتوصلي للي نفسك فيه.',
    'أتمنى أيامك تبقى هادية وجميلة ومليانة مفاجآت حلوة.',
    'يا رب تفضلي دايمًا محاطة بناس بتحبك وبتقدرك.',
    'أتمنى السنة دي تفتحلك أبواب وفرص أجمل.',
    'يا رب كل تحدّي يعدّي عليكي يخليكي أقوى.',
    'أتمنى تلاقي سبب يفرحك كل يوم.',
    'يا رب الصحة وراحة البال يفضلوا معاكي طول السنة.',
    'كل الخير اللي بتديه للي حواليكي يرجعلك أضعاف.',
    'أتمنى نعمل ذكريات حلوة تفضل تضحكنا سنين.',
    'يا رب صداقتنا تفضل تكبر وتخلّي أيامنا أحلى.'
  ];
  var PREVIEWS=['فرح وضحك','أحلامك تتحقق','نجاح وتوفيق','مفاجآت حلوة','حب وتقدير','فرص أجمل','قوة وتحدي','فرحة كل يوم','صحة وراحة بال','خير مضاعف','ذكريات حلوة','صداقتنا أحلى'];
  // tree positions: [x%, y%, rotation]
  var POS=[[41,13,-4],[59,13,3],[30,29,3],[50,28,-3],[70,29,4],[24,46,-3],[45,45,3],[65,46,-4],[17,63,4],[36,62,-3],[55,63,3],[75,62,-4]];
  var $=function(id){return document.getElementById(id)};
  var gate=$('gate'),form=$('gateForm'),pw=$('pw'),err=$('gateErr'),site=$('site');

  // opening the gift
  var gift=$('gift'),burstBox=$('burst');
  var KINDS=[['cane2',34,52,7],['ball2',24,40,6],['ball-gold',25,40,8],['bell-brass',28,44,7],['nutcracker',17,27,4],['star2',18,32,14]];
  var POOL=[];
  KINDS.forEach(function(k){for(var w=0;w<k[3];w++)POOL.push(k)});
  for(var sh=POOL.length-1;sh>0;sh--){var j=Math.floor(Math.random()*(sh+1)),tmp=POOL[sh];POOL[sh]=POOL[j];POOL[j]=tmp;}
  KINDS.forEach(function(k){var p=new Image();p.src='assets/m/'+k[0]+'.png'});
  var bits=[],raf=0;
  function burst(){
    var H=document.documentElement.clientHeight,W=document.documentElement.clientWidth,N=POOL.length,i;
    var r=burstBox.getBoundingClientRect(),OX=r.left,OY=r.top;
    bits=[];burstBox.textContent='';
    for(i=0;i<N;i++){
      var k=POOL[i%POOL.length];
      var el=document.createElement('img');
      el.className='bit';el.alt='';el.src='assets/m/'+k[0]+'.png';
      var sz=k[1]+Math.random()*(k[2]-k[1]);
      el.style.setProperty('--sz',sz.toFixed(0)+'px');
      burstBox.appendChild(el);
      var u=(i+0.5)/N, dir=(u-0.5)*2;
      bits.push({
        el:el,
        x:OX+dir*30+(Math.random()-0.5)*22,
        y:OY+(Math.random()-0.5)*10,
        vx:dir*165+(Math.random()-0.5)*95,
        vy:-(690+Math.random()*340)*(1+(1-Math.min(sz,52)/52)*0.22),
        rot:(Math.random()*2-1)*40,
        vrot:(Math.random()*2-1)*300,
        t:-Math.random()*0.4,dead:false
      });
    }
    var last=0;
    function step(ts){
      if(!last)last=ts;
      var dt=Math.min(0.05,(ts-last)/1000);last=ts;
      var alive=0;
      for(var j=0;j<bits.length;j++){
        var b=bits[j];if(b.dead)continue;
        b.t+=dt;if(b.t<0){alive++;continue;}
        var s=Math.min(dt,b.t);
        b.vy+=1500*s;b.vx*=1-0.6*s;
        b.x+=b.vx*s;b.y+=b.vy*s;b.rot+=b.vrot*s;
        var op=Math.min(1,b.t/0.07);
        if(b.y>H*0.72&&b.vy>0)op*=Math.max(0,1-(b.y-H*0.72)/(H*0.28));
        b.el.style.transform='translate('+(b.x-OX).toFixed(1)+'px,'+(b.y-OY).toFixed(1)+'px) rotate('+b.rot.toFixed(1)+'deg)';
        b.el.style.opacity=op.toFixed(2);
        if(op<=0.02||b.y>H+60||b.x<-130||b.x>W+130){b.dead=true;b.el.style.display='none';}
        else alive++;
      }
      if(alive)raf=requestAnimationFrame(step);
      else{raf=0;burstBox.textContent='';}
    }
    raf=requestAnimationFrame(step);
  }
  // twinkling gold stars on the gate background
  (function(){
    var g=$('gate');if(!g)return;
    var layer=document.createElement('span');
    layer.className='twinkles';layer.setAttribute('aria-hidden','true');
    var srcs=['spark1','spark2','glow1','spark1','spark2','glow1','spark1','spark2'];
    var spots=[[5,4],[18,2],[33,7],[49,3],[64,8],[79,3],[93,6],[9,13],[27,16],[44,11],[61,17],[77,12],[90,15],[3,26],[96,25],[12,83],[29,89],[47,85],[63,90],[80,84],[94,87],[6,71],[95,69]];
    for(var i=0;i<spots.length;i++){
      var el=document.createElement('img');
      el.className='tw';el.alt='';el.src='assets/m/'+srcs[i%srcs.length]+'.png';
      var sz=8+Math.random()*13;
      el.style.left=spots[i][0]+'%';el.style.top=spots[i][1]+'%';el.style.width=sz.toFixed(1)+'px';
      el.style.animationDelay=(-Math.random()*7).toFixed(2)+'s';
      el.style.animationDuration=(3.2+Math.random()*3.4).toFixed(2)+'s';
      layer.appendChild(el);
    }
    g.appendChild(layer);
  })();

  function openGift(done){
    if(gate.classList.contains('is-opening'))return;
    gate.classList.add('is-opening');
    setTimeout(burst,800);
    setTimeout(function(){if(raf){cancelAnimationFrame(raf);raf=0}burstBox.textContent='';done()},3800);
  }

  // build the wish envelopes on the tree
  var stage=$('treeStage');
  WISHES.forEach(function(_,i){
    var p=POS[i];
    var b=document.createElement('button');
    b.className='hang'; b.type='button'; b.setAttribute('aria-label','افتحي أمنية رقم '+(i+1)+' لمروة');
    b.setAttribute('lang','ar');
    b.style.left=p[0]+'%'; b.style.top=p[1]+'%'; b.style.setProperty('--r',p[2]+'deg'); b.style.setProperty('--d',(i*0.37)%3+'s');
    var letter=document.createElement('span');
    letter.className='hang__letter';letter.setAttribute('aria-hidden','true');
    var paper=document.createElement('span');
    paper.className='hang__paper';paper.textContent=PREVIEWS[i];
    var front=document.createElement('span');
    front.className='hang__front';
    var seal=document.createElement('span');
    seal.className='hang__seal';seal.textContent='✦';
    letter.appendChild(paper);letter.appendChild(front);letter.appendChild(seal);b.appendChild(letter);
    b.addEventListener('click',function(){openLb(i)});
    stage.appendChild(b);
  });

  // lightbox
  var lb=$('lightbox'),lbCap=$('lbCap');
  function openLb(i){lbCap.textContent=WISHES[i];lb.hidden=false}
  function closeLb(){lb.hidden=true}
  $('lbClose').addEventListener('click',closeLb);
  lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeLb()});

  // reveal on scroll
  var io=null;
  function watch(){
    var els=document.querySelectorAll('.reveal');
    if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    els.forEach(function(e){io.observe(e)});
  }

  // gate
  function norm(s){return String(s).replace(/[\u0660-\u0669]/g,function(d){return d.charCodeAt(0)-0x660}).replace(/[\u06f0-\u06f9]/g,function(d){return d.charCodeAt(0)-0x6f0}).replace(/\s+/g,'')}
  function unlock(){
    gate.classList.add('leave');
    setTimeout(function(){gate.hidden=true;site.hidden=false;window.scrollTo(0,0);watch()},550);
  }
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(norm(pw.value)===PASS){err.textContent='';pw.blur();form.classList.add('done');toggleSong();openGift(unlock)}
    else{err.textContent='Wrong password, try again.';form.classList.remove('shake');void form.offsetWidth;form.classList.add('shake');pw.select()}
  });

  // song
  var audio=$('audio'),vinyl=$('vinyl'),songSec=vinyl.closest('.song'),songToggle=$('songToggle');
  function setPlaying(on){
    songSec.classList.toggle('playing',on);
    vinyl.setAttribute('aria-pressed',on);vinyl.setAttribute('aria-label',on?'Pause our song':'Play our song');
    songToggle.setAttribute('aria-pressed',on);songToggle.setAttribute('aria-label',on?'Pause our song':'Play our song');
  }
  function toggleSong(){
    if(audio.paused){var p=audio.play();if(p&&p.catch)p.catch(function(){setPlaying(false)})}else audio.pause();
  }
  vinyl.addEventListener('click',toggleSong);
  songToggle.addEventListener('click',toggleSong);
  vinyl.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleSong()}});
  audio.addEventListener('play',function(){setPlaying(true)});
  audio.addEventListener('pause',function(){setPlaying(false)});
  audio.addEventListener('ended',function(){setPlaying(false)});
})();
