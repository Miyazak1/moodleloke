'use strict';
const {createBuilder}=require('./build-nonmath-three-sets.cjs');
const builder=createBuilder({
  subject:'physics',label:'物理',baseSize:411,additionCount:81,version:'nonmath-followup-expansion-review-v6',
  syllabus:require('../docs/csca-physics-syllabus-2025.json'),
  data:require('../docs/physics-three-sets-20261216.json'),
});
if(require.main===module)builder.run();
module.exports=builder;
