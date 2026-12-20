'use strict';
// This is a new revision of the engineering pack. Leave the audited two-round snapshot reproducible.
const assert = require('node:assert/strict');
const {sha256} = require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const original = [...require('./verification-stock-20261217.cjs'), ...require('./verification-stock-round3.cjs')];
const rows = structuredClone(original);
const changes = new Map();
function edit(key, why, patches) {
  const item = rows.find(i=>i.key===key);
  assert.ok(item, key);
  for (const [lang, idx, from, to] of patches) {
    const before = item[lang][idx];
    assert.ok(before.includes(from), key+' '+from);
    item[lang][idx] = Array.isArray(before) ? before.map(v=>v===from?to:v) : before.replace(from,to);
  }
  changes.set(key, [changes.get(key),why].filter(Boolean).join('、'));
}
edit('M-SET-001-V3','写明两个集合恰由满足条件的所有整数组成',[
 ['zh',0,'整数集合 A 满足 2 ≤ x ≤ 14，B 满足 x ≥ 7','A 由满足 2 ≤ x ≤ 14 的所有整数组成，B 由满足 x ≥ 7 的所有整数组成'],
 ['en',0,'Set A contains the integers 2 ≤ x ≤ 14 and B contains integers x ≥ 7','A consists of all integers satisfying 2 ≤ x ≤ 14 and B of all integers satisfying x ≥ 7']]);
edit('M-SET-001-V6','排除并集解读',[['zh',0,'共有多少个整数','的交集中有多少个整数']]);
edit('M-SET-001-V4','区分书本和书名',[['en',2,'Count all illustrated titles and add only foreign titles without pictures','Count all illustrated books, then include only unillustrated foreign-language books']]);
edit('M-INEQ-001-V2','明确求最小整数解',[['en',0,'how small can an integral solution be','what is the least integer solution']]);
edit('M-SEQ-001-V5','明确底层及均值',[['en',0,'21 below','21 at the bottom'],['en',2,'Pair layers from opposite ends then use half a pair as the typical layer','Half the sum of the outer layer counts is the mean number of logs per layer']]);
edit('M-GEO-002-V1','说明是共顶点的三条棱',[['zh',0,'长方体三条棱长','长方体从同一顶点引出的三条棱长']]);
edit('M-GEO-002-V5','明确求棱锥体积',[['en',0,'How much volume remains','What is the volume of this pyramid']]);
edit('M-GEO-002-V9','明确切法以免引入斜切',[['zh',0,'等分为','沿平行于各对面的三个中面切成'],['en',0,'is cut into','is bisected parallel to each pair of opposite faces to form']]);
edit('M-PROB-001-V5','直接说明两次投篮独立',[['en',0,'A player takes two shots without influencing one another','A player takes two independent shots']]);
edit('M-STAT-002-V5','去除英文指代歧义',[['en',0,'if each is 8','if the standard deviation is 8']]);

