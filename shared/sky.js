const $=s=>document.querySelector(s)
function sky(){
const a=$('.sky'),w=a.clientWidth,h=a.clientHeight,scale=Math.min(globalThis.devicePixelRatio||1,2)
a.width=w*scale;a.height=h*scale
const g=a.getContext('2d');g.scale(scale,scale)
let seed=6027
const r=()=> (seed=seed*16807%2147483647)/2147483647
g.fillStyle='#050710';g.fillRect(0,0,w,h)
const halo=g.createRadialGradient(w/2,h*.53,0,w/2,h*.53,Math.min(w*.76,h*.83))
halo.addColorStop(0,'#10192b');halo.addColorStop(.68,'#090e1d');halo.addColorStop(1,'#050710')
g.fillStyle=halo;g.fillRect(0,0,w,h)
for(let k=0;k<Math.max(95,w*h/4700);k++){
 let x=r()*w,y=r()*h,edge=Math.abs(x/w-.5)*2
 if(edge<.39&&y<h*.25)continue
 let bright=r(),big=bright>.96&&edge>.63
 let radius=big?1.1:.35+r()*.65
 g.globalAlpha=(.3+.7*edge)*(.22+.62*bright)
 g.fillStyle=k%6?'#d0dfff':'#80e8db'
 g.beginPath();g.arc(x,y,radius,0,Math.PI*2);g.fill()
 if(big){g.globalAlpha*=.68;g.fillRect(x-.55,y-3.6,1.1,7.2);g.fillRect(x-2.7,y-.55,5.4,1.1)}
}
g.globalAlpha=1
}
sky();addEventListener('resize',sky)
