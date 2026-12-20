# CSCAPilot 物理外部题源评估

2026-12-16 · 仅供本地编审 · [逐题索引与 18 个知识点对照](physics-qcaa-index-20261216.md)

**先用昆士兰官方试卷筛选计算题和有实测错选数据的图题，再用英国 Oak 和南非 Siyavula 补波动与热学。** 中文商业题库值得保留为第二渠道，等核实改编、翻译和分发范围后再采购。以下题量分别按原卷、网页题型及章节习题统计，有重复、超纲和需改写的内容，不能相加当作可发布题数。

## 本地需求

[现有编审包](nonmath-practice-distractors-local-20261215.md)含物理 205 道，其中 20 道诊断主选、6 道备用、179 道普通练习。普通练习基础 147 道、中等 32 道、较难 0 道。简谐振动与机械波、分子动理论、物理光学、光电效应、原子结构各有 10 道基础普通练习，均无中等或较难普通练习。这些是本地候选数据，不能推断线上库存。

[旧库抽取记录](nonmath-source-resolution-20261211.md)中的外部物理四选一有 146 道。按快照中 `generation_metadata.externalImport.dataset` 统计，142 道来自 `cais/mmlu`，4 道来自 `TIGER-Lab/MMLU-Pro`。这个口径只覆盖旧库的外部四选一，与上述候选包不合并。

## 1. 澳大利亚昆士兰 QCAA

