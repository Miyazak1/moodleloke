# 十五份物理化学材料的实质技术复核

日期：2026-12-12。范围是已准备的七份主题修订和八题化学译文。执行了答案推导、选项排除、译文/题意核对、大纲映射、设计难度建议、同质题识别及既有流程绑定检查。未发布、未写数据库、未访问线上或 test。使用公开教材作只读参考，无外部模型调用或模型费用。

## 结果与限制

- 15 份材料都有绑定当前内容指纹的逐题结论，详见 `nonmath-content-technical-review-20261212.json`。
- 9 项有针对这些题的可复现计算/有限语义规则，另 6 项为定性 AI 技术复核。后者没有被包装成通用科学求解器或独立人工审核。
- 两个未发布草稿补明确模型边界，记录为新草稿版本并保留修改前题干/指纹。原始题目和原答案未改，不能将新增条件的版本当作原文忠实翻译。
- 两道硫酸根检验题考查相同试剂配对，本批最多按 14 个不同任务处理，诊断选题审查清单中同组最多一题。此记录尚未改变线上或本地运行中的选题策略。
- 建议设计难度为基础 12、中等 3、较难 0；去重后基础 11、中等 3。这是基于解题步骤的建议，`studentCalibrated=false`，不是学生实测校准。不能用它宣称已经补足二十题配比。

## 逐题结论

| 材料 | 答案 | 推导/复核要点 | 本地修订或建议 |
| --- | --- | --- | --- |
| 旧题 #1155，分子动理论 | D | 在入门经典分子模型中，碰撞传能直至热平衡；平均平动能表述不代表所有内能模式或每个分子能量相同 | 保留分子动理论映射，基础；平均量/模型边界记录为审核备注 |
| 旧题 #1177，等温膨胀 | A | 固定理想气体等温时 ΔU=0，吸热等于对外做功，即 150 J | 中等；检查做功符号，未改变答案 |
| 旧题 #1225，双缝干涉 | C | 固定其他条件，条纹间距与缝距成反比，减小缝距会增大间距 | 从机械波改归物理光学的建议保留，基础 |
| 旧题 #1184，光电效应 | D | 明确单光子模型且低于阈频后，同波长增加光强不改变单个光子能量 | 草稿版本 2 明确阈频和固定波长条件；属于待审新题版本 |
| 归档 #603，原子跃迁 | C | 辐射向下跃迁释放能量差为光子 | 草稿版本 2 明确 radiative；不把一般退激一概解释为光子发射 |
| 归档 #624，四个半衰期 | D | 剩余比例 2^(-4)=1/16，唯一数值选项 | 基础；现有 MathContent 实际将旧转义格式渲染为分数，无需改原选项 |
| 监督包 #941，理想气体 | B | 用绝对温标代入 P₁V₁/T₁=P₂V₂/T₂，末态体积 2.67 L | 273 与 273.15 两种换算都得到该选项，中等；中文旧批准不作为英文新批准 |
| 化学三月 Q19，物质用途 | C | 题源意图是识别不恰当的甲醛食品处理用途，其他为给定教材情景下的常见用途 | 更适合常见物质性质为主、有机物为辅，不按物质分类算覆盖；基础。不是医疗或操作建议 |
| 化学三月 Q36，硫酸根检验 | A | 盐酸酸化后加氯化钡；不能用硫酸引入被检离子 | 基础；保留来源绑定的平文本符号，规范排版需单独等价性核对 |
| 化学三月 Q38，加成反应 | C | 乙烯与氯化氢加成，A/B 为取代，D 为氧化 | 建议基础，不能仅按卷面题号标较难 |
| 化学三月 Q39，有机物概念 | B | 有机物必含碳，不等于含碳物质都是有机物；溶解性、导电性和键型均不宜用“全部”断言 | 建议基础；有机盐提供离子性反例，不宣称所有有机物均导电 |
| 化学四月 Q17，硫酸根检验 | B | 与三月 Q36 同一试剂配对任务，选项顺序不同 | 基础；同一诊断最多选一题，来源和正确选项 A/B 仍各自保留 |
| 化学四月 Q21，复分解 | D | 盐酸与氢氧化钠中和；其他依次为化合/燃烧、分解、置换 | 基础，保留离子反应主题 |
| 化学四月 Q32，气体干燥 | C | 干燥剂须除水且不消耗被干燥气体，碱性干燥剂与给定氨气相容 | 基础，分离提纯主题；没有声称做过实验 |
| 化学四月 Q46，元素推断 | A | 黄绿色 Z₂ 固定 Cl；最简单有机物 VU₄ 固定甲烷，再结合燃烧、石蕊/石灰水线索唯一确定 H,C,O,Cl | 建议常见无机物性质为主、有机物为辅，中等；不能只凭“甲烷”按较难有机反应计覆盖 |