function clarify(key, reason, zh, en) {
  edit(key, reason, [...(zh?[['zh',0,...zh]]:[]), ...(en?[['en',0,...en]]:[])]);
}
clarify('P-MECH-001-V2','限定直线运动',['一辆车的速度','一辆沿直线行驶的车的速度']);
clarify('P-MECH-001-V6','指明两人匀速',['同一直道上，甲','两人在同一直道上匀速跑，甲']);
clarify('P-MECH-002-V4','补水平条件',['沿直轨','沿水平直轨']);
clarify('P-MECH-002-V6','避免绳松弛',['用轻绳连接','用绷紧且不可伸长的轻绳连接'],['A light cord','A taut, inextensible light cord']);
clarify('P-MECH-004-V4','明确水平的是位移',['水平拖箱','箱子沿水平面移动'],['A rope pulls a crate horizontally along a floor','A crate slides along a level floor']);
clarify('P-MECH-004-V5','排除车轮转动做功',['一台 4 kg 小车','一台可视为质点的 4 kg 小车'],['A cart of mass 4 kg','A cart modeled as a particle of mass 4 kg']);
clarify('P-MECH-005-V2','消除英文重复',null,['Triple their distance to 3 times its value','Increase their separation to 3 times its value']);
clarify('P-MECH-005-V3','限定初始轨道为圆',null,['A satellite moves at 12 km/s','A satellite circles a planet at 12 km/s in a circular orbit']);
clarify('P-MECH-005-V5','限定球对称引力场',['在某行星表面','在质量分布球对称的行星表面'],['spherical planet','spherically symmetric planet']);
clarify('P-EM-001-V3','明确正极板',['极板电荷量','正极板电荷量']);
clarify('P-EM-003-V1','明确直导线垂直于匀强场',null,['In a field of 0.4 T, a transverse conductor','In a uniform field of 0.4 T, a perpendicular straight conductor']);
clarify('P-EM-003-V3','固定粒子且避免变场感应',['粒子在磁场中做半径 18 cm 的圆周运动。速率不变，磁感应强度变成 3 倍','带电粒子在匀强磁场中做半径 18 cm 的圆周运动。同一粒子以相同速率垂直进入另一匀强磁场，其磁感应强度是前者的 3 倍'],['A particle circles with radius 18 cm. At unchanged speed the magnetic field is made 3 times as strong','A charge circles with radius 18 cm in a uniform field. Compare a perpendicular launch of this charge at the same speed into a different uniform field 3 times as strong']);
clarify('P-EM-003-V4','补匀强条件',['0.6 T 磁场中','0.6 T 匀强磁场中']);
clarify('P-EM-004-V1','补磁场名词及匀强条件',['垂直于 0.8 T 磁场','垂直于 0.8 T 匀强磁场'],['0.8 T points','0.8 T field points']);
clarify('P-EM-004-V5','区分平均电动势的大小与大小的平均值',null,['Determine mean emf magnitude','What is the absolute value of its emf averaged over the flip']);
clarify('P-THERM-001-V3','单原子气体用粒子表述',['每个分子','每个粒子']);
clarify('P-THERM-001-V5','明确粒子总数不变',['理想气体','一定量理想气体']);
clarify('P-THERM-001-V6','统一单原子气体的粒子称谓',['分子数','原子数']);
clarify('P-THERM-002-V3','补理想条件',['相同温度下密闭气体','密闭理想气体等温']);
clarify('P-THERM-002-V4','补理想条件',['恒压气囊内气体','恒压气囊内的理想气体']);
clarify('P-THERM-002-V5','补理想条件',['气体初压','理想气体初压']);
clarify('P-THERM-002-V6','明确气量不变',['活塞内理想气体','气缸内定量理想气体']);
clarify('P-THERM-003-V1','明确吸热的是气体且求增量',['密闭气缸接受','密闭气缸中的气体吸收'],['A cylinder receives 170 J as heat. Its gas delivers 65 J to a piston. How much energy stays in the gas?','Inside a closed cylinder the gas takes in 170 J by heating while pushing a piston with 65 J of mechanical output. By how much does the stored energy rise?']);
clarify('P-THERM-003-V5','明确净功',['一共对外做功','对外做净功']);
clarify('P-OPT-001-V3','固定沿法线移动',['向镜面走近','沿法线向镜面走近'],['moves 1.5 m toward it','walks 1.5 m toward it along the normal']);
clarify('P-OPT-002-V1','写明小角度条件',['双缝实验中','双缝实验小角度近似下'],['A two-slit pattern','In the small-angle regime a two-slit pattern']);
clarify('P-OPT-002-V4','写明小角度条件',['同种光照射双缝','小角度近似下，用同一单色光照射双缝'],['Monochromatic fringes','Under the small-angle approximation, monochromatic fringes']);
clarify('P-OPT-002-V2','明确远场和可见首暗纹',['同一束单色光','远场衍射中，始终能看到中央两侧的第一暗纹。同一束单色光'],['At fixed screen distance','In the far field with the first minima still visible, at fixed screen distance']);
clarify('P-OPT-002-V5','明确远场衍射',['同一狭缝和屏','远场条件下固定狭缝和屏'],['For normal incidence','In the far field at normal incidence']);
clarify('P-MODERN-001-V2','消除频率倍数歧义',null,['Triple the frequency by a factor of 3','Increase the frequency to 3 times its initial value']);
clarify('P-MODERN-001-V5','明确真空波长及动能',['波长加倍前','真空波长加倍前'],['Before wavelength doubling','Before doubling the vacuum wavelength']);
clarify('P-MODERN-001-V5','指定动能',null,['largest emitted electron energy','maximum photoelectron kinetic energy']);
clarify('C-BASIC-002-V2','统一询问最简系数',null,['how many Al atoms enter the smallest balanced reaction','what is the coefficient of Al in the lowest whole-number ratio']);
clarify('C-BASIC-003-V1','限定物质的量浓度',['浓度是多少','物质的量浓度是多少']);
clarify('C-BASIC-003-V2','补质量分数口径',null,['a 15% solution','a solution containing 15% solute by mass']);
clarify('C-BASIC-005-V2','明确理想气体近似',['同温同压时','气体均按理想气体处理。同温同压时']);
clarify('C-BASIC-005-V5','明确理想气体近似',['同温同压下','均视为理想气体。同温同压下']);
clarify('C-MATTER-001-V4','避免铝酸盐表示法争议',['下列氧化物中哪一种既能与强酸又能与强碱反应生成盐和水','以下哪种氧化物表现出两性，既能与强酸反应也能与强碱反应'],['Which oxide forms salt and water with both strong acids and strong bases in the standard school classification','Which oxide is amphoteric, reacting with both strong acids and strong bases']);
clarify('C-MATTER-004-V4','消除等质量或等体积歧义',['等量的盐酸和氢氧化钾','盐酸和氢氧化钾']);
clarify('C-THEORY-001-V4','限定基态',['中性原子','基态中性原子'],['a neutral atom','a neutral ground-state atom']);
clarify('C-THEORY-001-V5','限定孤立原子避免水合影响',['哪一个原子','哪一个气态基态原子'],['which atom','which isolated ground-state atom']);
clarify('C-THEORY-002-V2','消除英文中固态的额外提示',null,['Identify the solid where an ion contains an internal shared electron pair and the lattice also features ionic attraction','In which example are shared electrons found inside a polyatomic ion held in an ionic lattice']);
clarify('C-THEORY-003-V1','统一定容条件',['反应物浓度','定容条件下，反应物浓度'],['A reading','At fixed volume a reactant concentration']);
clarify('C-THEORY-003-V4','明确体积和差值',['产物浓度','定容反应的产物浓度'],['Over 5 s product','At fixed volume over 5 s product']);
edit('C-THEORY-003-V4','修正先算增量再扣初值的错误表述',[['zh',2,'产物的浓度增量应减去原有浓度','用产物的终浓度减去初浓度求增量']]);
clarify('C-THEORY-003-V3','用恒压升温匹配反应焓的判据',['一个可逆反应的正向放热，保持体积不变升温','一个正向放热的可逆反应已达平衡，保持压强不变升温'],['Heating a reversible system at fixed volume','Raising the temperature of an equilibrated mixture while holding pressure steady']);
edit('C-THEORY-004-V1','取消无浓度依据的多数未电离推断',[['en',2,'Most acid remains molecular because proton donation to water is incomplete','Acetic acid establishes an equilibrium in which molecules coexist with ions because ionization is incomplete']]);
clarify('C-EXP-001-V1','按足量最小量程明确题意',['应选哪种容量以便一次量取且读数较精细','能一次量取的最小量程是哪一个']);
clarify('C-EXP-001-V5','明确近侧标尺',['量筒刻度','量筒近侧的刻度']);
edit('C-EXP-001-V2','干扰项中英均写液面高度',[['zh',1,'液体体积的一半','液柱高度的一半']]);
const burette = rows.find(x=>x.key==='C-EXP-001-V3');
for (const lang of ['zh','en']) {
  burette[lang][1]=burette[lang][1].map(x=>Number(x.split(' ')[0]).toFixed(2)+' mL');
  burette[lang][2]=burette[lang][2].replace('18.4 mL','18.40 mL');
}
burette.calculation.result='18.40';
changes.set(burette.key,'选项与滴定管差值统一保留两位小数');
clarify('C-EXP-001-V6','排除石块吸水',['完全浸没且不溶的石块','完全浸没、不溶且不吸水的石块'],['an insoluble stone','an insoluble nonporous stone']);
clarify('C-EXP-002-V6','明确排水且仅要求不与水反应',['无泄漏装置收集','无泄漏装置用排水法收集'],['a partially water soluble inert gas','a gas that dissolves partially but does not react with water']);
clarify('C-EXP-003-V3','改为求质量而非称量指令',null,['Weigh the anhydrous solid that separates','Find the mass of anhydrous solid that separates']);
clarify('C-EXP-004-V3','明确每轮进料基数',['每次转化进入原料的','每轮转化当轮进料的']);
// Raise the reasoning demand of single-operation items without changing the published rubric.
function task(key, zh, en, reason, why, expression, intents) {
  const item = rows.find(x=>x.key===key);
  for(const [lang,stem,exp] of [['zh',zh,reason],['en',en,why]]) {
    item[lang][0] = stem;
    item[lang][2] = exp + (lang==='zh'?'。选 '+item.answer+'。':'. Choose '+item.answer+'.');
  }
  if (expression) item.calculation.expression=expression;
  if (intents) Object.keys(item.misconceptions).forEach((letter,i)=>{item.misconceptions[letter]=intents[i]});
  changes.set(key,'改为需要两步推理的中等题');
}
task('M-SET-001-V2','全集有 37 个元素，子集 A 和 B 各有 8 个，交集含 4 个。求并集的补集大小。','A universe contains 37 elements. Subsets A and B each have 8 members and overlap in 4. How many are in neither set?','先用容斥算出并集，再取补集，37−(8+8−4)=25','Correct for double counting before complementing, 37−(8+8−4)=25','37-(8+8-4)',['误加并集','直接取全集','只求并集']);
task('M-SET-001-V5','共 52 张卡片，带星号的 11 张，带圆点的 9 张，同时带这两种记号的 3 张。两种记号都没有的有多少张？','Among 52 cards there are 11 stars and 9 dots, one of each at most per card. Exactly 3 cards show both symbols. Count the unmarked cards.','先算至少有一种记号的卡片数，再排除，52−(11+9−3)=35','Remove the distinct marked cards from the deck, 52−(11+9−3)=35','52-(11+9-3)',['取全集','只计有记号的','把有记号的加回']);
task('M-STAT-001-V3','一组数据的最小值为 37。各数乘 2 后极差为 32，原最大值是多少？','The smallest original observation is 37. Multiplying every observation by 2 produces a range of 32. Recover the original maximum.','还原原极差后再加最小值，37+32÷2=53','Undo the scaling and move up from the original minimum, 37+32÷2=53','37+32/2');
task('M-STAT-001-V6','某仪表最小读数为 54，最大值与最小值的平均数为 68。最高读数是多少？','The lowest reading is 54. Averaging only the two extreme readings gives 68. What is the highest reading?','最大值与最小值的和是其平均数的两倍，2×68−54=82','Restore the sum of both extremes before removing the smaller one, 2×68−54=82','2*68-54');
task('M-GEO-002-V2','棱锥底面是邻边长为 6 和 7 的矩形，垂直高度为 8，体积是多少？','A pyramid rises to height 8 above a rectangular base measuring 6 by 7. Calculate its volume.','先求矩形面积，再取同底等高棱柱体积的三分之一，6×7×8÷3=112','Multiply the base dimensions and use one third of the corresponding prism volume, 6×7×8÷3=112','6*7*8/3');
task('M-GEO-002-V3','正方体所有棱的长度之和为 108，求其全部表面积。','All edges of a cube have a combined length of 108. What area covers its entire exterior?','先平分给十二条棱求得棱长 9，再合计各面面积，6×9²=486','Sharing the total among twelve edges gives side 9. The surface covers 6×9²=486','6*(108/12)**2');
task('M-PROB-001-V9','从 8 位学生中选两人，不区分顺序。若两人都必须来自其中指定的 4 人，能选出多少对？','Choose an unordered pair from 8 students. Both must belong to a designated subset of 4. How many pairs qualify?','先缩小可选范围，再去掉反序重复，4×3÷2=6','Restrict the pool first and count each pair once, 4×3÷2=6',null,['未限制在指定子集','直接取全部人数','未去顺序']);
const pairCount=rows.find(x=>x.key==='M-PROB-001-V9');
pairCount.calculation={expression:'4*3/2',result:'6',unit:''};
for(const lang of ['zh','en'])pairCount[lang][1][0]='28';

