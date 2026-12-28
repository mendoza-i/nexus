// A local simulation. The path splits in two and joins again, like Mercury.
agent('mercury',{harness:{
 rooms:[
  {name:'Messages',icon:'chat',tone:'#76ead3',place:[8,43,50,10],about:'New messages from your websites land here.'},
  {name:'Mercury',place:[29,43,50,34],about:'Splits in two, so both messages are read at the same time.'},
  {name:'New client',icon:'pen',tone:'#ffd36b',place:[53,20,22,59],about:'A real person. Mercury writes a reply in your style.'},
  {name:'Spam',icon:'bin',tone:'#ff9a8a',place:[53,70,78,59],about:'Junk goes in the bin. Nobody has to read it.'},
  {name:'You',icon:'person',tone:'#ffb085',place:[75,43,28,85],about:'Mercury holds the reply here until you say OK.'},
  {name:'Sent',icon:'send',tone:'#69e6a5',place:[93,43,74,85],about:'The reply leaves only after your OK. This demo never sends a real message.'},
  {name:'Your style',icon:'rules',tone:'#bda8ff',tool:true,place:[29,85,85,34],about:'Short, friendly, and no promises you can’t keep.'}
 ],
 wires:[
  {from:0,to:1,sides:'RL',phone:'BT',soft:true},{from:1,to:2,sides:'RL',phone:'BT',soft:true},{from:1,to:3,sides:'RL',phone:'BT',soft:true},
  {from:2,to:4,sides:'RL',phone:'BT',soft:true},{from:4,to:5,sides:'RL',soft:true},{from:6,to:1,sides:'TB',phone:'LR',tool:true}
 ],
 steps:[
  {at:0,mood:'still',time:2200,text:'2 new messages: “Table for 6 on Friday?” and “YOU WON A PHONE!!!”'},
  {at:1,mood:'splitting',time:4300,text:'Reading both at once.',lit:[1,2]},
  {at:3,mood:'boiling',time:2300,text:'Ugh, spam. In the bin.'},
  {at:2,mood:'typing',time:3000,text:'This one is a real client. Writing a reply.'},
  {at:4,mood:'holding',ask:'Send it',text:'“Yes! Friday at 7 is free for 6 people. Shall I book it?”'},
  {at:5,mood:'rushing',time:2600,text:'On its way.'},
  {at:5,mood:'delivered',text:'Delivered and read. In this demo, no real message was sent.'}
 ]
}})
