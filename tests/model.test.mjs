import test from "node:test";
import assert from "node:assert/strict";
import {CURVES,DEFAULT,normalize,split,measure,path,createBench} from "../site/model.mjs";
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+" != "+b);
function bernstein(p,t){
  const u=1-t;
  return [0,1].map(k=>u**3*p[0][k]+3*u*u*t*p[1][k]+3*u*t*t*p[2][k]+t**3*p[3][k]);
}
function pair(a,b){a.forEach((v,i)=>near(v,b[i]));}
test("independent Bernstein and recomposed cubic subdivision",()=>{
  const samples=[0,.1,.25,.5,.75,.9,1];
  const degenerate=[[55,60],[55,60],[55,60],[55,60]];
  let settings=0,comparisons=0;
  for(const points of [...Object.values(CURVES),degenerate])
  for(let p=0;p<=100;p++){
    const t=p/100,m=split(points,t);
    pair(m.point,bernstein(points,t));
    pair(m.left[0],points[0]);
    pair(m.right[3],points[3]);
    pair(m.left[3],m.right[0]);
    for(const v of samples){
      pair(bernstein(m.left,v),bernstein(points,v*t));
      pair(bernstein(m.right,v),bernstein(points,t+v*(1-t)));
      comparisons+=2;
    }
    if(p===0){
      assert.ok(m.left.every(q=>q[0]===points[0][0]&&q[1]===points[0][1]));
      assert.deepEqual(m.right,points);
    }
    if(p===100){
      assert.deepEqual(m.left,points);
      assert.ok(m.right.every(q=>q[0]===points[3][0]&&q[1]===points[3][1]));
    }
    settings++;
  }
  assert.equal(settings,505);
  assert.equal(comparisons,7070);
});
test("exact default attributes and transaction boundaries",()=>{
  const m=measure(DEFAULT);
  assert.deepEqual(m.point,[160,140]);
  assert.equal(path(m.left),"M 30 200 C 60 110 110 125 160 140");
  assert.equal(path(m.right),"M 160 140 C 210 155 260 170 290 80");
  assert.deepEqual(normalize({curve:"__proto__",position:999}),{curve:"ribbon",position:100});
  assert.throws(()=>split([],0));
  assert.throws(()=>split(CURVES.ribbon,2));
  const b=createBench();
  assert.equal(b.apply(DEFAULT),false);
  assert.ok(b.apply({curve:"loop",position:0}));
  assert.ok(b.undo());
  assert.deepEqual(b.state,DEFAULT);
  for(let i=0;i<40;i++) b.apply({...DEFAULT,position:i});
  assert.equal(b.depth,32);
  b.reset();
  assert.deepEqual(b.state,DEFAULT);
  assert.equal(b.depth,0);
});
