'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const ts=require('../backend/node_modules/typescript');
function load(file,dependencies={}){
 const absolute=path.resolve(__dirname,'..',file),m=new Module(absolute,module);m.filename=absolute;m.paths=Module._nodeModulePaths(path.dirname(absolute));const originalRequire=m.require.bind(m);m.require=name=>Object.hasOwn(dependencies,name)?dependencies[name]:originalRequire(name);
 m._compile(ts.transpileModule(fs.readFileSync(absolute,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2021}}).outputText,absolute);return m.exports;
}
const labels=load('frontend/src/content/localized/csca-subjects.ts');
const {practiceTopicTitle,presentAdaptiveReport}=load('frontend/src/lib/adaptive-report-presentation.ts',{'../content/localized/csca-subjects':labels});
let count=0;
for(const subject of ['physics','chemistry'])for(const t of require('../docs/csca-'+subject+'-syllabus-2025.json').topics){
 for(const locale of ['en','vi']){const translated=practiceTopicTitle(t.code,t.title,locale);assert.ok(translated&&translated!==t.code&&translated!==t.title);assert.ok(!/[\u3400-\u9fff]/.test(translated));}
 assert.equal(practiceTopicTitle(t.code,t.title,'zh-CN'),t.title);
 const r=presentAdaptiveReport({weakTopics:[{code:t.code,title:t.title}],items:[{topicCode:t.code,topicTitle:t.title}]},'en');assert.notEqual(r.weakTopics[0].title,t.code);assert.equal(r.weakTopics[0].title,r.items[0].topicTitle);count++;
}
assert.equal(count,35);
assert.equal(practiceTopicTitle('P-EM-003','磁场','en'),'Magnetic Fields');
assert.equal(practiceTopicTitle('M-SET-001','集合','en'),'Sets');
console.log('PASS all 35 physics/chemistry canonical codes resolve through existing English/Vietnamese labels; Chinese and mathematics labels preserved.');