task('C-THEORY-001-V6','某二价阳离子与原子序数为 8 的氧形成的二价阴离子有相同的电子数。阳离子有几个质子？','A doubly positive ion has as many electrons as a doubly negative oxygen ion. Oxygen has atomic number 8. Find the proton count of the cation.','先由氧的负电荷还原电子数，再根据阳离子电荷确定质子数，8+2+2=12','Account first for electron gain by oxygen and then for electron loss by the cation, 8+2+2=12',null,['把电子数翻倍','漏算两个电荷','误取电子数']);
task('C-EXP-001-V6','量筒内水为 32 mL。完全浸没一块不吸水的石头和一个体积为 4 mL 的支架后读数为 53 mL，无气泡或液体损失。石头体积多大？','Water initially reads 32 mL. Submerging a nonporous stone and its 4 mL support gives 53 mL with no bubbles or loss. Find the stone volume.','总排水量还包括支架，扣掉它得到 53−32−4=17 mL','Remove the support contribution from the rise, 53−32−4=17 mL','53-32-4',['差值反向','只减去支架','加初值而非减去']);
for(const [key,old,newLabel] of [
 ['P-MECH-003-V3','误用质量差','忽略黏合后增加的质量'],
 ['P-THERM-003-V3','忽略做功','漏计第二阶段的定容吸热'],
 ['P-EM-002-V6','用错电阻','把电流数值当作电压'],
 ['P-MODERN-001-V2','漏频率变化','将原能量与逸出功的差取绝对值'],
 ['P-MODERN-002-V5','误取部分能量','把完整能量差直接平分'],
 ['P-EM-001-V3','误算比例','误取初始电荷量'],
 ['P-EM-001-V3','忽略变化','只算末态电荷量'],
 ['C-BASIC-004-V4','取倒数','把纯度当物质的量'],
 ['M-GEO-002-V8','只用边长作除数','用体积直接除以底边长'],
 ['C-THEORY-001-V9','以为均为正离子','只比较常见稳定离子而未核算电子数']
]){
  const item=rows.find(x=>x.key===key), letter=Object.keys(item.misconceptions).find(k=>item.misconceptions[k]===old);
  assert.ok(letter,key);
  item.misconceptions[letter]=newLabel;
  changes.set(key,'修正错误选项的误因标签');
}
// Preserve the exact pre-formula draft for replaying the December acceptance evidence.
const priorRows = structuredClone(rows);
edit('P-THERM-001-V9','给出方均根速率与平均平动动能的关系',[
 ['zh',0,'两种理想气体温度相同，','理想气体分子的平均平动动能满足 m vᵣₘₛ² / 2 = 3 k T / 2，其中 m 是分子质量，vᵣₘₛ 是方均根速率，k 为玻尔兹曼常量，T 为绝对温度。两种理想气体温度相同，'],
 ['en',0,'At equal temperatures','The mean translational kinetic energy of an ideal gas molecule satisfies m vᵣₘₛ² / 2 = 3 k T / 2, where m is its mass, vᵣₘₛ its root mean square speed, k the Boltzmann constant and T the absolute temperature. At equal temperatures']]);
