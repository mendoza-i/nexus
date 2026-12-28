// Runs an agent's demo one step at a time. Only a click can move past a step that has "ask".
function runHarness(steps,onChange){
 let index=0,clock,running=false
 const last=steps.length-1
 const update=()=>onChange(index,running)
 function stop(){clearTimeout(clock);running=false}
 function advance(){
  running=!steps[index].ask&&index<last
  update()
  if(running)clock=setTimeout(()=>{index++;advance()},steps[index].time)
 }
 return {
  stop,
  reset(){stop();index=0;update()},
  action(){
   if(running){stop();update();return}
   if(index===last){index=0;update();return}
   if(steps[index].ask)index++
   advance()
  }
 }
}
