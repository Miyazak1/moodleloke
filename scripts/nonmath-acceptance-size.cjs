'use strict';
const assert=require('node:assert/strict');
// Never infer expected counts from the import itself.
function acceptanceSize(pack) {
  const chemistry=pack.schemaVersion==='nonmath-followup-expansion-review-v7';
  if(chemistry||pack.schemaVersion==='nonmath-followup-expansion-review-v6'){
    assert.equal(pack.items.length,chemistry?577:492);
    assert.equal(pack.studentPublicationAllowed,false);
    const {keys,topicCodes,rowsSha256}=pack.physicsThreeSets;
    assert.equal(rowsSha256,'8589cb1061bbd8b17f5309fcd2380205b3d36115dad65ba9f9c09e57f594a046');
    assert.deepEqual(keys,pack.items.slice(411,492).map(i=>i.key));
    assert.equal(new Set(keys).size,81);
    assert.equal(new Set(topicCodes).size,18);
    for(const code of topicCodes){
      const list=pack.items.filter(i=>i.topicCode===code&&i.role==='ordinary_practice_followup');
      assert.equal(list.length,15);
      assert.ok(list.every(i=>i.subject==='physics'&&i.localizations._reviewMetadata.externalImport.publicationScope==='ordinary_practice_only'));
    }
    if(!chemistry)return 492;
    const c=pack.chemistryThreeSets;
    assert.equal(c.rowsSha256,'3bf3621b55400921e67c0b35db6673677710ba74c2700e7d1260e3e6707e4d25');
    assert.equal(c.parentPackSha256,'53cc7c42a0d00872bb6508a2a108990221985033d8e088e4fdf29d48c8241d89');
    assert.deepEqual(c.keys,pack.items.slice(492).map(i=>i.key));
    assert.equal(new Set(c.keys).size,85);
    assert.equal(new Set(c.topicCodes).size,17);
    for(const code of c.topicCodes){
      const list=pack.items.filter(i=>i.topicCode===code&&i.role==='ordinary_practice_followup');
      assert.equal(list.length,15,code);
      assert.equal(list.filter(i=>c.keys.includes(i.key)).length,5,code);
      assert.ok(list.every(i=>i.subject==='chemistry'&&i.localizations._reviewMetadata.externalImport.publicationScope==='ordinary_practice_only'));
    }
    return 577;
  }
  if(pack.schemaVersion!=='nonmath-followup-expansion-review-v5')return 401;
  const {keys,topicCodes}=pack.physicsMedium;
  assert.deepEqual(topicCodes,['P-MECH-006','P-THERM-001','P-OPT-002','P-MODERN-001','P-MODERN-002']);
  assert.deepEqual(keys,Array.from({length:10},(_,n)=>'physics-medium-'+String(n+1).padStart(2,'0')));
  assert.equal(pack.studentPublicationAllowed,false);
  assert.equal(pack.items.length,411);
  assert.deepEqual(pack.items.slice(401).map(i=>i.key),keys);
  for(const [n,i] of pack.items.slice(401).entries()){
    assert.equal(i.topicCode,topicCodes[Math.floor(n/2)]);
    assert.equal(i.subject,'physics');
    assert.equal(i.designedDifficulty,'medium');
    assert.equal(i.role,'ordinary_practice_followup');
    assert.equal(i.localizations._reviewMetadata.externalImport.publicationScope,'ordinary_practice_only');
  }
  return 411;
}
module.exports={acceptanceSize};
