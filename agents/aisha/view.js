// Aisha: the calm helper. Soft, patient, and she types her words one letter at a time.
agent('aisha',{
 name:'Aisha',tone:'#ffdb87',picture:'agents/aisha/mascot/moods/aisha-ready.svg',
 lines:['Speaks short replies aloud','Pauses for your approval','Changes mood as she works'],write:'type',
 hello:{text:'Hi, I’m Aisha. Take your time. I’ll wait for your OK.',pitch:1.15,rate:.98},
 moods:poseNames.map(name=>({name,label:name[0].toUpperCase()+name.slice(1)})),
 rest:'ready',talk:'speaking',hover:'vibing',antics:['working','vibing'],
 mount:mountMascot,
 // on her card she is a picture, so changing her mood means changing the picture
 card(art){
  const img=new Image();img.alt='';art.append(img)
  let wanted
  return mood=>{
   wanted=mood
   const next=new Image();next.src='agents/aisha/mascot/moods/aisha-'+mood+'.svg'
   next.decode().then(()=>{if(wanted===mood)img.src=next.src}).catch(()=>{img.src=next.src})
  }
 },
 enter:{ // she glides in
  land:[{transform:'none'}],flight:{duration:640,easing:'cubic-bezier(.22,.8,.2,1)'},
  frames:[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],timing:{duration:420,easing:'ease-out'}
 }
})
