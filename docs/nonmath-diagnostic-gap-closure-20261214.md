# 物理、化学诊断候选包补齐与准入边界

题稿形成于 2026-12-12，当前工作树复核于 2026-12-14。本轮完成的是可重放的完整候选包和草稿导入准备，没有完成正式内容批准、数据库导入或学生诊断发布。没有连接线上或 test，没有修改数学 1.43、运行中服务、数据库、诊断蓝图或复盘后的独立验证规则。

## 候选包结果

| 项目 | 物理 | 化学 |
| --- | --- | --- |
| 主候选 / 备用题 | 20 / 6 | 20 / 6 |
| 主候选的大纲主题数 | 18 | 17 |
| 基础 / 中等 / 较难（建议设计难度） | 4 / 8 / 8 | 4 / 8 / 8 |
| 原包严格题位匹配 | 14 / 20 | 15 / 20 |
| 本轮按建议难度匹配 | 20 / 20 | 20 / 20 |

沿用现有 `AdaptivePlannerService.planDiagnosticRound` 和不同内容的全局匹配，没有降低配比或改变大纲排除范围。当前预览仍以规范大纲主题顺序为输入，不能代替目标库的已发布主题、旧编码和排序核验。

**20/20 是候选设计覆盖，不是正式准入、真实难度校准或运行中题库可用率。** 尤其多步骤概念题的较难标签须由正式学科审核确认；若被调低，严格匹配数应随之下降，不能保留标签来凑数。

## 十一份来源绑定的改编稿

现有题源有可追溯基础，但未找到足够符合这些题位的现成中高难题。使用明确标记的 `source_based_editorial_rewrite_not_translation` 新稿补充，保留原题来源、原候选完整内容、两个原指纹、新稿和变更理由。41 道未替换内容保持原样；来源原记录和答案没有被改写。新题可以有新的选项及答案，不能称作忠实译文或原卷原题。

| 稿件 | 原题位 | 新任务与复核结果 | 建议难度 |
| --- | --- | --- | --- |
| p09 | 磁场 | 从磁场边界弦长反推半径，按速度与磁力方向选取 60° 轨迹；B=0.50 T，飞行时间约 0.105 s，答案 A | 较难 |
| p10 | 电磁感应 | 带符号磁场反向变化，求感应电流、通过电荷及热量；Q=0.80 C，H=16.0 J，答案 B | 较难 |
| p14 | 几何光学 | 同一薄透镜两次放大率反推焦距与初始像距；f=10 cm，v₁=30 cm，答案 D | 较难 |
| p15 | 物理光学 | 区分干涉、衍射、偏振及亮度/条纹间距，正确组合 I、II、III，答案 A；不引入复杂双缝定量推导 | 较难 |
| p17 | 原子结构 | 氢原子两条跃迁的能量与波长比较；4→2 光子为 2.55 eV，波长短于 3→2，答案 C | 中等 |
| p18 | 核物理 | 从背景已扣除的活度比推半衰期，再计算追加时间后的剩余份额 1/32，答案 D | 中等 |
| c05 | 理想气体 | 先算初始物质的量、扣除明确取出的量，再算末态；约 1.97 L，答案 B | 较难 |
| c14 | 仪器使用 | 同时辨认移液管润洗、容量瓶、标定温度、弯月面及最终体积操作，答案 A | 较难，待重点复核难度 |
| c15 | 气体制备与收集 | 新的氨气制备、干燥和收集组合题，直接描述倒置干燥集气瓶与空气排出方向，答案 C | 较难，待重点复核难度 |
| c17 | 工业流程 | 无图依赖的新氯碱流程题，辨认电极产品和分隔物流目的，答案 A | 中等 |
| c18 | 物质分类 | 联合判断均一溶液、物理状态变化和化合物，答案 D；不把计量题冒充物质分类 | 中等 |

