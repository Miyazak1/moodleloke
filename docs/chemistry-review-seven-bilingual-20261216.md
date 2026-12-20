# 化学七题修订 · 中英审阅稿

本材料是技术复核与工程验收稿，未获独立人工签署或正式发布资格。设计难度不是学生实测校准。

## 修订题目

### c05 · C-BASIC-005 · 诊断主选 · 较难

题源 recovery:941

双语内容指纹 1502893a6443627d24c18316066c92efa3c97d82117319fd75ad909dcac74e98

**中文**

理想气体初态为 P1 = 100 kPa、V1 = 2.40 L、T1 = 300 K，准确取出 dn = 0.0250 mol 气体。剩余气体借助可移动活塞达到 T2 = 400 K、P2 = 120 kPa，此后不再进出气体，也不发生反应。取 R = 8.314 kPa L mol^-1 K^-1，求末态体积。

- A. 2.67 L
- B. 1.97 L
- C. 2.40 L
- D. 3.56 L

**B**　取气后物质的量减少，不能把初末状态当作同一份气体直接换算。初态 n1=P1V1/(RT1)≈0.096223 mol，取气后 n2=n1−0.0250≈0.071223 mol。用剩余气体的物质的量计算末态体积，V2=n2RT2/P2≈1.97 L。选 B。

**English**

An ideal gas initially has P1 = 100 kPa, V1 = 2.40 L and T1 = 300 K. Exactly dn = 0.0250 mol is withdrawn. The remaining gas is brought to T2 = 400 K and P2 = 120 kPa using a movable piston. No further gas enters or leaves, and no reaction occurs. Use R = 8.314 kPa L mol^-1 K^-1. What is the final volume?

- A. 2.67 L
- B. 1.97 L
- C. 2.40 L
- D. 3.56 L

**B**　Gas is removed, so the amount changes between states. Initially n1=P1V1/(RT1)≈0.096223 mol. The remaining amount is n2=n1−0.0250≈0.071223 mol. Use this amount to find the final volume, V2=n2RT2/P2≈1.97 L. Choose B.

**AI 复核依据**　分别计算取气前后的物质的量，舍去容易被读为最终结果的错误示例。

**干扰项对应的误解**

- A　忽略中途取走的气体
- C　默认气体体积固定
- D　漏算取气且多乘一次末温与初温之比


### ind-c26 · C-BASIC-004 · 诊断备用 · 较难

题源 syllabus-2025-C-BASIC-004-hydrate_water_loss

双语内容指纹 ea565d2dfb48f9f9ba5625d8ccf364ede8478e0b435ff1510dfcb6e74d0f084a

**中文**

某纯净水合盐的化学式为 MgSO₄·nH₂O。取 24.6 g 样品，失去全部结晶水后剩下 12.0 g 无水盐，未发生其他变化。已知无水盐和水的摩尔质量分别为 120 g/mol、18 g/mol。n 为多少？另取 49.2 g 原水合盐，若每个化学式单位保留 1 个水分子，剩余固体的质量是多少？

- A. n = 7，m = 24.0 g
- B. n = 7，m = 27.6 g
- C. n = 6，m = 27.6 g
- D. n = 7，m = 45.6 g

**B**　无水盐为 12.0 ÷ 120 = 0.10 mol，失去的水为 (24.6 − 12.0) ÷ 18 = 0.70 mol。水与无水盐的物质的量之比给出 n = 0.70 ÷ 0.10 = 7。第二份样品的质量是第一份的两倍，含盐 0.20 mol。每个化学式单位保留一个水分子，剩余固体的质量 m = 0.20 × (120 + 18) = 27.6 g。选 B。

**English**

A pure hydrate has formula MgSO₄·nH₂O. Removing all water of crystallization from 24.6 g leaves 12.0 g of anhydrous salt with no other change. The molar masses of anhydrous salt and water are 120 g/mol and 18 g/mol, respectively. Find n and the mass of solid left when a fresh 49.2 g sample of the hydrate retains 1 water molecule per formula unit.