上述新增映射/难度仅记录在技术复核结论，八道原译文仍绑定原始知识点、原文指纹和原答案；未回写原题或发布。

## 对照的公开资料

以下为论证参考，不是新采集的题源或 CSCA 官方审核凭证。没有复制整篇教材。

- 光电效应阈频及强度：[OpenStax, Photoelectric Effect](https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect)。
- 理想气体等温过程与第一定律：[OpenStax, First Law of Thermodynamics](https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics)。
- 双缝关系：[OpenStax, Mathematics of Interference](https://openstax.org/books/university-physics-volume-3/pages/3-2-mathematics-of-interference)。
- 衰变与半衰期：[OpenStax, Radioactive Decay](https://openstax.org/books/university-physics-volume-3/pages/10-3-radioactive-decay)。
- 辐射跃迁：[OpenStax, Atomic Excitations and De-Excitations](https://openstax.org/books/college-physics-ap-courses/pages/30-5-applications-of-atomic-excitations-and-de-excitations)。
- 分子平均平动能的模型：[OpenStax, Kinetic Theory](https://openstax.org/books/college-physics/pages/13-4-kinetic-theory-atomic-and-molecular-explanation-of-pressure-and-temperature)。
- 气体状态量和温标：[OpenStax, Ideal Gas Law](https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law)。
- 硫酸根试剂顺序：[Chemguide, Testing for Negative Ions](https://chemguide.co.uk/14to16/analysis/anions.html)。
- 乙烯与氯化氢加成：[Chemistry LibreTexts, Introduction to Addition Reactions](https://chem.libretexts.org/Bookshelves/General_Chemistry/Map%253A_General_Chemistry_%28Petrucci_et_al.%29/27%253A_Reactions_of_Organic_Compounds/27.05%253A_Introduction_to_Addition_Reactions%253A_Reactions_of_Alkenes)。
- 有机盐反例：[PubChem, Sodium Acetate](https://pubchem.ncbi.nlm.nih.gov/compound/DTXSID2027044)，并结合 [OpenStax, Ionic Bonding](https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding)。

## 既有流程接入验证

不是把十五份材料全部塞进“原文翻译”流程：

1. 八道化学原题译文逐条匹配既有 `translation-work-pack-v1-2026-09-14.json` 中的真实来源任务，八个原文指纹全部一致，工作包自身指纹校验通过。利用现有 `buildPromptArtifact` 及 `requestItems`，成功生成其所属七个原批次的真实绑定提示材料。
2. 提示材料的模型字段明确标记 `UNCONFIGURED_UNEXECUTED_REVIEW_PREFLIGHT`，`executionAuthorized=false`。没有执行模型调用、没有冒充 provider response。原批次还含其他未翻译条目，不能把这八道草稿算成七个已完成批次。
3. 七份跨库解析/题意修订并非原文忠实翻译，尤其两份增加条件的草稿；它们需要既有内容修订、版本和审核流程，不冒充翻译工作包完成记录。
4. 用现有审核代码验证：`automated_technical_auditor` 身份不能冒充 `independent_bilingual_subject_reviewer`；本技术复核台账不能跳过绑定的 prompt/response-gate 直接成为正式人工审核包。测试夹具只验证拒绝边界，没有用于真实审核签名。

正式人工审核记录与允许签名配置仍未具备。**本轮已经完成实质技术复核，而不是完成独立人工审核或正式发布**。不会生成一个自称“人工通过”的字段来推进。

## 本地验证与下一步

`scripts/nonmath-content-technical-review-test.cjs` 复跑十五项内容绑定、九项有限模型、同质题和审核身份边界检查；修改半衰期数字后会重新求解，移除阈频条件或改动材料内容会使对应检查失败。原盘点/翻译绑定回归继续通过。

现有 MathContent 组件服务器渲染十五题共九十个字段，无 KaTeX 错误；半衰期题三个分数选项实际产生分数结构。没有为此修改题面组件，也没有把服务器渲染结果冒充宽屏/手机端验收。

证据：`E:/CodexData/build/moodlelike/nonmath-content-review-20261212/`：

- `technical-review-results.json`：逐题计算/有限模型与身份边界结果。
- `existing-pipeline-binding.json`、`unexecuted-translation-batch-*.json`：真实任务匹配与未执行提示材料。
- `existing-mathcontent-render.json`：实际组件服务器渲染结果。

下一步必须区分：先形成真实的独立内容审核记录与版本准入，再扩充不同主题、不同难度的足量题，最后运行物理、化学二十题→报告→Agent 的正式本地验收。本批没有较难题且不足二十个不同任务，不能立即进入这项成功验收。

```powershell
node scripts/nonmath-content-technical-review-test.cjs
node scripts/cscapilot-english-content-inventory-test.cjs
```
