const test=require('node:test'); const assert=require('node:assert/strict'); const sum=require('./sum.cjs'); test('adds signed values',()=>{assert.equal(sum(2,3),5);assert.equal(sum(-2,3),1);});
