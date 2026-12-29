const freeze=points=>Object.freeze(points.map(p=>Object.freeze(p)));
export const CURVES=Object.freeze({
  ribbon:freeze([[30,200],[90,20],[230,260],[290,80]]),
  hook:freeze([[35,55],[280,35],[295,245],[82,210]]),
  loop:freeze([[160,230],[20,5],[300,5],[160,230]]),
  flare:freeze([[35,220],[35,220],[220,25],[285,95]])
});
export const DEFAULT=Object.freeze({curve:"ribbon",position:50});
export const PRESETS=Object.freeze({
  ribbon:DEFAULT,hook:Object.freeze({curve:"hook",position:25}),
  loop:Object.freeze({curve:"loop",position:50}),
  flare:Object.freeze({curve:"flare",position:75})
});
export function normalize(raw={}){
  const p=Number(raw.position);
  return {
    curve:Object.hasOwn(CURVES,raw.curve)?raw.curve:"ribbon",
    position:Number.isFinite(p)?Math.min(100,Math.max(0,Math.round(p))):50
  };
}
const lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export function split(points,t){
  if(points.length!==4||points.some(p=>p.length!==2||p.some(x=>!Number.isFinite(x))))
    throw new RangeError("Expected four finite two-dimensional points");
  if(!Number.isFinite(t)||t<0||t>1) throw new RangeError("Expected parameter in 0–1");
  const [p0,p1,p2,p3]=points;
  const q0=lerp(p0,p1,t),q1=lerp(p1,p2,t),q2=lerp(p2,p3,t);
  const r0=lerp(q0,q1,t),r1=lerp(q1,q2,t),s=lerp(r0,r1,t);
  return {q:[q0,q1,q2],r:[r0,r1],point:s,left:[p0,q0,r0,s],right:[s,r1,q2,p3]};
}
export const path=points=>"M "+points[0].join(" ")+" C "+points.slice(1).map(p=>p.join(" ")).join(" ");
export function measure(raw){
  const s=normalize(raw),points=CURVES[s.curve],t=s.position/100;
  return {...s,t,points,...split(points,t)};
}
export function createBench(input=DEFAULT){
  let current=normalize(input),history=[];
  return Object.freeze({
    get state(){return {...current};},
    get depth(){return history.length;},
    apply(raw){
      const next=normalize(raw);
      if(JSON.stringify(next)===JSON.stringify(current)) return false;
      history.push(current);
      if(history.length>32) history.shift();
      current=next;
      return true;
    },
    undo(){
      if(!history.length) return false;
      current=history.pop();
      return true;
    },
    reset(){current=normalize(input);history=[];}
  });
}
