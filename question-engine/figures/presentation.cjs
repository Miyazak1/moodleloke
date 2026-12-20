'use strict';
const {binding,display,original,hash}=require('./binding.cjs');
const {renderExternal,requiresFigure}=require('./external.cjs');
// Only retain an immutable public rendering (or an intentional no-figure
// result). Never retain the private inputs or share a review image with a
// question. Original signed assets are checked separately on every request.
const mathDisplays = new Map();
function verifiedDisplay(q, phase, language, render = mathFigure) {
  const metadata = q.generationMetadata;
  const admission = metadata?.practiceAdmission;
  const publication = q.reviewMetadata?.publication;
  const bound = hash([q.prompt,q.options,q.correctAnswer,q.explanation,q.localizations??metadata?.localizations??null]);
  if (admission?.contentHash!==bound || admission.state!=='ready' ||
      publication?.state!=='published' || publication.pluginId!=='verified-math-1.43') {
    return {state:'original_only',reason:'host_math_publication_invalid'};
  }
  // No graphic can be displayed before submission for review-only scopes.
  // Stock qualification still validates all phases and both languages.
  if (render === mathFigure && phase === 'question' && !requiresFigure(q) &&
      !require('../diagrams/index.cjs').hasQuestionFigure(metadata.scopeId)) {
    return {state:'original_only',reason:'native_scope_has_no_figure_for_phase'};
  }
  const key = hash([bound, q.version, metadata, publication, phase, language]);
  if (mathDisplays.has(key)) return mathDisplays.get(key);
  const image = render(q,phase,language);
  const result = Object.freeze(image ? {state:'ready',display:Object.freeze(image)}
    : {state:'original_only',reason:'native_scope_has_no_figure_for_phase'});
  if (mathDisplays.size >= 256) mathDisplays.delete(mathDisplays.keys().next().value);
  mathDisplays.set(key,result);
  return result;
}
function prepareMathFigure(q) {
  const m = q.generationMetadata;
  if (!m?.questionArtifact || !m.sourceCandidate || !m.sourceVerification) return () => null;
  const {runtimeDirectory} = require('../math-v143/install.cjs');
  const {batchConfig} = require(require('path').join(runtimeDirectory, 'src', 'config.cjs'));
  const config = batchConfig({cells:[m.cellId],scopes:{[m.cellId]:[m.scopeId]},count:1,seed:m.seed},1);
  const r = {passed:true,candidate:m.sourceCandidate,gate:m.sourceVerification.gate,
    admission:m.sourceVerification.admission,pedagogy:m.sourceVerification.pedagogy,plan:m.questionPlan,
    questionArtifact:m.questionArtifact,generationSource:m.generationSource,contentHash:m.sourceContentHash,
    fingerprint:m.sourceFingerprint,mathIdentity:m.questionArtifact.identity,providerCalls:0,costUsd:0};
  const {prepareLocalFigure} = require('../diagrams/adapter.cjs');
  const claim = {cell_id:m.cellId, scope_id:m.scopeId, seed:m.seed, config};
  let draw;
  try {
    draw = prepareLocalFigure(claim,r);
  } catch (error) {
    // JSON storage drops undefined object properties (e.g. optional teaching
    // "group"). Restore only when the entire persisted JSON matches the
    // independently recomputed evidence, then rerun the original frozen gate.
    if (error.code !== 'ERR_ASSERTION' || !error.message.startsWith('store_teaching_evidence_mismatch')) throw error;
    const load = name => require(require('path').join(runtimeDirectory,'src',name));
    const expected = load('meaning-session.cjs').withSession(() =>
      load('production-contract.cjs').pedagogyFor(config).analyze(r.candidate,r.gate,r.contentHash));
    if (!require('node:util').isDeepStrictEqual(r.pedagogy,JSON.parse(JSON.stringify(expected)))) throw error;
    draw = prepareLocalFigure(claim,{...r,pedagogy:expected});
  }
  return (phase,language) => {
    const checked=draw(phase,language);
    return checked.state==='ready'?display(checked.display.svg,checked.display.caption,phase):null;
  };
}
function mathFigure(q,phase,language) {
  return prepareMathFigure(q)(phase,language);
}
// Reuse a single, freshly verified immutable artifact within this synchronous
// inventory check only. Do not retain private evidence across rows or requests.
function readyForMathStock(q) {
  if (q.sourceType !== 'verified_math_engine') return false;
  let draw;
  const render = (row,phase,language) => (draw ??= prepareMathFigure(row))(phase,language);
  return ['en','zh'].every(language=>['question','review'].every(phase=>{
    const result = presentWithRenderer(q,phase,language,process.env.AUTH_SECRET,render);
    return result.state !== 'hold' && result.reason !== 'figure_evidence_unverified'
      && result.reason !== 'host_math_publication_invalid';
  }));
}
function present(q,phase='question',language='zh',{signingKey=process.env.AUTH_SECRET}={}){
  return presentWithRenderer(q, phase, language, signingKey, mathFigure);
}
function presentWithRenderer(q,phase,language,signingKey,render){if(!['question','review'].includes(phase)||!['zh','en'].includes(language))throw Error('INVALID_FIGURE_PHASE');
  const required=requiresFigure(q);const source=original(q,phase,signingKey);if(source?.display)return {state:'ready',display:source.display};if(source?.blocked)return {state:'hold',reason:source.reason};
  try{if(q.sourceType==='verified_math_engine')return verifiedDisplay(q,phase,language,render);
    if(q.sourceType==='math_reading_pilot'){return require('./reading-pilots.cjs').present(q,phase,language);}
    const drawn=renderExternal(q,phase,language);if(drawn)return {state:'ready',display:drawn.display};
  }catch{return {state:required?'hold':'original_only',reason:'figure_evidence_unverified'};}
  return {state:required?'hold':'original_only',reason:required?'required_original_figure_missing':'no_verified_figure_rule'};
}
module.exports={present,mathFigure,readyForMathStock,isReadyForPractice:q=>!requiresFigure(q)&&q.sourceType!=='math_reading_pilot'||present(q).state!=='hold'};
