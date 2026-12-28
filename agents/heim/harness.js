// A local simulation. The map is a hexagon with six rooms, like Heim.
agent('heim',{harness:{
 outline:[0,1,2,3,4,5],
 rooms:[
  {name:'You',icon:'person',tone:'#ffb085',place:[21,48,50,10],about:'You ask in normal words. Heim also comes back here when it needs you.'},
  {name:'Notes',icon:'note',tone:'#ffd36b',place:[36,18,84,28],about:'Everything you wrote down about a project.'},
  {name:'Files',icon:'file',tone:'#76ead3',place:[64,18,84,65],about:'Logos, pictures and finished work.'},
  {name:'Answer',icon:'door',tone:'#69e6a5',place:[79,48,50,85],about:'Heim opens this door only when it is sure.'},
  {name:'Links',icon:'link',tone:'#9ebdff',place:[64,79,16,65],about:'Where every website and repo lives.'},
  {name:'Choices',icon:'check',tone:'#bda8ff',place:[36,79,16,28],about:'What you decided before, so you never have to answer twice.'},
  {name:'Heim',place:[50,47,50,46],about:'Keeps every room in order and holds the only key.'}
 ],
 wires:[0,1,2,3,4,5].map(from=>({from,to:6})),
 steps:[
  {at:0,mood:'home',time:2200,text:'“Where is the logo for the café website?”',lit:[0]},
  {at:6,mood:'unlocking',time:5700,text:'Opening every room.'},
  {at:2,mood:'unsure',time:2800,text:'Two files look right. I won’t guess.',lit:[2]},
  {at:0,mood:'knocking',ask:'The newer one',text:'Knock, knock. Do you want the older logo or the newer one?',lit:[0]},
  {at:3,mood:'found',time:3000,text:'Here it is: logo-new.svg, saved on Monday.',lit:[2,3]},
  {at:5,mood:'collecting',text:'I saved your choice. Next time I won’t have to ask.',lit:[5]}
 ]
}})