- A. n = 7, m = 24.0 g
- B. n = 7, m = 27.6 g
- C. n = 6, m = 27.6 g
- D. n = 7, m = 45.6 g

**B**　The first sample contains 12.0 ÷ 120 = 0.10 mol of anhydrous salt and loses (24.6 − 12.0) ÷ 18 = 0.70 mol of water. The water-to-salt mole ratio gives n = 0.70 ÷ 0.10 = 7. The second sample is twice as heavy and contains 0.20 mol of salt. With one water molecule retained per formula unit, the remaining solid has mass m = 0.20 × (120 + 18) = 27.6 g. Choose B.

**AI 复核依据**　用 n 标出原结晶水数，用 m 标出第二份剩余固体的质量，分两步复算，排除只答对一问的选项。

**干扰项对应的误解**

- A　把剩余固体当成无水盐
- C　把失去的水分子数当成原结晶水数
- D　只扣一份水的质量


### c-basic-002-followup-06 · C-BASIC-002 · 普通练习 · 基础

历史参考题 c02（已退出本版，原记录仅供追溯）

双语内容指纹 6302856df7f529940144cb5ee8719c956590279439ec41ca4b758e08549c2283

**中文**

已知反应物是 Fe 和 O₂，题设指定的唯一产物是 Fe₂O₃。只按原子守恒配平，依次列出 Fe、O₂、Fe₂O₃ 的最小正整数系数。

- A. 4; 3; 2
- B. 4; 2; 3
- C. 2; 1; 1
- D. 1; 3; 2

**A**　氧分子含两个氧原子，每个氧化铁化学式单位含三个氧原子。二和三的最小公倍数是 6，故需 3 个氧分子和 2 个氧化铁化学式单位。再配平铁原子，系数依次为 4、3、2。选 A。

**English**

Fe and O₂ are the reactants in a balancing exercise with Fe₂O₃ as the sole product. Select the whole-number ratio for Fe, O₂ and Fe₂O₃ that balances both elements and cannot be reduced further.

- A. 4; 3; 2
- B. 4; 2; 3
- C. 2; 1; 1
- D. 1; 3; 2

**A**　Each oxygen molecule contains two oxygen atoms and each formula unit of iron oxide contains three. The least common multiple is 6 oxygen atoms, requiring 3 oxygen molecules and 2 formula units of iron oxide. Balancing iron then gives coefficients of 4, 3, 2 in order. Choose A.

**AI 复核依据**　题设直接给定产物，只考查原子守恒与最简整数比，不要求根据实验现象推断产物。

**干扰项对应的误解**

- B　把氧气与氧化铁的配平系数互换
- C　只配平铁，左侧少一个氧原子
- D　只配平氧，左侧铁原子不足


### c-matter-001-followup-06 · C-MATTER-001 · 普通练习 · 基础

历史参考题 c06（已退出本版，原记录仅供追溯）

双语内容指纹 0a6b592134849934cfbe0d79c89380aa9c57ce7ff39310c6ef1b53bda862beb2

**中文**

哪种物质是可与水反应生成氢氧化物的典型碱性氧化物？

- A. CO
- B. CO2
- C. SO2
- D. CaO

**D**　氧化钙是金属氧化物，能与水化合形成碱。产物是氢氧化钙，符合题目对碱性氧化物的要求。选 D。

**English**

Which substance is a typical basic oxide that reacts with water to form a hydroxide?

- A. CO
- B. CO2
- C. SO2
- D. CaO

**D**　Calcium oxide is a metal oxide that combines with water to form a base. The product is calcium hydroxide, so calcium oxide fits the stated property of a basic oxide. Choose D.

**AI 复核依据**　明确哪种物质是反应物、哪种是对应的碱，并回扣选择依据。

**干扰项对应的误解**

- A　将不成盐氧化物列为碱性氧化物
- B　混淆碳酸和氢氧化物的生成
- C　把二氧化硫的酸性误判为碱性


