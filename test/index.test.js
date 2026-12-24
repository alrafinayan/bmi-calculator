const {bmi,category,healthyRange}=require('../src');const a=require('node:assert');const t=require('node:test');
t('bmi',()=>{a.strictEqual(bmi(70,1.75),22.9);a.strictEqual(category(22.9),'Normal');a.deepStrictEqual(healthyRange(1.7),{min:53.5,max:72});a.throws(()=>bmi(0,1.7));});
