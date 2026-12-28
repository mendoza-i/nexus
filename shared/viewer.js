// Builds the cards, the open profile and the harness map for every agent in the list.
const stage=$('dialog'),rig=$('.rig'),roster=$('#roster'),rail=$('#rail'),copy=$('.copy'),list=$('.copy ul')
const detail=$('.detail'),map=$('.map'),board=$('.board'),wires=$('.wires')
const mobile=matchMedia('(max-width:760px) and (orientation:portrait)')
const all=Object.values(agents),cards={}
let now,setMood,setActor,mood='',closing=false,clock

// 1. Home: one card for each agent -------------------------------------------
for(const a of all){
 const card=document.createElement('button')
 card.className='card';card.id=a.id
 card.style.setProperty('--tone',a.tone)
 card.setAttribute('aria-haspopup','dialog');card.setAttribute('aria-label','Open '+a.name)
 card.innerHTML='<i class="art"></i><span>'+a.name+'</span>'
 roster.append(card)
 const set=a.card(card.firstChild)
 cards[a.id]={card,art:card.firstChild,set}
 set(a.rest)
 card.onclick=()=>open(a)
 card.onpointerenter=e=>{if(e.pointerType==='mouse'){act(null);set(a.hover)}}
 card.onpointerleave=()=>set(a.rest)

 const pick=document.createElement('button')
 pick.dataset.id=a.id;pick.style.setProperty('--tone',a.tone)
 pick.setAttribute('aria-label',a.name)
 pick.innerHTML='<img src="'+a.picture+'" alt=""><span>'+a.name+'</span>'
 pick.onclick=()=>now===a?pose(a.rest):select(a)
 rail.append(pick)
}

// Now and then one agent does something on its own
let acting=null,turn=0
function act(a){
 if(acting)cards[acting.id].set(acting.rest)
 acting=a
 if(a)cards[a.id].set(a.antics[Math.floor(turn/all.length)%a.antics.length])
}
if(!reduced)setInterval(()=>{
 if(stage.open||document.hidden||roster.querySelector('.card:hover'))return
 if(acting)act(null)
 else act(all[turn++%all.length])
},3600)

// 2. Profile: the agent, its moods and what it does --------------------------
function pose(name){
 if(!name||name===mood)return
 mood=name;setMood(name);setActor(name)
 $('#expression').textContent=now.moods.find(m=>m.name===name).label
}
function cycle(n){
 quiet()
 const i=now.moods.findIndex(m=>m.name===mood)
 pose(now.moods[(i+n+now.moods.length)%now.moods.length].name)
}
$('#next').onclick=()=>cycle(1)
$('#prev').onclick=()=>cycle(-1)

function select(a){
 quiet()
 now=a;mood=''
 stage.dataset.agent=a.id
 stage.style.setProperty('--accent',a.tone)
 rail.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===a.id))
 rig.replaceChildren();delete rig.dataset.mood
 setMood=a.mount(rig)
 $('#actor').replaceChildren();setActor=a.card($('#actor')) // the small one that acts out the demo
 $('.world').innerHTML=a.world||''
 $('#heading').textContent=a.name
 for(const el of [rig,map])el.setAttribute('aria-label',a.name+'’s harness')
 rig.title='Explore '+a.name+'’s harness'
 $('#back b').textContent=a.name
 drawMap(a)
 pose(a.rest)
 write()
 if(stage.open&&!reduced)rig.animate(a.enter.frames,a.enter.timing)
}

// The three lines. Each agent has its own way of making them appear.
function lines(){clearTimeout(clock);list.className='';list.innerHTML=now.lines.map(t=>'<li>'+t+'</li>').join('')}
function write(){
 lines()
 if(reduced)return
 if(now.write!=='type'){list.className=now.write;return}
 const items=[...list.children].map(li=>[li,li.textContent])
 items.forEach(([li,text])=>{li.innerHTML='<span class="ghost">'+text+'</span><span class="typed" aria-hidden="true"></span>';li.className='pending'})
 let n=0,c=0
 clock=setTimeout(function tick(){
  const [li,text]=items[n];li.className='';li.lastChild.textContent=text.slice(0,++c)
  if(c<text.length)clock=setTimeout(tick,17)
  else if(++n<items.length){c=0;clock=setTimeout(tick,90)}
 },430)
}

// Say hi: its own words in its own voice
const hi=$('#hi'),said=$('#said')
hi.onclick=()=>{
 if(!said.hidden){quiet();pose(now.rest);return}
 lines();pose(now.talk)
 said.textContent=now.hello.text;said.hidden=false;copy.classList.add('talking');hi.textContent='Stop'
 speaker.say(now.hello,()=>{quiet();pose(now.rest)})
}
function quiet(){speaker.stop();said.hidden=true;copy.classList.remove('talking');hi.textContent='Say hi'}

