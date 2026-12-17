// Money, reference model and role invariants in the packaged file.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const script=html.split("<script>'use strict';")[1].split("\nconst $=id")[0];
const runtime={structuredClone};
vm.runInNewContext(script+'\nthis.lib={seed,audit,transact,books,rank,quote,cents,scenario,DATA}',runtime);
const {seed,audit,transact,books,rank,quote,cents,scenario,DATA}=runtime.lib;
const refs={"profiles":12045,"max_logit_error":7.363804011006891e-12,"synthetic":[{"values":[1,0,1,20,1,3],"expected":-0.5799919164967677},{"values":[2,6,1,1,1,2],"expected":-0.5190611077497675},{"values":[1,24,2,1,1,1],"expected":-0.13729613457376774},{"values":[2,255,2,2,1,2],"expected":0.16701093751223214},{"values":[1,6,3,2,2,1],"expected":-0.310453446582768},{"values":[2,24,3,2,2,2],"expected":-0.15864862468976781},{"values":[1,255,4,3,2,1],"expected":0.3160354303802323},{"values":[2,4,4,20,2,3],"expected":-0.11010621358776759},{"values":[1,24,1,3,3,1],"expected":-0.8855970107967679},{"values":[2,255,1,1,3,2],"expected":-1.910983992281767},{"values":[1,4,2,1,3,1],"expected":-1.7555998630797685},{"values":[2,13,2,1,3,2],"expected":-1.101405540739768},{"values":[1,255,3,2,1,1],"expected":-0.10767365014476787},{"values":[2,4,3,2,1,2],"expected":-0.5597572016007673},{"values":[1,13,4,20,1,3],"expected":0.3706212666442323},{"values":[2,95,4,3,1,2],"expected":-0.16698891002376767},{"values":[1,4,1,3,2,1],"expected":0.2791468420812323},{"values":[2,13,1,3,2,2],"expected":-0.10925969722476744},{"values":[1,95,2,1,2,1],"expected":-0.43617726632776765},{"values":[2,3,2,1,2,2],"expected":-1.5349222393367687},{"values":[1,13,3,1,3,1],"expected":-1.3167419553657682},{"values":[2,95,3,20,3,3],"expected":-0.9371734663627669},{"values":[1,3,4,2,3,1],"expected":-1.3793894478177673},{"values":[2,12,4,2,3,2],"expected":-1.230701335413768},{"values":[1,95,1,3,1,1],"expected":-0.20519324889376764},{"values":[2,3,1,3,1,2],"expected":-0.8506517261737678},{"values":[1,12,2,3,1,1],"expected":0.39392647578323225},{"values":[2,61,2,1,1,2],"expected":-0.2932348567797676},{"values":[1,3,3,20,2,3],"expected":-0.4974692356997678},{"values":[2,12,3,1,2,2],"expected":-0.4829197746987677},{"values":[1,61,4,2,2,1],"expected":-0.5336896225817679},{"values":[2,2,4,2,2,2],"expected":-2.14725286540277},{"values":[1,12,1,2,3,1],"expected":-1.415516979387767},{"values":[2,61,1,3,3,2],"expected":-1.7073968545777685},{"values":[1,2,2,3,3,1],"expected":-1.1449418372387683},{"values":[2,11,2,20,3,3],"expected":-0.5862807732727685},{"values":[1,61,3,1,1,1],"expected":-0.5889582775437677},{"values":[2,2,3,1,1,2],"expected":-2.455264224750768},{"values":[1,11,4,1,1,1],"expected":-0.38945337837476796},{"values":[2,60,4,2,1,2],"expected":-0.22959192557176775},{"values":[1,2,1,2,2,1],"expected":-0.8263760199707675},{"values":[2,11,1,2,2,2],"expected":-0.6008380110697671},{"values":[1,60,2,20,2,3],"expected":0.5717241364532327},{"values":[2,1,2,3,2,2],"expected":-1.7417601021637668},{"values":[1,11,3,3,3,1],"expected":-0.7195264836817679},{"values":[2,60,3,1,3,2],"expected":-1.5615633356717682},{"values":[1,1,4,1,3,1],"expected":-2.5220594631007667},{"values":[2,7,4,1,3,2],"expected":-1.6488512777227686},{"values":[1,60,1,2,1,1],"expected":-0.7223963004237669},{"values":[2,1,1,20,1,3],"expected":-0.5444651193117679},{"values":[1,7,2,2,1,1],"expected":0.03786424770923217},{"values":[2,25,2,3,1,2],"expected":0.21152563393523227},{"values":[1,1,3,3,2,1],"expected":-1.586279647287767},{"values":[2,7,3,3,2,2],"expected":0.03724532762423228},{"values":[1,25,4,1,2,1],"expected":-0.5119721757367678},{"values":[2,0,4,1,2,2],"expected":-2.545402399606768},{"values":[1,7,1,20,3,3],"expected":-0.7316906214467682},{"values":[2,25,1,2,3,2],"expected":-1.5767031632517672},{"values":[1,0,2,2,3,1],"expected":-2.0600550280827665},{"values":[2,6,2,2,3,2],"expected":-1.4339289255877685},{"values":[1,25,3,3,1,1],"expected":0.17298562483023233},{"values":[2,0,3,3,1,2],"expected":-1.9834264963047668},{"values":[1,6,4,3,1,1],"expected":0.19934473946123227},{"values":[2,24,4,20,1,3],"expected":0.19018659012923222},{"values":[1,0,1,1,2,1],"expected":-1.4385173419687687},{"values":[2,6,1,1,2,2],"expected":-0.7733292223287674},{"values":[1,24,2,2,2,1],"expected":-0.053488722137767876},{"values":[2,255,2,2,2,2],"expected":-0.036315068569767746},{"values":[1,6,3,2,3,1],"expected":-1.3055386117377683},{"values":[2,24,3,3,3,2],"expected":-0.8590399404377679},{"values":[1,255,4,20,3,3],"expected":-0.5241570644787676},{"values":[2,4,4,3,3,2],"expected":-1.4088425749387683},{"values":[1,24,1,1,1,1],"expected":-1.2022606390907673},{"values":[2,255,1,1,1,2],"expected":-0.7371352704307675},{"values":[1,4,2,1,1,1],"expected":-0.9744354548467673},{"values":[2,13,2,2,1,2],"expected":0.10829387499823215},{"values":[1,255,3,2,2,1],"expected":-0.24062219736776777},{"values":[2,4,3,20,2,3],"expected":-0.11010621358776759},{"values":[1,13,4,3,2,1],"expected":0.25314905553423234},{"values":[2,95,4,3,2,2],"expected":-0.12127172961476766},{"values":[1,4,1,3,3,1],"expected":-1.0718321659927683},{"values":[2,13,1,1,3,2],"expected":-1.6924283571757675},{"values":[1,95,2,1,3,1],"expected":-1.8008618039807687},{"values":[2,3,2,1,3,2],"expected":-2.0401527253557683},{"values":[1,13,3,20,1,3],"expected":0.3706212666442323},{"values":[2,95,3,2,1,2],"expected":-0.22959192557176775},{"values":[1,3,4,2,1,1],"expected":-1.1172967963327665},{"values":[2,12,4,3,1,2],"expected":-0.07559002058976781},{"values":[1,95,1,3,2,1],"expected":-0.11416744811576748},{"values":[2,3,1,3,2,2],"expected":-0.8794225275797677},{"values":[1,12,2,1,2,1],"expected":-0.20776603903076776},{"values":[2,61,2,20,2,3],"expected":0.2147028868192323},{"values":[1,3,3,1,3,1],"expected":-1.7136187055387686},{"values":[2,12,3,2,3,2],"expected":-1.230701335413768},{"values":[1,61,4,2,3,1],"expected":-1.554485446375768},{"values":[2,2,4,2,3,2],"expected":-2.263255742237768},{"values":[1,12,1,3,1,1],"expected":0.08216306274523237},{"values":[2,61,1,3,1,2],"expected":-0.4380867266837675},{"values":[1,2,2,20,1,3],"expected":-0.29449992121076796},{"values":[2,11,2,1,1,2],"expected":-0.07783456336576759},{"values":[1,61,3,1,2,1],"expected":-0.6980340135817672},{"values":[2,2,3,1,2,2],"expected":-2.4692899123197685},{"values":[1,11,4,2,2,1],"expected":-0.32054043088076806},{"values":[2,60,4,2,2,2],"expected":-0.4322635997097678},{"values":[1,2,1,2,3,1],"expected":-1.2138134383737678},{"values":[2,11,1,20,3,3],"expected":-0.7481738602017679},{"values":[1,60,2,3,3,1],"expected":-1.3248930601867683},{"values":[2,1,2,3,3,2],"expected":-2.0538004184427665}]};
for(const {values:[type,age,size,count,coat,sex],expected} of refs.synthetic)
 assert(Math.abs(rank({type,age,size,count,coat,sex}).logit-expected)<1e-8);