[物理官方资料](https://www.qcaa.qld.edu.au/senior/senior-subjects/syllabuses/sciences/physics)含 2020 至 2025 年六套 General 物理选择卷，每套 20 道四选一。依照[本地大纲](csca-physics-syllabus-2025.json)逐题初筛，34 道优先复核，覆盖 9 个知识点，其中 9 道集中在圆周运动与万有引力。另 20 道需核图式，20 道需核条件或考纲，46 道暂缓。选择题评分表提供答案，双语解析和干扰项仍需编审。2023 年答案表未能从文本层读出，复核前单独标记。

[2025 年原卷](https://www.qcaa.qld.edu.au/downloads/senior-qce/sciences/snr_physics_25_ea_p1_mc_question.pdf)、[评分指南](https://www.qcaa.qld.edu.au/downloads/senior-qce/sciences/snr_physics_25_ea_mark_guide_pub.pdf#page=3)和[学科报告 PDF 第 30 页](https://www.qcaa.qld.edu.au/downloads/senior-qce/sciences/snr_physics_25_subj_rpt.pdf#page=30)可以联读。以下均取 Physics General 栏，仅用于决定审题顺序。

| 原题 | 作答数据 | 对编审的用途 |
|---|---|---|
| [Q5](https://www.qcaa.qld.edu.au/downloads/senior-qce/sciences/snr_physics_25_ea_p1_mc_question.pdf#page=3) | 正确项 B 占 43.95% | 检查卫星周期和轨道半径的比例推理，适合先独立重算。 |
| [Q8](https://www.qcaa.qld.edu.au/downloads/senior-qce/sciences/snr_physics_25_ea_p1_mc_question.pdf#page=4) | 正确项 C 占 29.69%，选 A 的占 43.71% | 检查负电荷受力、加速度与运动方向的区分，复核极板图。 |
| [Q12](https://www.qcaa.qld.edu.au/downloads/senior-qce/sciences/snr_physics_25_ea_p1_mc_question.pdf#page=6) | 正确项 B 占 22.98%，选 C 的占 65.23% | 首先核对角度定义和透视效果，再判断是否适合改编。 |

原考生群体、考试时长和图示均会影响比例。不能直接把这三题定成 CSCA 较难题，也不能据单次选择给学生判定错因。2025 年 Q15 和 Q16 共用同一材料，应避免在同一组或连续批次中重复投放。2020 与 2022 年的光子概念、2021 与 2025 年的支持力也应做语义去重。

六份选择卷末页均标示 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。[QCAA 版权说明](https://www.qcaa.qld.edu.au/copyright)列出徽标、第三方素材、学生作品等例外。可按许可改编并商用的部分，需逐题保留原卷链接、年份、许可与修改说明。改编署名示例可写作 “Modified from [Physics Paper 1, Q5](https://www.qcaa.qld.edu.au/downloads/senior-qce/sciences/snr_physics_25_ea_p1_mc_question.pdf#page=3), © State of Queensland ([QCAA](https://www.qcaa.qld.edu.au/copyright)) 2025, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).” 另记翻译、参数及图形改动，避免暗示官方背书。

## 2. 英国 Oak National Academy

[高中阶段物理目录](https://www.thenational.academy/teachers/programmes/science-secondary-aqa/units?child_subjects=physics&keystages=ks4&tiers=higher)有波、粒子、电路和电磁学等单元。[免费接口](https://open-api.thenational.academy/)支持[按学科和学段下载 JSON](https://open-api.thenational.academy/bulk-download)，包括小测题、答案和课程层面的常见误解。后者不能自动绑定到特定错选项。批量获取需要[申请密钥](https://open-api.thenational.academy/docs/about-oaks-api/api-keys)。

抽查 5 个公开课页，每课课前和课后各 6 道，共 60 道。以下仅按页面显示四个选项和一个正确选项初筛。保留原题号便于核查，尚未与批量接口数据比对。

| 课程 | 课前题号 | 课后题号 | 格式命中 | 复核提示 |
|---|---|---|---:|---|
| [横波图像](https://www.thenational.academy/teachers/programmes/physics-secondary-ks4-higher-aqa/units/measuring-waves/lessons/representing-transverse-waves) | — | 1、2、3、4、5 | 5 | 核对图轴是时间还是位置，检查读图是否有歧义。 |
| [波速公式](https://www.thenational.academy/teachers/programmes/physics-secondary-ks4-higher-aqa/units/measuring-waves/lessons/the-wave-equation) | 5 | 3 | 2 | 直接套用公式的题可能只够基础档。 |
| [波速计算](https://www.thenational.academy/teachers/programmes/physics-secondary-ks4-higher-aqa/units/measuring-waves/lessons/using-the-wave-speed-equations) | 1、3、4、5 | — | 4 | 优先比较同波速时频率和波长的关系。 |
| [压强变化](https://www.thenational.academy/teachers/programmes/physics-secondary-ks4-higher-aqa/units/particle-explanations-of-density-and-pressure/lessons/explaining-changes-of-pressure) | 4 | — | 1 | 标答只讲粒子互撞，未讲粒子撞壁传递动量，暂缓。 |
| [水的加热曲线](https://www.thenational.academy/teachers/programmes/physics-secondary-ks4-higher-aqa/units/energy-of-moving-particles/lessons/a-heating-curve-for-water) | 3 | — | 1 | 命中题是量具选择，暂不计入分子动理论。 |
| 总计 | | | 13 | 其中 11 道来自波动相关课程。 |

[API 条款](https://www.thenational.academy/legal/terms-and-conditions-api-version)明确包含 quizzes，允许按 [OGL v3](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) 改编及商业使用。接入时依条款用指定格式署名、链接许可、逐项核对第三方素材。上述公开网页用于选题定位，批量使用优先从授权接口核实内容及版本。

## 3. 南非 Siyavula

[开放教材目录](https://www.siyavula.com/read)的 Physical Sciences 同时提供不同许可的版本。拟翻译、改题优先取英语教材明确标注 CC BY 的 ePUB。带 ND 的 PDF、另一版 ePUB 和教师指南不纳入改编池。逐本保留版权页并复核插图。目录章节包含例题和练习，题型混合，需要另行筛选。

| 年级 | 优先章节 | 拟补内容 |
|---|---|---|
| [10 年级](https://www.siyavula.com/read/za/physical-sciences/grade-10) | 3、8、9、17 | 分子动理论、横波与纵波、直流电路 |
| [11 年级](https://www.siyavula.com/read/za/physical-sciences/grade-11) | 5、6、7 | 几何光学、衍射、理想气体 |
| [12 年级](https://www.siyavula.com/read/za/physical-sciences/grade-12) | 2、5、12 | 动量与冲量、功与能、光电效应和光谱 |

## 4. BCcampus 固定版教材的专项补充

[BCcampus 收录的 College Physics 2016 版](https://pressbooks.bccampus.ca/collegephysics/)页脚标明 CC BY 4.0 并保留例外。[OpenStax 当前说明](https://help.openstax.org/s/article/Commercial-use-under-the-Creative-Commons-License)另列非商业限制。单独记录版本、来源和许可，使用前核对具体内容、第三方图和拟采用的处理方式。下表只作为备选章节索引，不混用官网新版材料。

| 章节 | 补充方向 | 概念题 | 习题 |
|---|---|---:|---:|
| [13.4](https://pressbooks.bccampus.ca/collegephysics/chapter/kinetic-theory-atomic-and-molecular-explanation-of-pressure-and-temperature/) | 分子动理论 | 1 | 10 |
| [16.3](https://pressbooks.bccampus.ca/collegephysics/chapter/simple-harmonic-motion-a-special-periodic-motion/) | 简谐运动 | 6 | 9 |
| [16.9](https://pressbooks.bccampus.ca/collegephysics/chapter/waves/) | 机械波 | 2 | 10 |
| [27.3](https://pressbooks.bccampus.ca/collegephysics/chapter/youngs-double-slit-experiment/) | 双缝干涉 | 4 | 15 |
| [27.8](https://pressbooks.bccampus.ca/collegephysics/chapter/polarization/) | 偏振 | 7 | 17 |
| [29.2](https://pressbooks.bccampus.ca/collegephysics/chapter/the-photoelectric-effect/) | 光电效应 | 5 | 16 |
| [30.3](https://pressbooks.bccampus.ca/collegephysics/chapter/bohrs-theory-of-the-hydrogen-atom/) | 原子结构 | 3 | 18 |
| 合计 | 5 个中等题缺口 | 28 | 95 |

123 个编号按每节概念题和习题栏目统计，解答栏没有重复计数。仅部分习题列有解答，多为开放题或计算题。先剔除大学层次推导和超纲公式，再评估能否合理改为单项选择。

## 5. 中文题库备选

- [二一教育接口](https://dev.21cnjy.com/docs/api/questions.html)可按高中、知识点、单选和难度查询并取答案解析。单选还要检查选项数。其[接口说明](https://dev.21cnjy.com/docs/api/)提示部分详情、下载和组卷接口收费。
- [菁优网题库接口](https://www.jyeoo.com/open/quesapi)支持按知识点、题型等检索，提供解析。尚无本项目的授权范围、报价或实测可用题量。

采购前要求供应方书面明确本地持久化、翻译改编、插图、AI 辅助审核、海外学生访问、收费产品内展示，以及合同终止后存量题的处置。建议先拿覆盖上述 5 个缺口的样题，核算每道最终合格题的成本。

## 下一批建议

1. 先核 QCAA 2022 Q6、Q11，2024 Q13，2025 Q5、Q7、Q8、Q12、Q15，兼顾干涉、光电效应、原子模型、计算和读图。优先检查 Q7 原子轨道术语和 Q15 共享图。
2. 并行从 Siyavula 10 年级第 3、8、9 章和 Oak 波动课补缺。初期目标为五个中等题空缺知识点各 2 道通过复核的中等练习。不要为完成数量把概念记忆题上调难度。
3. 沿用原题源记录和审核流程。核授权及版本，做同题、同图、同解法去重，独立解题并核唯一正确项，完成中英文题干、单位、解析及三个干扰项说明。先限普通练习，沿用现有诊断与复盘后的独立验证准入标准。
4. 进入本地候选包后，用两种语言复跑 20 题诊断、报告、Agent 针对练习和下一批，检查同一学生连续批次的题目与共用材料。此次只做题源研究，尚未导入、发布或执行新题验收。

仅在申请 Oak 机构密钥或向中文供应商索样、询价与付费时需要另行决定。本次未注册账号，未联系供应商，未触发费用，未修改应用代码、数据库、正式站或 test。