科学参考及逐题来源见新稿文件的 `references`：磁场采用 [OpenStax 磁场中带电粒子运动](https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field)，薄透镜采用 [OpenStax 透镜成像](https://openstax.org/books/college-physics-2e/pages/25-6-image-formation-by-lenses)，光学现象采用 [衍射](https://openstax.org/books/college-physics-2e/pages/27-5-single-slit-diffraction) 和 [偏振](https://openstax.org/books/college-physics-2e/pages/27-8-polarization)，原子能级采用 [氢原子玻尔模型](https://openstax.org/books/college-physics-2e/pages/30-3-bohrs-theory-of-the-hydrogen-atom)。化学操作参考 [York 容量器具与稀释](https://chemtl.york.ac.uk/techniques/quantification/volumetrics/preparing-solutions-via-dilution)、[RSC 氨气制备教学材料](https://edu.rsc.org/experiments/making-and-testing-ammonia/433.article) 和 [Chemguide 氯碱隔膜/膜法流程](https://www.chemguide.co.uk/inorganic/group7/diaphragmcell.html)。这些参考支持技术核对，不是对本题或难度的独立审批。

## 原来两道化学问题题的处理

- 原 c15 仍为待核材料：原选项组合中氮气接近空气密度，且位移法的英文描述不足以单独证明唯一答案。本轮不改原答案、不把它强行放行，改用新的自足氨气任务。
- 原 c17 仍缺可信原图。本轮没有找到或伪造原图，没有删掉原题的图依赖标记。新稿是独立描述进料、膜和产品物流的工业流程任务，保留 `originalFigureRequired=true` 与原题待核记录，不能当作原图已修复。

## 复用的实际接入路径

新稿使用既有来源指纹、英文检查、`QuestionValidatorService`、来源修订结构校验、蓝图规划、全局选题匹配和实际 `MathContent` 渲染组件；六个有限数值模型只用于离线复算，不是新建物理/化学出题插件。

特别核实了 `RetiredGenerationRoutesGuard`：旧 `/admin/ai-questioning/questions/:id/approve` 路由仍被停用，不能借补题重新启用。现有专项题库管理提供 `special-practice/import/validate`、`special-practice/import` 和草稿维护功能，因此输出采用该格式的**待审草稿材料**，不写第二套导入器。

草稿材料按 35 个规范主题分组，包含 52 道 draft 题；题干、选项、答案和专属解析有明确英文版本。绑定清单另行记录原始来源、内容指纹和规范主题 code。使用审阅区 slug，未覆盖既有学生题目。它们不是目标库中的 35 个新 topic，也没有自动创建映射。

已用实际 `CscaSpecialPracticeService.validateAdminImport` 和只读接口替身验证请求格式，缺选项、把 draft 题提前当成已发布专题、覆盖已有学生记录的专题均被拒绝。**这是服务格式和规则测试，不是目标数据库的同名碰撞检查、导入或映射验收。** 正式处理时必须复核既有主题和版本，再采用已有草稿维护/导入能力；不能盲目运行导入材料。

另外只读运行现有 AI 审核策略的 `deterministic_only` 模式，Provider 被禁止访问。11 稿均仍为 `needs_review / quality_attention`：英文单语材料不满足该旧 AI 策略的完整中英双语和干扰项元数据门槛，部分英文物理内容还触发中文大纲关键词弱匹配。这些结果原样记录，未伪装为正式通过，也未为过检查而修改大纲或审核器。正式内容审核、用途准入和译文审核不能由这些离线技术结果替代。

## 本地验收与产物

本轮专项验收通过：

- 两科 40 道主候选按建议难度恰好满足 4/8/8，另保留 12 道备用；52 个不同内容身份、20 个不同题位和来源绑定通过。
- 11 份新稿中，6 份有从实际题干提取参数的有限重算，5 份为绑定内容指纹的定性技术结论，未宣称通用自动科学核验。
- 对磁场轨迹额外检查边界交点及中间路径；改变题干数值后，答案按重新计算变化或因无匹配选项而拒绝。
- 来源、原稿、新稿指纹、错误答案和伪批准的 5 类变异被拒绝；同题重复正确选项、未知模型和不可能气体余量被拒绝。
- 原题待核状态保留；新结构修订不能越过原有独立审核/翻译材料化门槛；旧批准入口仍拒绝。
- 实际前端组件对当前 52 题渲染 312 个题干/选项/解析字段通过，未出现 KaTeX 错误。这不是手机/宽屏视觉或学生流程验收。
- 原包 14/20、15/20 的历史结果仍可重放；英文盘点及前轮 15 份技术复核回归通过。本轮没有修改后端运行代码，未再次运行已知在旧生成入口退出的整套出题测试。

最终产物目录：`E:/CodexData/build/moodlelike/nonmath-diagnostic-gap-closure-20261214/verified/`，包含完整 `review-pack.md/json`、现有格式的 `draft-import-payload.json` 和 `draft-import-bindings.json`；专项证据为同任务目录 `revision-tests.json`。

重放命令（输出选新的隔离目录）：

```powershell
node scripts/build-nonmath-diagnostic-review-pack.cjs --source-bank=E:/CodexData/build/moodlelike/nonmath-source-resolution-20261211/existing-four-choice-content.json --revisions=docs/nonmath-diagnostic-gap-revisions-20261212.json --out-dir=E:/CodexData/build/moodlelike/nonmath-diagnostic-gap-closure-20261214/replay
node scripts/nonmath-diagnostic-gap-revisions-test.cjs --source-bank=E:/CodexData/build/moodlelike/nonmath-source-resolution-20261211/existing-four-choice-content.json
node scripts/nonmath-diagnostic-review-pack-test.cjs --source-bank=E:/CodexData/build/moodlelike/nonmath-source-resolution-20261211/existing-four-choice-content.json
node scripts/cscapilot-english-content-inventory-test.cjs
node scripts/nonmath-content-technical-review-test.cjs
```

后续仍需完成：正式学科/双语审核（含难度和用途）、目标库规范主题与版本映射、通过后在隔离库的真实二十题→报告→Agent 验收。没有用开发测试签名、旧题状态或本次材料中的字段补作批准。
