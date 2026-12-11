const assert=require('node:assert/strict');
require('../backend/node_modules/ts-node').register({transpileOnly:true,compilerOptions:{module:'commonjs',moduleResolution:'node'}});
const {issueFeedbackReference,verifyFeedbackReference,feedbackQuestionSnapshot}=require('../backend/src/student-feedback/feedback-reference');
const old=process.env.AUTH_SECRET;process.env.AUTH_SECRET='local-feedback-rules-only-secret';
try{
  const snapshot=feedbackQuestionSnapshot({prompt:'A question',options:[{id:'A',text:'1'}]});
  const reference=issueFeedbackReference({userId:42,kind:'question',roundId:7,roundVersion:2,questionId:11,questionSource:'csca_question',questionVersion:3,questionLanguage:'en',phase:'question',snapshot});
  assert.equal(verifyFeedbackReference(reference,42).questionVersion,3);
  for(const token of [reference.slice(0,-1)+(reference.endsWith('a')?'b':'a'),reference+'.extra','invalid'])assert.throws(()=>verifyFeedbackReference(token,42));
  assert.throws(()=>verifyFeedbackReference(reference,43));
  const payload=JSON.parse(Buffer.from(reference.split('.')[0],'base64url').toString());
  assert.equal('correctAnswer' in payload,false);assert.equal('answers' in payload,false);assert.equal(payload.snapshot.excerpt,'A question');
  const changed=feedbackQuestionSnapshot({prompt:'A question',options:[{id:'A',text:'1'}],explanation:'Visible explanation'});
  assert.notEqual(changed.contentHash,snapshot.contentHash);
  process.env.AUTH_SECRET='rotated-feedback-rules-secret';assert.throws(()=>verifyFeedbackReference(reference,42));
  delete process.env.AUTH_SECRET;assert.equal(issueFeedbackReference({}),undefined);
  console.log('PASS feedback reference integrity, ownership, visible-content fingerprint and secret rotation.');
}finally{if(old===undefined)delete process.env.AUTH_SECRET;else process.env.AUTH_SECRET=old}
