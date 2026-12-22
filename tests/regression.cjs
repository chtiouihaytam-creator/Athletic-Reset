const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const html=readFileSync('index.html','utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(script);
new vm.Script(readFileSync('sw.js','utf8'));
const data=script.slice(script.indexOf('const LV='),script.indexOf('const FIG='));
const merge=script.slice(script.indexOf('const merge='),script.indexOf('function calcLast'));
const timers=script.slice(script.indexOf('/* run timer */'),script.indexOf('/* events */'));
const nodes=new Map();
const node=id=>{if(!nodes.has(id))nodes.set(id,{textContent:'',style:{},value:'0',addEventListener(){}});return nodes.get(id)};
let visible=true,clock=100000;
const context=vm.createContext({console,Date:{now:()=>clock},setInterval:()=>1,clearInterval(){},navigator:{},beep(){},ac:()=>({resume(){}}),$:id=>visible?node(id):null,ls:{get:(k,d)=>d,set(){}},esc:String});
vm.runInContext(data+merge+'\nlet lvA=0; const fmt=s=>String(s);\n'+timers,context);
const run=s=>vm.runInContext(s,context);
assert.equal(run('merge(D.a.b[0].x[2],2).s'),3,'Pogo level 3 has three sets');
assert.equal(run('merge(D.a.b[2].x[0],1).s'),4,'Box jump level 2 has four sets');
assert.equal(run('merge(D.a.b[3].x[0],2).s'),4,'Explicit top/back-off count is retained');
run('runInit();runOn=true;runEnd=Date.now()+300000');
clock+=10000;
run('runStep()');
assert.equal(run('runLeft'),290);
visible=false;clock+=300000;
run('runStep()');
assert.equal(run('runIdx'),1,'Timer advances while another tab is open');
visible=true;
run('runInit()');
assert.equal(run('runIdx'),1,'Returning does not reset the timer');
clock+=10000000;run('runStep()');
assert.equal(run('runOn'),false);
assert.equal(run('runLeft'),0);
run('runBuild()');
assert.equal(run('runIdx'),0);
assert.equal(run('runLeft'),300);
console.log('Passed: JavaScript syntax, level set counts, hidden-tab timer, return, completion and restart.');
const validation=script.slice(script.indexOf('function validateBackup'),script.indexOf('function restoreBackup'));
vm.runInContext(validation,context);
const backup=data=>JSON.stringify({app:'athletic-reset',v:2,data});
context.sample=backup({'ar_lvA':'2','ar_log':JSON.stringify({'a-b1@1':{'2026-12-13':75.5}}),'ar_ticks_2026-12-13':JSON.stringify({'a-b1':[true,null,false],'kg-a-b1@1':'75,5'})});
assert.equal(run('validateBackup(sample).length'),3);
for(const data of [{'ar_lvA':'9'},{'ar_log':'[]'},{'ar_run0':'-1'},{'ar_unknown':'{}'},{'ar_ticks_2026-12-13':'{"__proto__":[]}'},{'ar_log':'{"a-b1@1":{"2026-12-13":-5}}'}]){
 context.sample=backup(data);assert.throws(()=>run('validateBackup(sample)'));
}
const figures=script.slice(script.indexOf('const FIG='),script.indexOf('const yt='));
vm.runInContext(figures,context);
assert.ok(run('FIG.svg("hip9090").includes("<svg")'));
assert.ok(run('FIG.svg("openBook").includes("<svg")'));
assert.equal(run('Object.values(D).flatMap(d=>(d.b||[]).flatMap(b=>b.x.flatMap(x=>[x,...(x.L||[]).filter(Boolean)]))).filter(x=>x.f&&!FIG.names.includes(x.f)).length'),0);
console.log('Passed: legacy backup validation, invalid backup rejection and illustration coverage.');
assert.equal(run('ORDER.length'),7,'Gym plan retains the seven existing tabs');
assert.equal(run('ORDER.every(key=>ALT[key].length===3)'),true);
assert.equal(run('allExercises().length'),run('new Set(allExercises().map(x=>x.id)).size'),'Exercise IDs are unique');
assert.equal(run('allExercises().every(x=>FIG.names.includes(x.f))'),true,'Every exercise has a figure');
for(const name of run('FIG.names')){
 context.figureName=name;
 assert.equal(run('FIG.frame(figureName)===FIG.frame(figureName,1)'),false,`${name} has two poses`);
 assert.equal(run('FIG.svg(figureName).includes("<animate ")'),true,`${name} animates`);
 assert.equal(run('/NaN|undefined|Infinity/.test(FIG.svg(figureName))'),false,`${name} has valid coordinates`);
}
const selectFunction=script.slice(script.indexOf('function replacing'),script.indexOf('let moving'));
const exerciseRenderer=script.slice(script.indexOf('function exHtml'),script.indexOf('let motionObserver'));
vm.runInContext('let choices={},ticks={},last={};const lvOf=()=>0;const yt=q=>q;'+selectFunction+exerciseRenderer,context);
assert.equal(run('isSelected(D.a.b[0].x[0])'),true);
assert.equal(run('isSelected(ALT.a[0])'),false);
assert.equal(run('/class="dot"/.test(exHtml(ALT.a[0],0,"","k"))'),false,'Unselected alternatives do not contribute sets');
run('choices[ALT.a[0].id]=true');
assert.equal(run('exHtml(ALT.a[0],0,"","k").match(/class="dot"/g).length'),3);
run('choices[D.a.b[0].x[0].id]=false');
assert.equal(run('/class="dot"/.test(exHtml(D.a.b[0].x[0],0,"","a"))'),false,'Deselected originals do not contribute sets');
context.sample=backup({'ar_choices':'{"a-w1":false,"a-alt1":true,"r-main":false}','ar_motion':'false'});
assert.equal(run('validateBackup(sample).length'),2);
for(const data of [{'ar_choices':'{"fake":true}'},{'ar_choices':'{"a-alt1":"true"}'},{'ar_motion':'1'}]){
 context.sample=backup(data);assert.throws(()=>run('validateBackup(sample)'));
}
console.log('Passed: 21 alternatives, unique exercise IDs, animation coverage, selection defaults, progress exclusion, settings backup.');

assert.equal(run('HOLIDAY_ORDER.join(",")'),'urlaub,flow,power,seil,frei');
assert.equal(run('modeFor("b")'),'gym');
assert.equal(run('modeFor("power")'),'holiday');
assert.equal(run('Object.values(HOLIDAY_WEEK).filter(k=>k==="frei").length'),2);
assert.equal(run('sessionBlocks("frei",0,0).length'),0);
assert.equal(run('ORDER.slice(0,5).every(k=>D[k].b.some(b=>b.x.some(x=>x.f==="hang")))'),true,'All gym sessions keep a Dead Hang');
assert.equal(run('HOLIDAY_ORDER.every(k=>D[k].b.every(b=>b.x.every(x=>x.f!=="hang")))'),true);
const times=['urlaub','flow','power','seil'].flatMap(k=>[0,1,2].flatMap(a=>[0,1,2].map(n=>run('sessionBlocks('+JSON.stringify(k)+','+a+','+n+').reduce((sum,b)=>sum+b.s,0)'))));
assert.equal(Math.min(...times),45*60);
assert.equal(Math.max(...times),57*60);
assert.equal(run('Object.values(ALT).flat().every(x=>!x.replaces||x.replaces.every(id=>exerciseIds.has(id)))'),true,'Holiday replacement IDs exist');
run('choices[ALT.power[0].id]=true');
assert.equal(run('isSelected(ALT.power[0])'),true);
assert.equal(run('ALT.power[0].replaces.every(id=>!isSelected({id}))'),true);
context.sample=backup({'ar_mode':'"holiday"','ar_holidayA':'1','ar_holidayK':'2','ar_choices':'{"u-power9":false,"u-power10":true,"u-altpower1":true}'});
assert.equal(run('validateBackup(sample).length'),4);
for(const data of [{'ar_mode':'"not a mode"'},{'ar_holidayA':'9'},{'ar_holidayK':'"2"'}]){
 context.sample=backup(data);assert.throws(()=>run('validateBackup(sample)'));
}
console.log('Passed: separate modes, five Holiday tabs, two recovery days, all 36 level combinations at 45–57 minutes, substitution, Dead Hangs and old Holiday backups.');
