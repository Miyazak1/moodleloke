import { expect, test, type Page } from '@playwright/test';
import { mockDiagnostic } from './helpers/diagnostic-fixture';

const id='11111111-1111-4111-8111-111111111111',newId='22222222-2222-4222-8222-222222222222';
function row(overrides:Record<string,unknown>={}) { return {id,targetKind:'question',roundId:81,questionSource:'csca_question',questionId:101,questionVersion:3,context:{roundVersion:2,phase:'question',snapshot:{excerpt:'Find the domain of a function.',contentHash:'a'.repeat(64)}},uiLocale:'en',questionLanguage:'en',category:'answer',description:'Please recheck this explanation.',status:'submitted',response:'',version:1,createdAt:'2026-12-11T08:00:00Z',updatedAt:'2026-12-11T08:00:00Z',...overrides}; }
async function mockFeedback(page:Page,admin=false){
 const state={posts:[] as Array<Record<string,unknown>>,patches:[] as Array<Record<string,unknown>>,lost:false,postFailure:false,conflict:false,failNextList:false,more:false,rows:[row(admin?{userId:42}: {})]};
 const byKey=new Map<string,ReturnType<typeof row>>();
 await page.addInitScript(()=>{localStorage.setItem('moodlelike.accessToken','feedback-test-token');localStorage.setItem('cscalite.locale','en');localStorage.setItem('cscalite.localeSource','manual')});
 await page.route('**/api/v1/**',async route=>{
  const path=new URL(route.request().url()).pathname,method=route.request().method(),query=new URL(route.request().url()).searchParams;
  const json=(value:unknown,status=200)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(value)});
  if(path==='/api/v1/auth/refresh')return json({tokens:{accessToken:'feedback-test-token',refreshToken:'refresh',expiresIn:3600}});
  if(path==='/api/v1/auth/me')return json({id:42,email:'local-feedback@example.test',displayName:'Local tester',role:admin?'admin':'student',status:'active',emailVerifiedAt:'2026-12-01T00:00:00Z'});
  if(path==='/api/v1/content/home')return json({items:[]});
  if(path==='/api/v1/me/student-feedback'&&method==='POST'){
   const body=route.request().postDataJSON();state.posts.push(body);
   if(state.postFailure){state.postFailure=false;return json({message:'Unavailable'},503)}
   let saved=byKey.get(body.clientRequestId);if(!saved){saved=row({id:byKey.size?crypto.randomUUID():newId,targetKind:body.reference?'question':'general',description:body.description,category:body.category,uiLocale:body.uiLocale});byKey.set(body.clientRequestId,saved);state.rows.unshift(saved)}
   if(state.lost){state.lost=false;return route.abort('connectionreset')}return json(saved,201);
  }
  if(path==='/api/v1/me/student-feedback'||path==='/api/v1/admin/student-feedback'){
   if(state.failNextList){state.failNextList=false;return json({},503)}
   return json({items:state.more?(query.has('cursor')?[row({id:newId,description:'The second feedback item.'})]:[state.rows[0]]):state.rows,nextCursor:state.more&&!query.has('cursor')?id:null});
  }
  if(path.startsWith('/api/v1/me/student-feedback/')||path.startsWith('/api/v1/admin/student-feedback/')){
   if(method==='PATCH'){
    const body=route.request().postDataJSON();state.patches.push(body);
    if(state.conflict){state.conflict=false;state.rows[0]=row({userId:42,status:'in_progress',version:2,response:'Another reviewer started.'});return json({errorCode:'FEEDBACK_VERSION_CONFLICT',message:'Conflict'},409)}
    state.rows[0]={...state.rows[0],status:body.status,response:body.response,version:3};return json(state.rows[0]);
   }
   return json(state.rows.find(item=>path.endsWith(item.id))??{},state.rows.some(item=>path.endsWith(item.id))?200:404);
  }
  return route.fallback();
 });return state;
}