// 3. Harness map -------------------------------------------------------------
const icons={
 chat:'M4 4h16v13H9l-5 4z M8 9h8M8 13h5',book:'M4 5Q8 3 12 6Q16 3 20 5V19Q16 17 12 20Q8 17 4 19Z M12 6V20',
 check:'M5 5h14v14H5ZM8 11l3 3 5-5',tick:'M4 12l5 5L20 6',
 store:'M4 6C4 1 20 1 20 6S4 11 4 6V18C4 23 20 23 20 18V6M4 12C4 17 20 17 20 12',rules:'M4 6h16M4 12h16M4 18h16M8 3v6M16 9v6M10 15v6',
 clock:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7v5l4 2',web:'M3 5h18v14H3ZM3 9h18M6 7h.01M9 7h.01',eye:'M2 12Q12 1 22 12Q12 23 2 12M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6',
 person:'M12 4a4 4 0 1 0 0 8a4 4 0 0 0 0-8M4 21q0-7 8-7t8 7',bin:'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
 pen:'M4 16L16 4l4 4L8 20H4ZM13 7l4 4',send:'M3 11L21 3l-7 18-3-7ZM11 14L21 3',
 note:'M5 3h14v18H5ZM9 8h6M9 12h6M9 16h3',file:'M6 3h8l4 4v14H6ZM14 3v4h4',link:'M10 14l4-4M8 11l-3 3a3.5 3.5 0 0 0 5 5l3-3M16 13l3-3a3.5 3.5 0 0 0-5-5l-3 3',door:'M6 21V3h12v18M3 21h18M14 12h.01'
}
let nodes=[],demo={stop(){},reset(){}},progress=0,pinned=null
function drawMap(a){
 demo.stop()
 board.querySelectorAll('.node').forEach(b=>b.remove())
 wires.replaceChildren()
 progress=0;pinned=null
 const {rooms,steps}=a.harness
 nodes=rooms.map((room,i)=>{
  const b=document.createElement('button'),[x,y,mx,my]=room.place
  b.className='node'+(room.icon?'':' agent')+(room.tool?' tool':'')
  b.style.cssText='--x:'+x+'%;--y:'+y+'%;--mx:'+mx+'%;--my:'+my+'%;--tone:'+(room.tone||a.tone)
  b.innerHTML='<i>'+(room.icon?'<svg viewBox="0 0 24 24"><path d="'+icons[room.icon]+'"/></svg>':'<img src="'+a.picture+'" alt="">')+'</i><span>'+room.name+'</span>'
  b.onpointerenter=e=>{if(e.pointerType==='mouse')display(i,true)}
  b.onpointerleave=b.onblur=()=>restore()
  b.onfocus=()=>display(i,true)
  b.onclick=()=>{pinned=pinned===i?null:i;restore()}
  board.append(b);return b
 })
 demo=runHarness(steps,(i,running)=>{
  progress=i;restore();pose(steps[i].mood)
  $('#run').textContent=i===steps.length-1?'Start over':steps[i].ask||(running?'Pause':i?'Continue':'Run demo')
 })
 demo.reset()
}
const svg=(tag,attr)=>{const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const key in attr)el.setAttribute(key,attr[key]);wires.append(el);return el}
function box(node){const a=node.querySelector('i').getBoundingClientRect(),f=wires.getBoundingClientRect();return {x:a.left-f.left+a.width/2,y:a.top-f.top+a.height/2,w:a.width/2,h:a.height/2}}
function point(node,side){const b=box(node);return [b.x+b.w*({L:-1,R:1}[side]??0),b.y+b.h*({T:-1,B:1}[side]??0)]}
function edge(a,b){const x=b.x-a.x,y=b.y-a.y,k=Math.min(a.w/Math.abs(x||1e-6),a.h/Math.abs(y||1e-6));return [a.x+x*k,a.y+y*k]} // where a straight line leaves the box
function connect(){
 if(map.hidden)return
 wires.replaceChildren()
 const {outline}=now.harness // a faint shape behind the map
 if(outline)svg('polygon',{class:'shape',points:outline.map(i=>{const b=box(nodes[i]);return b.x+','+b.y}).join(' ')})
 for(const w of now.harness.wires){
  const from=nodes[w.from],to=nodes[w.to],sides=mobile.matches?w.phone||w.sides:w.sides
  let d,x,y,u,v
  if(sides){
   [x,y]=point(from,sides[0]);[u,v]=point(to,sides[1])
   const cx=(x+u)/2,cy=(y+v)/2,across=sides==='RL'||sides==='LR'
   if(w.soft)d='M'+x+' '+y+'C'+(across?cx+' '+y+' '+cx+' '+v:x+' '+cy+' '+u+' '+cy)+' '+u+' '+v
   else d='M'+x+' '+y+(across?' H'+u:' V'+v)
  }else{
   [x,y]=edge(box(from),box(to));[u,v]=edge(box(to),box(from));d='M'+x+' '+y+'L'+u+' '+v
  }
  svg('path',{d,class:w.tool?'tool':''})
  for(const [cx,cy] of [[x,y],[u,v]])svg('circle',{cx,cy,r:4.8,fill:'#adc1dc',stroke:'#101626','stroke-width':2})
 }
 restore()
}
function display(i,explain){
 const {rooms,steps,wires:lines}=now.harness,step=steps[progress],at=explain?i:step.at
 const been=steps.slice(0,progress).map(s=>s.at)
 nodes.forEach((b,k)=>{b.classList.toggle('chosen',k===at);b.classList.toggle('past',k!==at&&been.includes(k));b.setAttribute('aria-pressed',String(k===pinned))})
 wires.querySelectorAll('path').forEach((p,k)=>p.classList.toggle('lit',explain?lines[k].from===i||lines[k].to===i:step.lit?step.lit.includes(k):lines[k].to===at))
 $('#step').textContent=explain?rooms[i].name:step.title||rooms[at].name
 $('#sample').textContent=explain?rooms[i].about:step.text
}
function restore(){
 const hover=matchMedia('(hover:hover)').matches?nodes.findIndex(b=>b.matches(':hover')):-1
 if(hover>=0)display(hover,true)
 else display(pinned,pinned!==null)
}
$('#run').onclick=()=>{pinned=null;demo.action()}
$('#reset').onclick=()=>{pinned=null;demo.reset()}
new ResizeObserver(connect).observe(board)
document.fonts.ready.then(connect)

