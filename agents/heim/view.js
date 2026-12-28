// Heim: the keeper. Slow, heavy, warm and honest. Its words switch on one by one, like lights in a house.
const thump=[{transform:'translateY(-5%)'},{offset:.55,transform:'scale(1.05,.94)'},{transform:'none'}]
const cells=[[0,0],[1,0],[-1,0],[.5,1],[-.5,1],[.5,-1],[-.5,-1],[1.5,1],[-1.5,1],[1.5,-1],[-1.5,-1],[2,0],[-2,0]]
agent('heim',{
 name:'Heim',tone:'#ff7c90',picture:'agents/heim/mascot/heim.svg',
 lines:['Keeps your notes and files','Finds what you ask for','Says so when it’s not sure'],write:'light',
 hello:{text:'Hello. I am Heim. Everything you gave me is safe.',pitch:.55,rate:.86},
 moods:customElements.get('heim-bot').moods,
 rest:'home',talk:'talking',hover:'knocking',antics:['collecting','found','unlocking'],
 mount:mountBot('heim-bot',{frames:thump,timing:{duration:320,easing:'ease-in'}}),
 card:mountBot('heim-bot',{frames:thump,timing:{duration:320,easing:'ease-in'}}),
 // a wall of rooms, with a light going on here and there
 world:'<svg viewBox="-30 -55 960 1150">'+cells.map(([x,y],i)=>{
  const X=450+x*330,Y=600+y*286
  return '<path style="animation-delay:-'+(i*5%13)*1.1+'s" d="M'+X+' '+(Y-176)+'l152 88v176l-152 88-152-88v-176Z"/>'
 }).join('')+'</svg>',
 enter:{ // it comes over slowly and lands with a thud
  land:[{offset:.6,transform:'translateY(-8%) scale(1.02)',easing:'cubic-bezier(.8,0,1,1)'},{offset:.77,transform:'scale(1.09,.89)'},{offset:.88,transform:'scale(.98,1.03)'},{transform:'none'}],
  flight:{duration:940,easing:'cubic-bezier(.4,0,.3,1)'},
  frames:[{opacity:0,transform:'translateX(-36%) rotate(-60deg)'},{offset:.62,opacity:1,transform:'none'},{offset:.78,transform:'scale(1.07,.92)'},{transform:'none'}],timing:{duration:660,easing:'ease-in-out'}
 }
})
