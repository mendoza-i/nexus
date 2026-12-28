// A local simulation. The map is a triangle, like Hawk.
agent('hawk',{harness:{
 outline:[0,1,3],
 rooms:[
  {name:'Every hour',icon:'clock',tone:'#ffd36b',place:[16,20,18,11],about:'Wakes Hawk up. It never skips a round.'},
  {name:'Websites',icon:'web',tone:'#76ead3',place:[84,20,82,11],about:'Every page and every link that Hawk has to check.'},
  {name:'Hawk',place:[50,41,50,37],about:'Compares what it sees now with the last round.'},
  {name:'You',icon:'person',tone:'#ffb085',place:[50,83,50,85],about:'You get the report and decide. Hawk never changes a website by itself.'},
  {name:'Cause',icon:'eye',tone:'#69e6a5',place:[72,60,82,62],about:'Reads the error to find out why a page is down.'},
  {name:'Last round',icon:'store',tone:'#9ebdff',tool:true,place:[28,60,18,62],about:'What every website looked like an hour ago.'}
 ],
 wires:[{from:0,to:1},{from:1,to:2},{from:2,to:3},{from:3,to:4},{from:5,to:2,tool:true}],
 steps:[
  {at:0,mood:'perched',time:1500,text:'10:00. Time for a round.'},
  {at:1,mood:'hunting',time:3600,text:'Checking 3 websites. Site 1 is fine.'},
  {at:2,mood:'locked',time:2400,text:'Wait. Site 2 is not answering.',lit:[1,4]},
  {at:2,mood:'alarm',time:2600,text:'Site 2 is down. Error 503.',lit:[2]},
  {at:3,mood:'curious',ask:'Look closer',text:'Should I find out why? I’ll only look. I won’t touch it.'},
  {at:4,mood:'diving',time:3000,text:'Going in.'},
  {at:4,mood:'caught',text:'Found it: the hosting plan ended last night. Renew it and the site comes back.'}
 ]
}})