// 4. Opening, closing and moving between the two views -----------------------
// Finds the frames that fly the mascot from its card to the big portrait
function flight(a){
 const s=cards[a.id].art.getBoundingClientRect(),r=rig.getBoundingClientRect()
 const w=Math.min(r.width,r.height*960/1150),h=w*1150/960 // the drawing fits inside the portrait
 const size=(s.width/940)/(w/960)
 const from=[s.x+s.width/2,s.y+s.height*640/1060],to=[r.x+r.width/2,r.y+(r.height-h)/2+h*645/1150]
 const middle=[r.x+r.width/2,r.y+r.height/2]
 const x=from[0]-(middle[0]+(to[0]-middle[0])*size),y=from[1]-(middle[1]+(to[1]-middle[1])*size)
 return 'translate('+x+'px,'+y+'px) scale('+size+')'
}
const extras=[$('.selection'),copy,$('.close'),$('.world')]
function fade(out){
 for(const item of extras){
  item.getAnimations().forEach(a=>a.cancel())
  item.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:out?210:350,direction:out?'reverse':'normal',delay:out?0:210,fill:out?'both':'backwards',easing:'ease-out'})
 }
}
function open(a){
 if(stage.open)return
 act(null);cards[a.id].set(a.rest)
 detail.hidden=false;map.hidden=true
 stage.showModal();select(a)
 cards[a.id].art.style.visibility='hidden'
 if(reduced)return
 fade(false)
 rig.getAnimations().forEach(x=>x.cancel())
 rig.animate([{transform:flight(a)},...a.enter.land],a.enter.flight)
}
function closeDetail(){
 if(closing||!stage.open)return
 if(!map.hidden)swap(false)
 quiet();clearTimeout(clock);demo.stop();pose(now.rest);closing=true;stage.classList.add('exit')
 for(const {art} of Object.values(cards))art.style.visibility=''
 const {card,art}=cards[now.id];art.style.visibility='hidden'
 function finish(){
  stage.close();stage.classList.remove('exit');art.style.visibility=''
  closing=false;rig.getAnimations().forEach(a=>a.cancel());extras.forEach(e=>e.getAnimations().forEach(a=>a.cancel()))
  card.focus({preventScroll:true})
 }
 if(reduced){finish();return}
 const current=getComputedStyle(rig).transform
 rig.getAnimations().forEach(a=>a.cancel())
 fade(true)
 rig.animate([{transform:current},{transform:flight(now)}],{duration:430,fill:'forwards',easing:'cubic-bezier(.4,0,.24,1)'}).onfinish=finish
}
function swap(show){
 if(closing)return
 quiet();pinned=null;demo.reset()
 detail.hidden=show;map.hidden=!show
 if(show){connect();$('#back').focus({preventScroll:true})}
 else{pose(now.rest);lines();rig.focus({preventScroll:true})}
 if(!reduced)(show?map:detail).animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'})
}
rig.onclick=()=>swap(true)
$('#back').onclick=()=>swap(false)
$('.close').onclick=closeDetail
stage.oncancel=e=>{e.preventDefault();if(map.hidden)closeDetail();else swap(false)}
stage.onclick=e=>{if(e.target===stage)closeDetail()}
