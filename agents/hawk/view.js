// Hawk: the hunter. Sharp, fast, always on watch. It dives in, and its words hit like claws.
agent('hawk',{
 name:'Hawk',tone:'#7b9dff',picture:'agents/hawk/mascot/hawk.svg',
 lines:['Watches your websites','Spots a broken page first','Reports it, never touches it'],write:'strike',
 hello:{text:'Hawk here. Nothing gets past me. Even asleep, one eye is open.',pitch:1.35,rate:1.18},
 moods:customElements.get('hawk-bot').moods,
 rest:'perched',talk:'calling',hover:'locked',antics:['hunting','caught','curious'],
 mount:mountBot('hawk-bot',{frames:[{transform:'scale(.9,1.1)'},{transform:'scale(1.05,.95)'},{transform:'none'}],timing:{duration:190}}),
 card:mountBot('hawk-bot',{frames:[{transform:'scale(.9,1.1)'},{transform:'scale(1.05,.95)'},{transform:'none'}],timing:{duration:190}}),
 // triangles that spread out behind it, like a call across the sky
 world:'<svg viewBox="-30 -55 960 1150">'+[0,1,2,3].map(i=>'<path style="animation-delay:-'+i*1.6+'s" d="M80 240H820L450 880Z"/>').join('')+'</svg>',
 enter:{ // it climbs, then dives and lands hard
  land:[{offset:.5,transform:'translateY(-10%) scale(1.04)',easing:'cubic-bezier(.7,0,1,.6)'},{offset:.7,transform:'translateY(4%) scale(.93,1.1)'},{offset:.82,transform:'scale(1.07,.92)'},{transform:'none'}],
  flight:{duration:620,easing:'cubic-bezier(.2,.8,.3,1)'},
  frames:[{opacity:0,transform:'translateY(-55%) scale(.8,1.25)'},{offset:.5,opacity:1,transform:'translateY(3%) scale(.93,1.1)'},{offset:.72,transform:'scale(1.07,.93)'},{transform:'none'}],timing:{duration:380}
 }
})