test('student feedback keeps text and request identity after an ambiguous submission and shows only confirmed success',async({page},testInfo)=>{
 const state=await mockFeedback(page);state.lost=true;await page.goto('/feedback');
 const form=page.locator('.student-feedback-form');const description='<img src=x onerror=alert(1)> Please check this issue.';
 await form.getByLabel('Describe the problem').fill(description);await form.getByRole('button',{name:'Submit feedback',exact:true}).click();
 await expect(form.getByRole('alert')).toContainText('not confirmed');await expect(form.getByRole('status')).toHaveCount(0);await expect(form.getByLabel('Describe the problem')).toHaveValue(description);
 await form.getByRole('button',{name:'Submit feedback',exact:true}).click();await expect(form.getByRole('status')).toContainText('Feedback submitted');
 expect(state.posts).toHaveLength(2);expect(state.posts[1].clientRequestId).toBe(state.posts[0].clientRequestId);expect(state.rows.filter(item=>item.id===newId)).toHaveLength(1);
 await expect(page.locator('.feedback-list img')).toHaveCount(0);await expect(page.locator('.feedback-list').getByText(description,{exact:true})).toBeVisible();
 await form.getByRole('link',{name:'View my feedback'}).click();
 await expect(page.getByRole('region',{name:'Selected feedback'}).getByText(description,{exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content',/noindex/);
 await page.screenshot({path:testInfo.outputPath('student-feedback.png'),fullPage:true});
});

test('student feedback preserves a loaded list on failure and paginates after retry',async({page})=>{
 const state=await mockFeedback(page);state.more=true;await page.goto('/feedback');await expect(page.getByText('Please recheck this explanation.',{exact:true})).toBeVisible();
 state.failNextList=true;await page.getByRole('button',{name:'Load more',exact:true}).click();await expect(page.getByRole('alert')).toContainText('Could not load');await expect(page.getByText('Please recheck this explanation.',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Refresh',exact:true}).click();await page.getByRole('button',{name:'Load more',exact:true}).click();await expect(page.getByText('The second feedback item.',{exact:true})).toBeVisible();
});

test('student feedback links the diagnostic question and report without answering or altering the diagnostic',async({page})=>{
 const state=await mockFeedback(page);const diagnostic=await mockDiagnostic(page);diagnostic.feedback.enabled=true;
 await page.goto('/diagnostic?roundId=81');const card=page.locator('.diagnostic-question');await card.getByRole('button',{name:'Report a question problem',exact:true}).click();
 const form=card.locator('.student-feedback-form');await form.getByLabel('Describe the problem').fill('The diagram label is difficult to read.');await form.getByRole('button',{name:'Submit feedback',exact:true}).click();await expect(form.getByRole('status')).toContainText('Feedback submitted');
 expect(state.posts[0]).toMatchObject({reference:'fixture-question-reference',uiLocale:'en'});expect(diagnostic.answers).toEqual({});expect(diagnostic.checks).toBe(0);
 diagnostic.submitted=true;await page.goto('/diagnostic?roundId=81&view=report');const report=page.locator('.diagnostic-report');await report.getByRole('button',{name:'Report a problem',exact:true}).click();
 const reportForm=report.locator('.student-feedback-form').first();await reportForm.getByLabel('Describe the problem').fill('Please explain the report totals.');await reportForm.getByRole('button',{name:'Submit feedback',exact:true}).click();await expect(reportForm.getByRole('status')).toContainText('Feedback submitted');
 expect(state.posts[1].reference).toBe('fixture-report-reference');expect(diagnostic.practices).toHaveLength(0);
});

test('student feedback admin keeps the response on concurrent conflict and saves after explicit refresh',async({page},testInfo)=>{
 const state=await mockFeedback(page,true);state.conflict=true;await page.goto('/admin/student-feedback');await page.getByRole('button',{name:'Details',exact:true}).click();
 const detail=page.getByRole('region',{name:'Selected feedback'});await detail.getByRole('combobox',{name:'Status',exact:true}).selectOption('resolved');await detail.getByLabel('Response visible to the student').fill('The diagram label has been checked.');
 await detail.getByRole('button',{name:'Save status and response',exact:true}).click();await expect(detail.getByRole('alert')).toContainText('Another administrator');await expect(detail.getByLabel('Response visible to the student')).toHaveValue('The diagram label has been checked.');
 await detail.getByRole('button',{name:'Refresh',exact:true}).click();await expect(detail.getByText('Another reviewer started.',{exact:true})).toBeVisible();
 await detail.getByRole('button',{name:'Save status and response',exact:true}).click();await expect(detail.getByRole('status')).toContainText('Status saved');expect(state.patches[1]).toMatchObject({expectedVersion:2,status:'resolved',response:'The diagram label has been checked.'});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await page.screenshot({path:testInfo.outputPath('admin-feedback.png'),fullPage:true});
});

test('student feedback retry keeps the diagnostic answer and explanation in place',async({page},testInfo)=>{
 const feedback=await mockFeedback(page);feedback.postFailure=true;const diagnostic=await mockDiagnostic(page);diagnostic.feedback.enabled=true;
 await page.goto('/diagnostic?roundId=81');const card=page.locator('.diagnostic-question');
 await card.getByRole('button',{name:'A All real numbers',exact:true}).click();await expect.poll(()=>diagnostic.answers['101']).toBe('A');
 const url=page.url();const form=card.locator('.student-feedback-form');const button=form.getByRole('button',{name:'Report a question problem',exact:true});
 await expect(button).toBeVisible();await button.click();await form.getByLabel('Describe the problem').fill('Please check the diagram label.');
 await form.getByRole('button',{name:'Submit feedback',exact:true}).click();await expect(form.getByRole('alert')).toContainText('not confirmed');
 await expect(form.getByLabel('Describe the problem')).toHaveValue('Please check the diagram label.');await expect(page).toHaveURL(url);
 await form.getByRole('button',{name:'Submit feedback',exact:true}).click();await expect(form.getByRole('status')).toContainText('Continue answering this question');await expect(form.locator('form')).toHaveCount(0);
 await expect(card.getByRole('button',{name:'A All real numbers',exact:true})).toHaveAttribute('aria-pressed','true');expect(diagnostic.answers['101']).toBe('A');expect(diagnostic.checks).toBe(0);expect(diagnostic.submitted).toBe(false);await expect(page).toHaveURL(url);
 await card.getByRole('button',{name:'Question 2',exact:true}).click();await expect(card.locator('.student-feedback-form [role="status"]')).toHaveCount(0);
 diagnostic.submitted=true;await page.goto('/diagnostic?roundId=81&view=report');await page.locator('.diagnostic-report details summary').click();
 const review=page.locator('.diagnostic-review-question').first();const explanation=review.locator('.student-feedback-form');
 await explanation.getByRole('button',{name:'Report an explanation problem',exact:true}).click();await explanation.getByLabel('Describe the problem').fill('Please check the explanation steps.');const reportUrl=page.url();
 await explanation.getByRole('button',{name:'Submit feedback',exact:true}).click();await expect(explanation.getByRole('status')).toContainText('Continue reading this explanation');await expect(explanation.locator('form')).toHaveCount(0);
 await expect(review).toContainText('Use the function definition');await expect(page).toHaveURL(reportUrl);expect(diagnostic.practices).toHaveLength(0);
 await page.screenshot({path:testInfo.outputPath('diagnostic-explanation-feedback.png'),fullPage:true});
});

test('student feedback login returns to the feedback page',async({page})=>{
 await mockFeedback(page);await page.route('**/api/v1/auth/refresh',route=>route.fulfill({status:401,contentType:'application/json',body:'{}'}));await page.route('**/api/v1/auth/me',route=>route.fulfill({status:401,contentType:'application/json',body:'{}'}));
 await page.goto('/feedback');await page.getByRole('button',{name:'Log in to send and track feedback',exact:true}).click();await expect(page).toHaveURL(/redirect=%2Ffeedback/);
});

test('student feedback retries the original payload even after the interface language changes',async({page})=>{
 const state=await mockFeedback(page);state.lost=true;await page.goto('/feedback');const form=page.locator('.student-feedback-form');
 await form.getByLabel('Describe the problem').fill('Please check this problem carefully.');await form.getByRole('button',{name:'Submit feedback',exact:true}).click();await expect(form.getByRole('alert')).toBeVisible();
 const toggle=page.locator('.learning-menu-toggle');if(await toggle.isVisible())await toggle.click();await page.locator('.site-language-button').click();await page.getByRole('menuitemradio',{name:/中文/}).click();if(await toggle.isVisible())await toggle.click();
 await form.getByRole('button',{name:'提交反馈',exact:true}).click();await expect(form.getByRole('status')).toContainText('反馈已提交');expect(state.posts[1]).toEqual(state.posts[0]);
});
