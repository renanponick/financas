const assert=require('node:assert/strict');const F=require('./finance.js');const p={initial:10000,monthly:0,duration:1,unit:'years',start:'2026-01-01',mode:'fixed',fixed:12,fixedPeriod:'year',cdi:13.65,percent:100,tax:'none',iof:true,irRates:[22.5,20,17.5,15],iofTable:F.IOF.slice(1),holidays:''};const near=(a,b,t=1e-7)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);let passed=0;function test(name,fn){fn();passed++;console.log('OK '+name);}
test('12% anual efetivo',()=>near(F.simulate(p).gross,11200));
test('1% mensal capitalizado em 12 meses',()=>near(F.simulate({...p,fixed:1,fixedPeriod:'month'}).gross,10000*1.01**12));
test('aporte no fim de cada mês, inclusive último',()=>{const r=F.simulate({...p,duration:2,unit:'months',fixed:1,fixedPeriod:'month',monthly:1000});near(r.gross,12211);near(r.invested,12000);near(r.rows[1].periodInterest,100);near(r.rows[2].periodInterest,111);});
test('IR por lote e IOF antes do IR',()=>{const q={...p,duration:40,unit:'days',monthly:1000,tax:'standard',fixed:1,fixedPeriod:'month'};const r=F.simulate(q);const a=10000*(1.01**(1+9/28)-1),b=1000*(1.01**(9/28)-1);near(r.iof,b*.70);near(r.ir,(a+b-b*.70)*.225);near(r.net,r.gross-r.tax);});
test('faixas IR nos limites',()=>{const q=F.validate({...p,tax:'standard'});for(const [age,rate] of [[180,22.5],[181,20],[360,20],[361,17.5],[720,17.5],[721,15]])near(F.taxes(100,age,q).ir,rate);});
test('IOF 1, 29 e 30 dias',()=>{const q=F.validate({...p,tax:'standard'});near(F.taxes(100,1,q).iof,96);near(F.taxes(100,29,q).iof,3);near(F.taxes(100,30,q).iof,0);});
test('CDI 130% aplicado à taxa diária, 5 dias úteis',()=>{const r=F.simulate({...p,mode:'cdi',percent:130,start:'2026-01-05',duration:7,unit:'days'});assert.equal(r.businessDays,5);const d=Math.expm1(Math.log1p(.1365)/252)*1.3;near(r.gross,10000*(1+d)**5);near(r.annualEquivalent,(1+d)**252-1);});
test('exclusão de feriado',()=>{const r=F.simulate({...p,mode:'cdi',start:'2026-01-05',duration:7,unit:'days',holidays:'2026-01-06'});assert.equal(r.businessDays,4);});
test('fim de mês e ano bissexto',()=>{const r=F.simulate({...p,start:'2028-01-31',duration:2,unit:'months',monthly:100});assert.equal(r.rows[1].date,'2028-02-29');assert.equal(r.date,'2028-03-31');});
test('tributação personalizada',()=>{const q={...p,tax:'custom',irRates:[10,10,10,10],iof:false};const r=F.simulate(q);near(r.ir,120);near(r.net,11080);});
test('zero e entrada inválida',()=>{near(F.simulate({...p,initial:0,monthly:0}).net,0);assert.throws(()=>F.simulate({...p,initial:-1}));assert.throws(()=>F.simulate({...p,duration:0}));});
test('prazo parcial sem aporte',()=>{const r=F.simulate({...p,duration:15,unit:'days',monthly:1000,fixed:1,fixedPeriod:'month'});near(r.invested,10000);near(r.gross,10000*1.01**(15/31));});
console.log(`${passed} testes aprovados.`);
