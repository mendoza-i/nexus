// Mercury: the messenger. Quick, playful and never one fixed shape. Its words drip into place.
const pour=[{transform:'scale(1.16,.82)'},{transform:'scale(.91,1.11)'},{transform:'scale(1.04,.96)'},{transform:'none'}]
agent('mercury',{
 name:'Mercury',tone:'#cbd8ec',picture:'agents/mercury/mascot/mercury.svg',
 lines:['Sorts every new message','Writes the reply for you','Holds it until you say OK'],write:'pour',
 hello:{text:'Hey, I’m Mercury! Two chats at once? Easy. I just split in half.',pitch:1.1,rate:1.28},
 moods:customElements.get('mercury-bot').moods,
 rest:'still',talk:'rippling',hover:'splitting',antics:['rushing','delivered','typing'],
 mount:mountBot('mercury-bot',{frames:pour,timing:{duration:520,easing:'ease-out'}}),
 card:mountBot('mercury-bot',{frames:pour,timing:{duration:520,easing:'ease-out'}}),
 // rings that spread on the floor, like a drop in water
 world:'<svg viewBox="-30 -55 960 1150">'+[0,1,2,3].map(i=>'<ellipse style="animation-delay:-'+i*1.9+'s" cx="450" cy="932" rx="300" ry="66"/>').join('')+'</svg>',
 enter:{ // it stretches, splashes and settles
  land:[{offset:.48,transform:'translateY(3%) scale(.84,1.2)'},{offset:.62,transform:'scale(1.17,.82)'},{offset:.77,transform:'scale(.93,1.08)'},{offset:.9,transform:'scale(1.03,.97)'},{transform:'none'}],
  flight:{duration:900,easing:'ease-in-out'},
  frames:[{opacity:0,transform:'translateY(-34%) scale(.6,1.4)'},{offset:.34,opacity:1,transform:'scale(1.22,.76)'},{offset:.55,transform:'scale(.89,1.13)'},{offset:.76,transform:'scale(1.05,.95)'},{transform:'none'}],timing:{duration:760}
 }
})
