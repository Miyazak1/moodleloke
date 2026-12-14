# 物理、化学诊断候选题与备用题

后续更新（2026-12-14）：本记录保留原候选包的 14/20、15/20 结果；新的 11 份明确标记的待审改编稿将候选设计匹配补至两科各 20/20，不代表正式准入或运行中诊断可用。见 [补齐记录、原题处理与既有草稿路径](nonmath-diagnostic-gap-closure-20261214.md)。

2026-12-12，本地整理与技术检查完成。两科各准备 **20 道主候选和 6 道备用题，共 52 道**。原答案保留，新增英文题意、解析、映射和难度建议均属于待审材料，没有发布或写入数据库，没有调用付费模型，没有连接线上或 test。

完整逐题材料：[审阅包 Markdown](E:/CodexData/build/moodlelike/nonmath-diagnostic-candidate-sets-20261212/pack-verified/review-pack.md)、[机器可读材料与校验结果](E:/CodexData/build/moodlelike/nonmath-diagnostic-candidate-sets-20261212/pack-verified/review-pack.json)。仓库保留选题定义 `nonmath-diagnostic-selection-spec-20261212.json` 和可重放的构建、测试脚本。

## 实际完成范围

| 项目 | 物理 | 化学 |
| --- | --- | --- |
| 主候选 / 备用 | 20 / 6 | 20 / 6 |
| 主候选覆盖的大纲主题 | 18 | 17 |
| 主候选基础 / 中等 / 较难（建议） | 7 / 9 / 4 | 6 / 9 / 5 |
| 现有二十题蓝图要求 | 4 / 8 / 8 | 4 / 8 / 8 |
| 严格主题与难度匹配的题位 | 14 / 20 | 15 / 20 |

蓝图直接调用现有 `AdaptivePlannerService.planDiagnosticRound`，没有改变难度轮换、降低准入要求或用基础题冒充难题。这里输入的是规范大纲主题顺序；实际运行环境的已发布主题、旧编码及排序仍需单独核对，因此这些数字是离线选题预览，不是运行中诊断的覆盖率。

52 道材料来自 14 道外部导入旧题、17 道既有监督包题、12 道本地历次考试来源记录、7 道前轮来源绑定修订、2 道前轮译文。每项保留来源命名空间、原始答案、来源内容指纹和新稿指纹。历史普通练习批准、中文批准或归档状态均没有变成英文诊断批准。

所有材料检查四选项和答案绑定、结构性英文完整度及内容身份去重；同一来源没有重复占题位。38 道使用限定题型的计算、守恒或规则检查，14 道属于定性技术复核。限定计算并非通用科学求解器，输入、近似和模型假设均应随稿复核；难度也尚无学生实测校准。

## 仍需补齐的题位

- 物理：磁场、电磁感应、几何光学、物理光学的较难题；原子结构与能级、核物理的中等题。
- 化学：理想气体、常见仪器、气体制备与收集的较难题；工业化学的中等题；第二个物质分类题位的中等题。
- `c15`：空气排出法英文术语及选项唯一性需复核，暂不进入严格匹配池。
- `c17`：电解饱和食盐水题依赖原图，目前未找到可信原图，暂不进入严格匹配池。

没有为了凑数把缺图题改成“已可使用”，也没有擅自画图代替原图。明确增加模型边界的英文稿（如两块木板的等功假设、此前光电效应和辐射跃迁修订）属于待审新版本，不能当作原题的忠实翻译。

六类有问题的来源另列排除记录：选项被转成时间格式、运动发射模型答案冲突、引力/电力关系答案冲突、循环热功符号含糊、正负电子原子模型超出本轮范围且单位损坏，以及选项水印残留。没有修改这些原始来源答案来通过检查。

## 复用检查器与验证

复用现有英文盘点、来源绑定、全局不同题匹配、有限科学核验和 `QuestionValidatorService`。发现并修复三类检查器误报：小数点被选项去重抹掉；显式最终数值/百分比未被识别而误取中间量；气体定律分式被截成化学反应式。新增反例验证错误最终数值、实际重复选项、未配平反应式仍能被拦截；没有调整正式发布权限。

本地检查结果：

- 新候选包专项检查通过，52 道题的答案、来源指纹、去重、隔离待核题、严格难度匹配及不得自动批准规则通过。
- 使用实际前端 `MathContent` 服务端渲染 312 个题干、选项、解析字段，未出现 KaTeX 错误。这不是手机/宽屏视觉验收，也没有把待审材料插入学生页面。
- 原有 43 项校验器回归、英文盘点测试、前轮 15 份实质复核测试和后端 TypeScript 类型检查通过。
- 旧完整 `csca-ai-questioning-rules-test.cjs` 在 `legacy_question_engine_retired` 退出，未完整运行；该套件包含已停用的旧生成入口。本次未恢复旧引擎，单独执行了其中全部 `testValidator*` 回归函数。

重放命令（只读本地历史题源，输出应选择新的隔离目录）：

```powershell
node scripts/build-nonmath-diagnostic-review-pack.cjs --source-bank=E:/CodexData/build/moodlelike/nonmath-source-resolution-20261211/existing-four-choice-content.json --out-dir=E:/CodexData/build/moodlelike/nonmath-diagnostic-candidate-sets-20261212/replay
node scripts/nonmath-diagnostic-review-pack-test.cjs --source-bank=E:/CodexData/build/moodlelike/nonmath-source-resolution-20261211/existing-four-choice-content.json
node scripts/cscapilot-english-content-inventory-test.cjs
node scripts/nonmath-content-technical-review-test.cjs
node backend/node_modules/typescript/bin/tsc --project backend/tsconfig.json --noEmit --incremental false
```

下一步先补上列明的主题/难度题位，解决原图与术语问题，再走已有正式内容审核、准入和本地隔离诊断验收。本批没有声称物理/化学完整二十题诊断、报告与 Agent 流程已经可用；数学 1.43 和复盘后的独立验证保持原实现。
