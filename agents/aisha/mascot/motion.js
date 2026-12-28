// One persistent rig. A blink masks the expression switch without restarting the float.
const poseNames=['ready','working','waiting','speaking','done','vibing','asleep']
function mountMascot(root){
 const layers='agents/aisha/mascot/layers/'
 const part=name=>'<image class="'+name+'" width="900" height="1000" href="'+layers+name+'.png"/>'
 root.innerHTML='<svg aria-hidden="true" viewBox="-30 -55 960 1150">'+part('shadow')+
 '<g class="hover"><g class="tilt">'+part('body')+part('body-asleep')+part('halo-gold')+part('headphones')+
 '<g class="face" fill="#935d05" stroke="#935d05" stroke-width="28" stroke-linecap="round"></g>'+
 '<g class="notes" fill="#ffd87a" font-family="serif" font-size="105"><text x="30" y="335">♪</text><text x="775" y="268">♫</text></g>'+
 '<text class="zzz" fill="#ffe2a4" font-size="67" x="660" y="245">z Z</text></g></g>'+
 '<g class="voice">'+Array.from({length:11},(_,i)=>'<rect x="'+(239+i*40)+'" y="982" width="22" height="90" rx="11" style="animation-delay:-'+(i*.211)+'s"/>').join('')+'</g></svg>'
 const face=root.querySelector('.face')
 const eyes={
 ready:'<rect x="352" y="505" width="60" height="154" rx="30"/><rect x="514" y="509" width="57" height="146" rx="28"/>',
 working:'<path d="M326 548l104 28a54 54 0 0 1-104-28M508 576l104-28a54 54 0 0 1-104 28"/>',
 waiting:'<rect x="355" y="524" width="49" height="127" rx="10"/><rect x="501" y="524" width="49" height="127" rx="10"/>',
 done:'<path stroke-width="28" fill="none" d="M320 603q50-101 100 0M504 603q50-101 100 0"/>',
 asleep:'<path stroke-width="21" fill="none" d="M323 615q49 33 98 0M501 615q49 33 98 0"/>'
 }
 eyes.speaking=eyes.ready;eyes.vibing=eyes.asleep
 let current,change
 function set(mood){
  if(!poseNames.includes(mood)||mood===current)return
  clearTimeout(change)
  const redraw=()=>{face.innerHTML=eyes[mood];root.dataset.mood=mood;face.classList.remove('shut')}
  if(!current||reduced)redraw()
  else{face.classList.add('shut');change=setTimeout(redraw,145)}
  current=mood
 }
 set('ready')
 return set
}
