import {PRESETS,createBench,measure,path} from "./model.mjs";
const $=id=>document.getElementById(id);
const preset=location.hash.slice(1);
const bench=createBench(Object.hasOwn(PRESETS,preset)?PRESETS[preset]:PRESETS.ribbon);
const points=p=>p.map(v=>v.join(",")).join(" ");
const receipt=p=>p.map(x=>x.toFixed(2)).join(", ");
function sync(){
  $("curve").value=bench.state.curve;
  $("position").value=String(bench.state.position);
  $("position-out").textContent=$("position").value+"%";
}
function render(msg){
  const m=measure(bench.state);
  $("original").setAttribute("d",path(m.points));
  $("left").setAttribute("d",path(m.left));
  $("right").setAttribute("d",path(m.right));
  $("left").setAttribute("visibility",m.t===0?"hidden":"visible");
  $("right").setAttribute("visibility",m.t===1?"hidden":"visible");
  $("control").setAttribute("points",points(m.points));
  $("first-lerp").setAttribute("points",points(m.q));
  $("second-lerp").setAttribute("points",points(m.r));
  $("split-point").setAttribute("cx",String(m.point[0]));
  $("split-point").setAttribute("cy",String(m.point[1]));
  $("point").textContent=receipt(m.point);
  $("left-end").textContent=receipt(m.left[3]);
  $("right-start").textContent=receipt(m.right[0]);
  $("applied").textContent=m.curve+" / "+m.position+"%";
  $("condition").textContent=m.t===0?"Left segment collapsed at start":
    m.t===1?"Right segment collapsed at end":"Two contiguous cubic segments";
  $("left-controls").textContent=m.left.map(receipt).join(" / ");
  $("right-controls").textContent=m.right.map(receipt).join(" / ");
  $("history").textContent=bench.depth;
  $("undo").disabled=!bench.depth;
  $("title-curve").textContent=m.curve+" cubic subdivision at "+m.position+" percent";
  $("status").textContent=msg;
}
$("form").addEventListener("input",()=>{
  $("position-out").textContent=$("position").value+"%";
  $("status").textContent="Draft changed. Apply to subdivide.";
});
$("form").addEventListener("submit",e=>{
  e.preventDefault();
  const changed=bench.apply({curve:$("curve").value,position:$("position").value});
  sync();
  render(changed?"Subdivision registered.":"No change.");
});
$("undo").addEventListener("click",()=>{
  bench.undo();
  sync();
  render("Previous subdivision restored.");
});
$("reset").addEventListener("click",()=>{
  bench.reset();
  sync();
  render("Opening subdivision restored.");
});
sync();
render("Opening subdivision.");