edit('P-OPT-002-V9','给出振幅投影和光强平方关系',[
 ['zh',0,'线偏振光通过理想偏振片，电场与透光轴夹角为 60°。','线偏振光通过理想偏振片，电场与透光轴夹角为 θ。透射与入射电场振幅之比为 cos θ，光强与振幅的平方成正比。若 θ = 60°，'],
 ['en',0,'A linearly polarized beam has its electric field at 60° to the pass axis of an ideal filter. What','For linearly polarized light incident on an ideal polarizer, the transmitted to incident field amplitude ratio is cos θ, where θ is the angle between the incident electric field and the transmission axis. Intensity is proportional to the square of the amplitude. For θ = 60°, what']]);
// Solve from the stated givens independently of the keyed letter, arithmetic string and option order.
// Order is V1...V9. A text answer checks both languages, a number also checks the displayed unit.
const expected = {
 'M-SET-001':[21-6+14,37-8-4,8,26-8+19,52-11-6,6,34-28,45-27,4],
 'M-INEQ-001':[7,8,11,11,10,13,5,8,2*9],
 'M-FUNC-001':[12,4*12,13,15,6*11,12,6,2-8,14-3],
 'M-FUNC-002':[2**5,3**4,45,2**7,3**5,72,4,3,360/40],
 'M-SEQ-001':[7+40,6*45,4*3,23+39,13*9,8*2.5,-3,39*4,6*27],
 'M-CALC-001':[6*5,9,30*3,14*4,13,56*4,7,6**2,3*8],
 'M-GEO-001':[21/3,Math.hypot(8,15),22,20/5,Math.hypot(12,35),26,8-12,2*Math.hypot(5,12),6-7],
 'M-ALG-001':[30-24,28-15,44-6,-12,64-25,48-9,12/2,8-3,Math.hypot(4,3)],
 'M-GEO-002':[Math.hypot(3,4,12),14*8,81*6,Math.hypot(17,144),150,294-96,6,108/12,8*54-216],
 'M-PROB-001':[0.73,0.14,78,0.64,0.195,136,'2/3',0.2+0.15-0.03,6],
 'M-STAT-001':[100/5,12**2,37+16,176/8,20**2,68+14,48/4,6**2,33],
 'M-STAT-002':[72+11,2.5,0.04,48+19,3,0.12,34+12,80-18,0.74],
 'P-MECH-001':[25,12*4,7,17,9*6,9,-13,2*11-4,6.5],
 'P-MECH-002':[20/4,50+10,20-8,42/6,80-24,30-18,14+6,12/6,21+15],
 'P-MECH-003':[12,2.4+1.6,30/5,24,3.5+2.5,20/5,35,-6-10,30/6],
 'P-MECH-004':[10*3,49-9,400/200,12*8,8-50,630/150,-66,Math.sqrt(54/1.5),240/0.6],
 'P-MECH-005':[48,8,6,6,20,6,8,8,9],
 'P-MECH-006':[0.4,2.5*8,12*2,1.4,4*0.6,42,4*9,24/3,32/2],
 'P-EM-001':[6,36-8,54-24,9,22-6,40/2,-21,15-7,27],
 'P-EM-002':[1.5,28*3,12-2,1.25+3.75,18*5,8*1.5,20-5,3,6/2],
 'P-EM-003':[4,30,6,3.6,12,28,5,6,15],
 'P-EM-004':[0.24,4,0.4,0.15,6,0.5,0,3.6/60,2.4/0.4],
 'P-THERM-001':['仍做无规则运动~Moves randomly','单位面积每秒所受冲量增大~More impulse per area per second','相同~Equal','水分子的无规则撞击~Irregular molecular impacts','分子数密度~Number density',2,'各方向撞击有随机涨落~Impacts fluctuate randomly','变为两倍~Doubles',0.5],
 'P-THERM-002':[7,216,120,12,60,12,360,375,20],
 'P-THERM-003':[105,130,25,80,205,115,25,0.2,-35],
 'P-OPT-001':[58,1.5,5,37,0.42,16,63,0.6,10],
 'P-OPT-002':[6,'变宽~Widens','无光~No light',2,'红光~Red is wider','透光轴平行电场~Axis parallel to the electric field',4.5,'保持原宽~It stays the same',0.25],
 'P-MODERN-001':[3.1,3.5,4.1,4.6,2.5,2.5,3.7,3,2.4],
 'P-MODERN-002':[6,4.8,-3.4,5.5,5.5,0.85,-3.5,5,10.2],
 'P-MODERN-003':[20,10,128,33,135,7,26,5,91],
 'C-BASIC-001':['纯水和纯冰~Pure water with pure ice','干冰升华~Dry ice subliming','组成比例可以改变~Composition can vary','金刚石和石墨~Diamond and graphite','水蒸气直接形成霜~Water vapor forming frost directly','混合物~Mixture','均一混合物~Homogeneous mixture','熔化是物理变化，燃烧是化学变化~Melting is physical and burning is chemical','溶剂挥发后留下原先溶解的盐~Evaporation leaves a residue of salt previously dissolved in the solvent'],
 'C-BASIC-002':['CaCl₂',4,6,'Al₂(SO₄)₃',2,24,'Mg(NO₃)₂',7,24],
 'C-BASIC-003':[0.3,10,0.2,0.4,10.5,1.5,0.24,15,120],
 'C-BASIC-004':[3.5,1.7,0.7,1,1.5,1.2,60,0.7,0.6],
 'C-BASIC-005':[15.6,30,207.5,44.8,30,66.4,24,0.3,300],
 'C-MATTER-001':['CaO','锌~Zinc','Na₂CO₃','Al₂O₃','FeCl₂','BaCl₂','SO₂','Fe','NaHCO₃'],
 'C-MATTER-002':['羟基~Hydroxyl','CH₂=CH₂','CH₃COOCH₂CH₃','CH₃COOH',2,'乙醇~Ethanol','CH₃CH₂CHO',10,'CH₃CH₂COOH'],
 'C-MATTER-003':['Cu²⁺',6,1.2,'Mg',5,0.5,'CO',6,0.6],
 'C-MATTER-004':['Na⁺, NO₃⁻','Na₂SO₄','Na⁺, K⁺, Cl⁻','H⁺, OH⁻','Cl⁻','Cu²⁺, OH⁻','K⁺, Cl⁻','CO₃²⁻','Na⁺, K⁺, NO₃⁻'],
 'C-THEORY-001':[3,'Na > Mg > Al','Na⁺, Ne',2,'K',12,13,'Cl > Mg > Na','Ca²⁺'],
 'C-THEORY-002':['NaCl','NaOH','分子间作用力~Intermolecular attractions','N₂','直线对称使键偶极抵消~Linear symmetry cancels bond dipoles','水分子间氢键~Hydrogen bonds between water molecules','HBr','离子之间有静电吸引，铵根内部有共价键~Ions attract electrostatically and ammonium has covalent bonds','乙醇分子之间可形成氢键~Ethanol molecules hydrogen bond to each other'],
 'C-THEORY-003':[0.04,'向生成氨一侧~Toward ammonia','逆反应~Reverse',0.09,'平衡不移动~Position unchanged','正逆反应速率都增大~Both rates rise',0.5,'向生成二氧化氮的方向移动~More nitrogen dioxide forms','增大~It increases'],
 'C-THEORY-004':['乙酸~Acetic acid','盐酸的 pH 更低~Hydrochloric acid has lower pH','CH₃COONa','KCl','减小~Decreases','铵根水解~Ammonium hydrolysis','蔗糖~Sucrose','电离程度增大，浓度减小~Fraction rises and concentration falls','碳酸根从水接受质子~Carbonate accepts protons from water'],
 'C-EXP-001':['50 mL','液面最低点~Bottom of the meniscus',18.4,'容量瓶~Volumetric flask','偏大~Too high',17,'相应规格的单标线移液管~Matching volumetric pipette','偏低~Underestimated',16.15],
 'C-EXP-002':['排水集气~Water displacement','二氧化碳~Carbon dioxide','装置原有空气混入~Residual air entered the jar','气体上升排出下方空气~Rising gas pushes air downward','支持燃烧~Supports combustion','部分气体留在水中~Some gas stays dissolved','气体下沉使空气向上排出~The gas sinks and pushes air upward','氮气~Nitrogen','偏大~Overestimated'],
 'C-EXP-003':['过滤~Filtration','与水分层且更易溶解溶质~Separate layer and greater solute affinity',36,'蒸馏~Distillation','分液漏斗~Separating funnel',8,'蒸馏~Distillation',0.75,27],
 'C-EXP-004':[85,135,64,90,300,112.5,72,85,140]
};
const units = {
 'P-MECH-001':'m m s m m s m m/s m/s',
 'P-MECH-002':'m/s² N N m/s² N N N m/s² N',
 'P-MECH-003':'N·s kg·m/s m/s N·s kg·m/s m/s N N·s m/s',
 'P-MECH-004':'J J m/s J J m/s J m/s W',
 'P-MECH-005':'m/s² N km/s m/s² N km/s m N -',
 'P-MECH-006':'s m/s cm s m/s cm - Hz cm',
 'P-EM-001':'N/C J μC N/C J μC μN V V',
 'P-EM-002':'A J V A J V V A Ω',
 'P-EM-003':'N μN cm N μN cm A μN cm',
 'P-EM-004':'Wb V A Wb V A Wb Wb m/s',
 'P-THERM-002':'L kPa - L kPa - K K L',
 'P-THERM-003':'J J J J J J J - J',
 'P-OPT-001':'- - m - - m - - m',
 'P-OPT-002':'mm - - mm - - mm - -',
 'P-MODERN-001':'eV eV eV eV eV eV eV eV V',
 'P-MODERN-002':'eV eV eV eV eV eV eV eV eV',
 'P-MODERN-003':'- mg - - mg - - - -',
 'C-BASIC-003':'mol/L - mol/L mol/L - mol/L mol - mL',
 'C-BASIC-004':'mol mol mol mol mol mol g/mol mol mol',
 'C-BASIC-005':'L L kPa L L kPa L/mol - K',
 'C-MATTER-003':'- - mol - - mol - - mol',
 'C-THEORY-003':'mol/(L·s) - - mol/(L·s) - - mol/L - -',
 'C-EXP-001':'- - mL - - mL - - mL',
 'C-EXP-003':'- - g - - g - - g',
 'C-EXP-004':'- kg kg - kg kg kg - kg'
};
function audit(items, sourceRows=rows) {
 assert.equal(items.length,423);
 assert.equal(new Set(items.map(i=>i.key)).size,423);
 const ledger=[];
 for (const item of items) {
   const {key,topicCode,slot,localizations,optionMetadata}=item;
   const target=expected[topicCode][slot-1];
   const unit=units[topicCode]?.split(' ')[slot-1]??'-';
   const suffix=unit==='-'?'':' '+unit;
   const row=sourceRows.find(r=>r.key===key), before=original.find(r=>r.key===key);
   assert.equal(item.source.sourceContentSha256,sha256(row),key+' source revision');
   for (const lang of ['zh','en']) {
     const {options,correctAnswer,explanation}=localizations[lang];
     assert.equal(correctAnswer,row.answer,key);
     assert.ok(explanation.endsWith(lang==='zh'?'选 '+correctAnswer+'。':'Choose '+correctAnswer+'.'),key+' '+lang);
     assert.equal(options.find(o=>o.id===correctAnswer)?.text,row[lang][1]['ABCD'.indexOf(correctAnswer)],key);
     const text=String(target).split('~');
     const matching=options.filter(o=>{
       if(typeof target==='string')return o.text===(lang==='en'?text.at(-1):text[0]);
       assert.ok(o.text.endsWith(suffix),key+' unit '+o.text);
       const num=Number(o.text.slice(0,o.text.length-suffix.length));
       assert.ok(Number.isFinite(num),key);
       return Math.abs(num-target)<1e-8;
     });
     assert.deepEqual(matching.map(o=>o.id),[correctAnswer],key+' '+lang);
     assert.equal(explanation.includes('undefined'),false);
     assert.deepEqual(options.filter(o=>o.id!==correctAnswer).map(o=>o.id).sort(),optionMetadata.map(o=>o.optionId).sort());
   }
   const decision=sourceRows===priorRows && sha256(before)===sha256(row) ? undefined : changes.get(key);
   assert.equal(!!decision,sha256(before)!==sha256(row),key);
   assert.equal(row.answer,before.answer,key);
   ledger.push({key,skill:item.skill,round:item.round,designedDifficulty:item.designedDifficulty,
     expected:target,unit,method:item.calculation?'expression-and-answer':'content-and-answer',
     answer:row.answer,answerZh:row.zh[1]['ABCD'.indexOf(row.answer)],answerEn:row.en[1]['ABCD'.indexOf(row.answer)],
     reasoning:row.zh[2],distractors:row.misconceptions,revision:decision??null,
     inputDigest:sha256(before),reviewedDigest:sha256(row),contentDigest:item.bilingualContentSha256,
     humanReviewCompleted:false,formalPublicationAllowed:false});
 }
 for(const code of Object.keys(expected)){
   for(let round=1;round<=3;round++){
     const group=items.filter(i=>i.topicCode===code&&i.round===round);
     assert.deepEqual(group.map(i=>i.designedDifficulty),['basic','medium','medium']);
     assert.equal(new Set(group.map(i=>i.skill)).size,3);
   }
 }
 return ledger;
}
module.exports={rows,priorRows,audit,changes};