### c-matter-002-followup-05 · C-MATTER-002 · 普通练习 · 基础

历史参考题 c07（已退出本版，原记录仅供追溯）

双语内容指纹 c8549995e2ff2fe24071b3ed8ec5b8d0c29db4c5664d89ef4c28f600a5a727ea

**中文**

乙酸与乙醇发生酯化反应，除酯外还生成什么？

- A. 氢气
- B. 氧气
- C. 水
- D. 氯化钠

**C**　乙酸的羧基与乙醇的羟基参与酯化。生成的酯是乙酸乙酯，同时还生成水。题目问酯以外的产物，选 C。

**English**

Ethanoic acid reacts with ethanol in esterification. Besides the ester, what is produced?

- A. Hydrogen gas
- B. Oxygen gas
- C. Water
- D. Sodium chloride

**C**　The carboxyl group of ethanoic acid reacts with the hydroxyl group of ethanol in esterification. The products are ethyl ethanoate and water. The question asks for the product other than the ester, so the answer is water. Choose C.

**AI 复核依据**　点明本题的酸、醇、酯和另一产物，区分酯化和放气反应。

**干扰项对应的误解**

- A　把酯化与醇和活泼金属的反应混淆
- B　把含氧基团的变化当成放出氧气
- D　套用盐酸与氢氧化钠的中和产物


### c-matter-002-followup-03 · C-MATTER-002 · 普通练习 · 基础

历史参考题 c07（已退出本版，原记录仅供追溯）

双语内容指纹 4f353cde0c3b1638f180bd5ebf2b3bf306f1e667744fe645f78a5f80e577af4c

**中文**

哪种结构含有连接在饱和碳原子上的醇羟基？

- A. CH3CH2OH
- B. CH3CHO
- C. CH3COOCH3
- D. CH3COOH

**A**　乙醇的羟基与饱和碳原子直接相连，符合醇羟基的定义。乙酸中的羟基属于羧基，乙醛和乙酸甲酯都没有羟基。选 A。

**English**

Which structure contains an alcohol hydroxyl group attached to a saturated carbon?

- A. CH3CH2OH
- B. CH3CHO
- C. CH3COOCH3
- D. CH3COOH

**A**　In ethanol the hydroxyl group is attached directly to a saturated carbon atom, as required for an alcohol. In ethanoic acid it belongs to a carboxyl group. Neither ethanal nor methyl ethanoate has a hydroxyl group. Choose A.

**AI 复核依据**　从羟基连接的碳原子判断，分别说明其余三个结构。

**干扰项对应的误解**

- B　将醛基中的氢看成羟基氢
- C　认为酯基含有游离羟基
- D　把羧基内的羟基归为醇羟基


### c-theory-002-followup-06 · C-THEORY-002 · 普通练习 · 基础

历史参考题 c11（已退出本版，原记录仅供追溯）

双语内容指纹 9fd0327e717e649a8297f022a704fcedc72fc2c98116e282db7070a229b121c0

**中文**

固态铜为什么能够导电？

- A. 没有带电粒子
- B. 铜原子核沿导线流动
- C. 含可移动的离域电子
- D. 含有像熔盐中一样可自由移动的离子

**C**　固态铜的晶格中，带正电的离子实只能在各自的平衡位置附近振动。离域电子能在晶体中移动，在电场作用下定向移动形成电流。选 C。

**English**

Why can solid copper conduct electricity?

- A. It has no charged particles
- B. Copper nuclei flow through the wire
- C. It contains mobile delocalized electrons
- D. It contains mobile ions like those in molten salts

**C**　The positive ion cores in solid copper vibrate around fixed equilibrium positions. Delocalized electrons can move through the crystal. Their drift in an electric field produces a current. Choose C.

**AI 复核依据**　区分离子实的振动和电子的定向移动，指出实际载流粒子。

**干扰项对应的误解**

- A　混淆金属整体电中性和不存在带电粒子
- B　把电荷输运归为铜原子核定向移动
- D　混淆固态金属导电与熔盐导电
