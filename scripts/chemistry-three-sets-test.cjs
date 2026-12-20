'use strict';
const assert=require('node:assert/strict');
const {verifyThreeSets}=require('./nonmath-three-sets-test-helpers.cjs');
function verifyAnswers(check){
  const fix=(n,d=0)=>n.toFixed(d);
  const mol=n=>fix(n,2)+' mol';
  const concentration=(n,d=2)=>fix(n,d)+' mol/L';
  // 物质分类与化学用语
  check(1,'由同一种元素组成的混合物','A mixture containing one element');
  check(2,'凝华','Deposition');
  check(3,'NaHCO₃');
  check(4,'食醋与小苏打反应产生二氧化碳','Vinegar reacts with baking soda to form carbon dioxide');
  check(5,'混合物','Mixture');
  check(6,2*(4+5));
  check(7,'Co');
  check(8,'Ca(OH)₂');
  check(9,[6/2,6/3].join('∶'));
  check(10,'3N₂');
  // 溶液、物质的量和气体
  check(11,concentration(2/10*25/100,3));
  check(12,1.2*50*.15+' g');
  check(13,2+Math.log10(100));
  check(14,concentration((.35*.75)/.75));
  check(15,(90*.1+10)/(90+10)*100+'%');
  assert.equal(fix((.6/1)/(2.4/12)), '3');
  check(16,'CH₃');
  check(17,mol(4.4/44+5.6/28));
  check(18,mol(.8-2*.30));
  check(19,mol(.4*2));
  check(20,mol(25*.8/100));
  check(21,(450/300)/2);
  check(22,(2*150+60)/3+' kPa');
  check(23,100*3/(3+7)+'%');
  assert.equal(300/360,5/6);
  check(24,'5/6');
  check(25,6*4/20+' L');
  // 无机物与有机物
  check(26,[2,1].join('∶'));
  check(27,'Ca(OH)₂');
  check(28,'水和氧气共同参与','Water and oxygen both participate');
  check(29,'碳酸钙粉末','Powdered calcium carbonate');
  check(30,'FeCl₃');
  check(31,'CH₃CHO');
  check(32,(3*4+4)/2);
  check(33,2); // 正丁烷和异丁烷
  check(34,'乙酸和甲醇','Ethanoic acid and methanol');
  check(35,'芳香烃','Aromatic hydrocarbon');
  // 氧化还原与离子反应
  const trivalent=(4*2-3*2)/(3-2);
  check(36,[3-trivalent,trivalent].join('∶'));
  check(37,(4-(-4))+' mol');
  check(38,'化合价升高，被氧化','Its oxidation number rises and it is oxidized');
  check(39,mol(.15*2));
  check(40,'1∶1');
  check(41,'白色沉淀保留','The white solid persists');
  check(42,mol(.30-.20));
  check(43,'CH₃COOH');
  check(44,'溶解且产生气泡','It dissolves with bubbling');
  check(45,'硫酸铜','Copper sulfate');
  // 结构、速率、平衡和电解质
  check(46,20*.9+22*.1);
  check(47,18-2);
  check(48,'氟','Fluorine');
  check(49,'NaOH');
  assert.equal(37-35,2);
  check(50,'两个中子','Two neutrons');
  check(51,'NH₄Cl');
  check(52,'键有极性，分子无极性','Polar bonds, nonpolar molecule');
  check(53,'层与层之间的吸引','Attraction between sheets');
  check(54,'溴','Bromine');
  check(55,'非极性有机溶剂','A nonpolar organic solvent');
  check(56,fix((.80-.28)/40,3)+' mol/(L·s)');
  check(57,'不移动','No shift');
  check(58,'放热','Exothermic');
  check(59,'只改变溶液浓度','Vary only solution concentration');
  check(60,'保持不变','It stays the same');
  check(61,concentration(.20*.05,3));
  check(62,'向生成乙酸分子的方向移动','It shifts toward molecular acid');
  check(63,'钠离子和氯离子','Sodium ions and chloride ions');
  check(64,concentration((.1+.1*2)/2));
  check(65,concentration(.12+.04*2));
  // 实验和工艺物料衡算
  check(66,'仍偏低','Still too low');
  check(67,fix(18.95-1.30,2)+' mL');
  check(68,'偏少','Less');
  check(69,'引流以减少飞溅','Direct the flow to reduce splashing');
  check(70,fix(29/(46.5-32),2)+' g/mL');
  check(71,'气体从瓶底进入，空气从上部排出','Gas enters near the base and air leaves at the top');
  check(72,101-3+' kPa');
  check(73,'空白也变色，不能据此确认样品含水','The positive blank prevents confirmation of moisture in the sample');
  check(74,(80-4)/80*100+'%');
  assert.ok(60/30>60/50);
  check(75,'甲平均产气较快，总产气量相同','The first is faster on average with the same total gas yield');
  check(76,'少量冷水分次洗涤','Several small cold water rinses');
  check(77,80*(60-20)/(100+60)+' g');
  check(78,'滤液','Filtrate');
  check(79,16*(1-.75)**2+' g');
  check(80,fix(18.43-10,2)+' g');
  check(81,(12-10*.8)/.5+' t');
  check(82,500*(1-.12/.30)+' kg');
  check(83,'防止惰性气体不断积累','Prevent accumulation of inert gas');
  check(84,800-.70*900+' MJ');
  check(85,'二氧化碳','Carbon dioxide');
}
verifyThreeSets({
  subject:'chemistry',builder:require('./build-chemistry-three-sets.cjs'),verifyAnswers,
  sampleTopics:["C-BASIC-003","C-MATTER-002","C-THEORY-003","C-EXP-003","C-EXP-004"],
});
