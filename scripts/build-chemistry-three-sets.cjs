'use strict';
const {createBuilder}=require('./build-nonmath-three-sets.cjs');
const builder=createBuilder({
  subject:'chemistry',label:'化学',baseSize:492,additionCount:85,version:'nonmath-followup-expansion-review-v7',
  syllabus:require('../docs/csca-chemistry-syllabus-2025.json'),
  data:require('../docs/chemistry-three-sets-20261216.json'),
});
if(require.main===module)builder.run();
module.exports=builder;
