// The list of agents. Every folder in agents/ adds itself here, so the viewer never needs to know their names.
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const agents={}
function agent(id,parts){agents[id]=Object.assign(agents[id]||{id},parts)}

// Puts a mascot tag such as <hawk-bot> on the page and returns a function that changes its mood.
// change: the little movement that hides the switch. It is different for each agent.
function mountBot(tag,change){
 return root=>{
  const bot=document.createElement(tag)
  root.append(bot)
  return mood=>{
   if(bot.mood===mood)return
   bot.mood=mood
   if(!reduced)bot.animate(change.frames,change.timing)
  }
 }
}

// Reads a line out loud with the browser's own voice. Each agent has its own pitch and speed.
const speaker={
 turn:0,
 stop(){this.turn++;if('speechSynthesis' in window)speechSynthesis.cancel()},
 say({text,pitch,rate},done){
  this.stop()
  const turn=this.turn,guess=text.split(' ').length*330/rate+900
  const voices='speechSynthesis' in window?speechSynthesis.getVoices():[]
  const finish=()=>{clearTimeout(timer);if(turn===this.turn){this.turn++;done()}}
  const timer=setTimeout(finish,voices.length?guess*3:guess) // no voice on this device: still show the line
  if(!voices.length)return
  const words=new SpeechSynthesisUtterance(text)
  words.lang='en-US';words.pitch=pitch;words.rate=rate
  words.onend=words.onerror=finish
  speechSynthesis.speak(words)
 }
}
if('speechSynthesis' in window)speechSynthesis.getVoices() // asks early, because voices load late
