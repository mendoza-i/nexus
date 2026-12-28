// A local simulation. "ask" is the only step that waits for you.
agent('aisha',{harness:{
 // place: across and down in percent, first on a computer, then on a phone
 rooms:[
  {name:'Request',icon:'chat',tone:'#76ead3',place:[9,35,15,17],about:'Receives the customer’s question and starts a new run.'},
  {name:'Context',icon:'book',tone:'#9ebdff',place:[28,35,49,17],about:'Combines the question with the matching order record.'},
  {name:'Aisha',place:[50,35,82,17],about:'Uses the order details and reply rules to draft a response for approval.'},
  {name:'Review',icon:'check',tone:'#bda8ff',place:[72,35,82,55],about:'Pauses the draft for human review. Only approval can complete the run.'},
  {name:'Complete',icon:'tick',tone:'#69e6a5',place:[91,35,82,85],about:'Records approval locally. This demo never sends the reply.'},
  {name:'Order record',icon:'store',tone:'#82bdff',tool:true,place:[15,76,24,73],about:'Provides the refund status for order #142. The transfer is still pending.'},
  {name:'Reply rules',icon:'rules',tone:'#ffb085',tool:true,place:[39,76,48,44],about:'Keep the reply brief. Explain what is confirmed and avoid promising a transfer date.'}
 ],
 // sides: which side of each box the line touches. R right, L left, T top, B bottom
 wires:[
  {from:0,to:1,sides:'RL'},{from:1,to:2,sides:'RL'},{from:2,to:3,sides:'RL',phone:'BT'},{from:3,to:4,sides:'RL',phone:'BT'},
  {from:5,to:1,sides:'TB',tool:true,soft:true},{from:6,to:2,sides:'TB',tool:true,soft:true}
 ],
 steps:[
  {at:0,mood:'ready',time:1750,text:'“Can you draft a refund update?”'},
  {at:1,mood:'working',time:2000,text:'Order #142 · Refund approved · Transfer pending'},
  {at:2,title:'Draft',mood:'speaking',time:3400,text:'“Your refund has been approved. We’ll let you know when the transfer is complete.”'},
  {at:3,mood:'waiting',ask:'Approve draft',text:'Waiting for your approval. Nothing has been sent.'},
  {at:4,mood:'done',text:'Draft approved in this demo. No message was sent.'}
 ]
}})
