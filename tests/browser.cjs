const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site");
const prefix="/spline-press-studio/";
const files=fs.readdirSync(root,{recursive:true});
const known=new Set(files.filter(f=>fs.statSync(path.join(root,f)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",
  ".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  const ok=known.has(file);
  if(!ok) file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});
async function fit(page,width,motion) {
  const f=await page.evaluate(()=>{
    const offenders=[...document.querySelectorAll("body *")].filter(e=>{
      const r=e.getBoundingClientRect();
      return r.width>0&&r.height>0&&r.right>innerWidth+.5;
    }).slice(0,10).map(e=>({tag:e.tagName,id:e.id,
      right:Math.round(e.getBoundingClientRect().right)}));
    return {ok:document.documentElement.scrollWidth<=innerWidth,
      viewport:innerWidth,scroll:document.documentElement.scrollWidth,offenders};
  });
  assert.equal(f.ok,true,"Viewport "+width+" "+motion+" "+JSON.stringify(f));
}
async function journey(browser,url,width,motion) {
  const ctx=await browser.newContext({
    viewport:{width,height:850},hasTouch:width<=390,reducedMotion:motion
  });
  const page=await ctx.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]) {
    assert.equal((await page.goto(url+route)).status(),200);
    assert.equal(await page.locator("main h1").count(),1);
    await fit(page,width,motion);
    for(const img of await page.locator("main img").all()){
      await img.waitFor({state:"visible"});
      assert.ok(await img.evaluate(x=>x.complete&&x.naturalWidth>0));
    }
  }
  assert.equal((await page.goto(url+"bench.html")).status(),200);
  const l=id=>page.locator("#"+id),read=id=>l(id).textContent();
  await l("diagram").waitFor({state:"visible"});
  await l("left").waitFor({state:"visible"});
  async function receipt(point,left,right,x,y,lv=true,rv=true){
    assert.equal(await read("point"),point);
    assert.equal(await read("left-end"),point);
    assert.equal(await read("right-start"),point);
    assert.equal(await l("left").getAttribute("d"),left);
    assert.equal(await l("right").getAttribute("d"),right);
    assert.equal(Number(await l("split-point").getAttribute("cx")),x);
    assert.equal(Number(await l("split-point").getAttribute("cy")),y);
    for(const [id,shown] of [["left",lv],["right",rv]]){
      const info=await l(id).evaluate(e=>{
        const s=getComputedStyle(e),r=e.getBoundingClientRect();
        return {visible:s.visibility==="visible",stroke:s.stroke,length:e.getTotalLength(),
          width:r.width,height:r.height};
      });
      assert.equal(info.visible,shown);
      if(shown){
        assert.ok(info.length>0&&info.width>0&&info.height>0&&info.stroke!=="none");
      }else assert.equal(info.length,0);
    }
  }
  const original="M 30 200 C 90 20 230 260 290 80";
  const left="M 30 200 C 60 110 110 125 160 140";
  const right="M 160 140 C 210 155 260 170 290 80";
  assert.equal(await l("original").getAttribute("d"),original);
  await receipt("160.00, 140.00",left,right,160,140);
  await l("position").focus();
  await page.keyboard.press("Home");
  assert.equal(await l("left").getAttribute("d"),left);
  const apply=page.getByRole("button",{name:"Apply split"});
  if(width<=390) await apply.tap(); else await apply.click();
  await receipt("30.00, 200.00","M 30 200 C 30 200 30 200 30 200",original,30,200,false,true);
  assert.equal(await read("condition"),"Left segment collapsed at start");
  await l("position").focus();
  await page.keyboard.press("End");
  await apply.click();
  await receipt("290.00, 80.00",original,"M 290 80 C 290 80 290 80 290 80",290,80,true,false);
  assert.equal(await read("condition"),"Right segment collapsed at end");
  await l("undo").click();
  await receipt("30.00, 200.00","M 30 200 C 30 200 30 200 30 200",original,30,200,false,true);
  await l("reset").click();
  await receipt("160.00, 140.00",left,right,160,140);
  assert.ok(await l("undo").isDisabled());
  await l("curve").selectOption("loop");
  assert.equal(await l("original").getAttribute("d"),original);
  await apply.click();
  await receipt("160.00, 61.25","M 160 230 C 90 117.5 125 61.25 160 61.25",
    "M 160 61.25 C 195 61.25 230 117.5 160 230",160,61.25);
  assert.equal(await l("original").getAttribute("d"),"M 160 230 C 20 5 300 5 160 230");
  await page.locator("summary").click();
  assert.ok(await l("left-controls").isVisible());
  assert.ok((await read("left-controls")).includes("90.00, 117.50"));
  await fit(page,width,motion);
  await page.goto(url+"work.html");
  await page.getByRole("link",{name:"Open Hook / 02 ↗"}).click();
  await page.waitForURL("**/bench.html#hook");
  await l("left").waitFor({state:"visible"});
  await receipt("175.66, 75.70","M 35 55 C 96.25 50 143.125 59.375 175.65625 75.703125",
    "M 175.65625 75.703125 C 273.25 124.6875 241.75 236.25 82 210",175.65625,75.703125);
  assert.equal(await l("position").inputValue(),"25");
  await fit(page,width,motion);
  assert.equal((await page.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await ctx.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const browser=await chromium.launch({
    executablePath:process.env.CHROMIUM_PATH,headless:true,args:["--no-sandbox"]
  });
  try {
    const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [1280,768,390,320]) {
      for(const motion of ["reduce","no-preference"]) await journey(browser,url,width,motion);
    }
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
