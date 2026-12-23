;(()=>{
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),{sin,cos,PI}=Math
canvas.width=canvas.height=1200
const dots=[]
for(let i=0;i<640;i++){
 let t=i*PI/320,r=2+.88*cos(3*t),a=2*t+.4
 for(let j=0;j<66;j++){
 let u=j*PI/33+t*3,w=.69+.045*sin(8*u+6*t)+.025*Math.random()
 if(Math.random()<.06)w+=Math.random()*.46
 dots.push([(r+w*cos(u))*cos(a),(r+w*cos(u))*sin(a),1.15*sin(3*t)+w*sin(u),.3+.7*Math.random()])
 }}
let target=0,tilt=0,last=-100
const still=matchMedia('(prefers-reduced-motion: reduce)').matches
onpointermove=e=>target=e.clientX/innerWidth-.5
const track=document.querySelector('main')
function draw(ms){
 if(!still)requestAnimationFrame(draw)
 if(ms-last<40||(!still&&(track.scrollLeft>=track.clientWidth||track.classList.contains("moving"))))return
 last=ms;tilt+=(target-tilt)*.07
 let t=ms*.00011+.18,c=cos(t),s=sin(t),k=.57+tilt+.22*sin(t*2),d=cos(k),f=sin(k)
 ctx.clearRect(0,0,1200,1200);ctx.globalCompositeOperation='lighter'
 ctx.fillStyle='#ff2513'
 for(let i=0;i<dots.length;i++){
 let [x,y,z,l]=dots[i],X=x*c-y*s,Y=x*s+y*c,Z=Y*f+z*d,h=(Z+4)/8,size=1.3+3*h
 ctx.globalAlpha=l*(.14+.85*h)
 ctx.fillRect(600+X*142,600+(Y*d-z*f)*142,size,size)
 }}
draw(0)

})();
