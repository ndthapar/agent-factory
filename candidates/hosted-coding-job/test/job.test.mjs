import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdtemp,mkdir,readFile,writeFile,rm,copyFile} from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {aggregateUsage,parseUsage,runJob,runModel,validateAssignment} from '../job.mjs';
const assignment={writer:{model:'gpt-6-sol',effort:'medium'},reviewer:{model:'gpt-6-astra',effort:'medium'}};
const hash=x=>createHash('sha256').update(x).digest('hex');
async function fixture(){
 const root=await mkdtemp(path.join(os.tmpdir(),'hosted-job-test-'));const dir=path.join(root,'fixture');await mkdir(dir);
 const source='/Users/neelwork/Documents/Codex/agent-factory-implementation/templates/usage-dashboard';
 for(const name of ['App.jsx','TASK.md','acceptance.mjs','build.mjs','main.jsx','package-lock.json','package.json']) await copyFile(path.join(source,name),path.join(dir,name));
 return {root,dir,jobDir:path.join(root,'job')};
}
function evidence(role,input=10,output=5){return {role,model:role==='writer'?'gpt-6-sol':'gpt-6-astra',effort:'medium',outcome:'completed',input_tokens:input,output_tokens:output,usage_known:input!==null&&output!==null,tool_seen:false,process_exit_code:0,timed_out:false,output_overflow:false};}
function ports(opts={}){
 const calls=[],commands=[],events=[];let files={},destroyed=false;
 const modelPort={id:'auth-container',async invoke({role}){calls.push(role);events.push(role);if(opts.throwWriter&&role==='writer')throw Error('secret');return {ok:!opts.failWriter||role!=='writer',evidence:evidence(role,opts.unknown&&role==='reviewer'?null:10),response:role==='writer'?{app_jsx:'export default function UsageDashboard(){return <div>Hello World</div>;}\n'}:{approved:!opts.reject,findings:opts.reject?['missing requirement']:[]}};}};
 const checkPort={id:opts.sameId?'auth-container':'build-container',async assertCredentialFree(){events.push('assert-free');return !opts.credentialsPresent;},async stage(value){events.push('stage');files={...value};},async hashes(){return Object.fromEntries(Object.entries(files).map(([k,v])=>[k,hash(v)]));},async run(command){events.push(command);commands.push(command);if(opts.tamper&&command==='test')files['TASK.md']='tampered';return {passed:opts.failCommand!==command,exit_code:opts.failCommand===command?1:0,timed_out:false,output_overflow:false};},async destroy(){events.push('destroy');destroyed=true;return !opts.destroyFails;}};
 return {modelPort,checkPort,calls,commands,events,get destroyed(){return destroyed;}};
}
const input=(f,p)=>({fixtureDir:f.dir,jobDir:f.jobDir,assignment,modelPort:p.modelPort,checkPort:p.checkPort});
test('assignment restricts model and effort',()=>{
 assert.equal(validateAssignment(assignment),assignment);
 for(const v of [{...assignment,command:'rm'},{writer:{model:'evil',effort:'medium'},reviewer:assignment.reviewer},{writer:{model:'gpt-6-sol',effort:'max'},reviewer:assignment.reviewer}])assert.throws(()=>validateAssignment(v));
});
test('usage counts one final turn per call and preserves unknown',()=>{
 const line=JSON.stringify({type:'turn.completed',usage:{input_tokens:12,output_tokens:3}})+'\n';
 assert.deepEqual(parseUsage(line),{outcome:'completed',input_tokens:12,output_tokens:3,usage_known:true,tool_seen:false});
 assert.throws(()=>parseUsage(line+line));assert.equal(parseUsage('{"type":"turn.completed"}\n').input_tokens,null);
 assert.deepEqual(aggregateUsage([{input_tokens:12,output_tokens:3,usage_known:true},{input_tokens:null,output_tokens:2,usage_known:false}]),{input_tokens:null,output_tokens:5,calls:2,calls_with_unknown_usage:1});
});
test('model invocation is bounded, read-only and structured',async()=>{
 const f=await fixture();let captured;
 try{const x=await runModel({role:'writer',assignment:assignment.writer,prompt:'fixed',schema:path.join(f.root,'schema.json'),scratch:f.jobDir,codexHome:'/private/auth'},async(...args)=>{captured=args;return {code:1,stdout:'',timedOut:false,overflow:false};});assert.equal(x.ok,false);
 assert.equal(captured[0],'/opt/hosted-codex/node_modules/.bin/codex');for(const flag of ['--json','--output-schema','--sandbox','read-only','--ephemeral','--ignore-user-config','--ignore-rules','--disable'])assert.ok(captured[1].includes(flag));assert.equal(captured[2].timeoutMs,300000);assert.equal(captured[2].stdin,'fixed');}finally{await rm(f.root,{recursive:true,force:true});}
});
test('success crosses only fixture into isolated port then destroys before review',async()=>{
 const f=await fixture(),p=ports();try{const r=await runJob(input(f,p));assert.equal(r.status,'reviewer_approved');assert.equal(r.stage,'complete');assert.deepEqual(p.calls,['writer','reviewer']);assert.deepEqual(p.commands,['install','test','build']);assert.ok(p.events.indexOf('destroy')<p.events.indexOf('reviewer'));assert.equal(r.build_port_destroyed,true);assert.deepEqual(r.usage,{input_tokens:20,output_tokens:10,calls:2,calls_with_unknown_usage:0});assert.notEqual(r.source_hashes.baseline['App.jsx'],r.source_hashes.candidate['App.jsx']);assert.equal(r.source_hashes.baseline['TASK.md'],r.source_hashes.candidate['TASK.md']);assert.equal(await readFile(path.join(f.dir,'App.jsx'),'utf8'),'// This baseline deliberately fails acceptance. The factory worker implements it.\nexport default function UsageDashboard() {\n  return null;\n}\n');assert.ok(!JSON.stringify(r).includes('secret'));}finally{await rm(f.root,{recursive:true,force:true});}
});
test('same port or credentialed build port fail closed',async()=>{
 for(const opts of [{sameId:true},{credentialsPresent:true}]){const f=await fixture(),p=ports(opts);try{const r=await runJob(input(f,p));assert.equal(r.stage,'preflight');assert.deepEqual(p.calls,[]);assert.deepEqual(p.commands,[]);}finally{await rm(f.root,{recursive:true,force:true});}}
});
test('writer failure has no retry and no build stage',async()=>{const f=await fixture(),p=ports({failWriter:true});try{const r=await runJob(input(f,p));assert.equal(r.stage,'writer');assert.deepEqual(p.calls,['writer']);assert.deepEqual(p.commands,[]);}finally{await rm(f.root,{recursive:true,force:true});}});
test('failed test stops review and destroys build port',async()=>{const f=await fixture(),p=ports({failCommand:'test'});try{const r=await runJob(input(f,p));assert.equal(r.stage,'test');assert.deepEqual(p.calls,['writer']);assert.deepEqual(p.commands,['install','test']);assert.equal(r.build_port_destroyed,true);}finally{await rm(f.root,{recursive:true,force:true});}});
test('fixture tamper prevents review',async()=>{const f=await fixture(),p=ports({tamper:true});try{const r=await runJob(input(f,p));assert.equal(r.stage,'fixture_modified');assert.deepEqual(p.calls,['writer']);assert.equal(r.build_port_destroyed,true);}finally{await rm(f.root,{recursive:true,force:true});}});
test('review findings and unknown usage prevent approval',async()=>{const f=await fixture(),p=ports({reject:true,unknown:true});try{const r=await runJob(input(f,p));assert.equal(r.stage,'review');assert.equal(r.review.approved,false);assert.equal(r.review.findings_count,1);assert.equal(r.usage.input_tokens,null);assert.equal(r.usage.calls_with_unknown_usage,1);}finally{await rm(f.root,{recursive:true,force:true});}});
test('build container destruction failure prevents review',async()=>{const f=await fixture(),p=ports({destroyFails:true});try{const r=await runJob(input(f,p));assert.equal(r.stage,'cleanup_unconfirmed');assert.deepEqual(p.calls,['writer']);assert.equal(r.status,'failed');}finally{await rm(f.root,{recursive:true,force:true});}});
test('model invocation error records unknown usage',async()=>{const f=await fixture(),p=ports({throwWriter:true});try{const r=await runJob(input(f,p));assert.equal(r.stage,'writer');assert.equal(r.calls[0].input_tokens,null);assert.equal(r.usage.calls_with_unknown_usage,1);assert.ok(!JSON.stringify(r).includes('secret'));}finally{await rm(f.root,{recursive:true,force:true});}});
test('changed baseline prevents any model work',async()=>{const f=await fixture(),p=ports();await writeFile(path.join(f.dir,'App.jsx'),'manual solution');try{const r=await runJob(input(f,p));assert.equal(r.stage,'preflight');assert.deepEqual(p.calls,[]);assert.deepEqual(p.commands,[]);}finally{await rm(f.root,{recursive:true,force:true});}});