assert.equal(refs.profiles,12045);assert(refs.max_logit_error<1e-8);
assert.equal(DATA.model.trees.length,100);
assert.equal(DATA.photos.length,10);
assert.equal(cents('0.03'),3);
for(const v of ['-1','0','hello','.2','NaN','Infinity','3.001','1e2','-0.1','1000000'])assert.throws(()=>cents(v));
let s=audit(seed());
const pay=(id,key,amount,expected)=>({kind:'give',id,key,amount,expected});
const act=(role,a)=>s=transact(s,role,a,10000);
assert.equal(books(s).free,155000);assert.equal(books(s).funds,712500);
const original=JSON.stringify(s);
assert.throws(()=>act('Sponsor',pay('c1','p',300,300)));
assert.throws(()=>act('Donor',pay('c7','p',300,0)));
assert.throws(()=>act('Management',{kind:'decision',id:'c7',approve:true,checked:false}));
assert.throws(()=>act('Sponsor',{kind:'pledge',id:'c7',amount:20}));
assert.throws(()=>act('Donor',pay('c1','p',300,0)));
assert.throws(()=>act('Donor',pay('c1','p',56001,0)));
assert.throws(()=>act('Sponsor',{kind:'pledge',id:'c0',amount:64001}));
assert.throws(()=>act('Sponsor',{kind:'release',id:'c0',amount:48001}));
assert.equal(JSON.stringify(s),original);
act('Donor',pay('c1','p',500,500));const once=s;act('Donor',pay('c1','p',500,500));assert.equal(s,once);
assert.equal(books(s).free,155000);assert.equal(books(s).spent,500);
act('Donor',pay('c1','p2',49000,6000));
assert.equal(s.campaigns[1].status,'Funded');assert.equal(s.campaigns[1].pool,0);
assert.equal(books(s).free,168500);
act('Donor',pay('c2','p3',200,0));
assert.equal(books(s).spent,6500);
act('Donor',pay('c6','p4',25500,0));
assert.equal(s.campaigns[6].status,'Funded');
assert.throws(()=>act('Donor',pay('c6','p5',100,0)));
for(const [gift,conv,net] of [[20,1,323.55],[20,1.2,386.4],[15,1,234.06],[25,1.5,536.02]]){
 const v=scenario(1000,conv,gift,250,50);assert.equal(v.grant,385);assert.equal(Math.round(v.net*100),Math.round(net*100));
}
for(let pool=0;pool<=1000;pool+=25)for(const g of [5,20,100])for(const p of [0,.5,1.5,5]){
 const v=scenario(1000,p,g,pool,50);
 assert(v.unused>=-1e-6&&v.unused<=pool+1e-5);
}
console.log('PASS '+refs.synthetic.length+' scoring fixtures, permissions, replay safety, budget conservation, caps, receipts and scenario calculations.');

assert.equal(rank({type:2,age:16,size:2,count:1,coat:1,sex:2}).index,94);
assert.equal(rank({type:1,age:62,size:3,count:1,coat:1,sex:1}).index,69);
assert.equal(scenario(500,1,20,250,50).net.toFixed(2),'140.47');
assert.equal(scenario(0,1,20,250,50).net,-50);
assert.equal(scenario(0,1,20,250,50).grant,200);
