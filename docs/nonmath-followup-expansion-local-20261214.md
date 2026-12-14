# 物理、化学针对练习库存扩充与逐知识点验收

2026-12-14。本轮仅改本地代码、待审材料和专用隔离验收库，未操作线上或 test。数学 1.43 冻结引擎与三科原有共享题库未改。

## 内容与难度

新增 [340 道逐题双语练习稿](nonmath-followup-expansion-20261214.json)：原来缺口较大的 33 个知识点各 10 道；运动学与物质分类两个已有库存的知识点各补 5 道。与上轮 52 道诊断候选、9 道普通练习候选合计 401 道。按现有诊断蓝图扣除当轮诊断题后，35 个知识点各至少剩 10 道可用于两批练习的不同题。

复用原候选的来源指纹、当前内容指纹及正式大纲主题，逐题保留父候选与技能。新增稿明确标为 `editorial_followup_extension`：在现有题源主题上扩写的练习稿，不标成原真题或原文翻译。未按旧目录的“每主题20题”直接计库存，未导入旧通用英文解析，也未恢复旧物化出题插件。

新题包括概念辨析、条件解释、图表文字描述和定量问题，不以换序选项或只换数值充数。检查题干及选项文本指纹时忽略选项顺序；同知识点的新稿有各自技能标记。父题来源相同不代表这些稿件具有独立测量题源资格。

建议设计难度为基础 290 道、中等 50 道，新增稿没有标较难。基础主要为单点识别和直接关系，中等主要为组合条件或多步计算；这些是待审设计分级，尚未用真实学生作答校准。原诊断候选的题位与 4/8/8 配比保持不变。

此数量保证针对本轮默认自适应练习的首批 5 题与下一批 5 题；不能据此宣称每个知识点的每个难度都各有 10 道新题，也不等于能无限续批。后续较难题或更多批次需另按库存缺口补齐，不能抬高简单题标签。

内容预检复用现有 `QuestionValidatorService`、双语符号保护、草稿载荷与 `MathContent` 组件。401 道双语题共 4812 个字段渲染通过，98 处显式算式做了内容指纹绑定的重算。算式重算是针对已写出的解法，并非通用题干求解器；其余定性内容为技术预审，不能冒充正式独立学科审核。

具体修订包括：排除电磁感应大纲中明确不要求的变压器题；化学配平题清楚列出反应物、产物及所求系数；补齐译文中的化学式；补出解析的最终速率和氧化数；将单点识记题保守分为基础。

最后将给定 -9 eV 基态的电离能题明确写为“假想原子能级模型”，去掉不恰当的“类氢”限定。通常氢原子基态约为 -13.6 eV，参见 [OpenStax 氢原子玻尔模型](https://openstax.org/books/college-physics-2e/pages/30-3-bohrs-theory-of-the-hydrogen-atom)。本题的给定能量、计算、答案与难度不变；修订的是中英文模型表述及内容指纹。

分离题按“富集”表述分馏结果，保留共沸等情况下的纯度边界，参考 [Chemguide 非理想混合物](https://www.chemguide.co.uk/physical/phaseeqia/nonideal.html)。接触法题的酸雾与吸收说明参考 [Chemguide 接触法制硫酸](https://www.chemguide.co.uk/physical/equilibria/contact.html)。参考资料不能替代题目签审。

## 逐知识点库存

下表题数均指专用隔离验收库；正式发布资格仍为 false。基础/中等列只统计本轮新编稿。

| 知识点 | 名称 | 新增基础 | 新增中等 | 隔离库题数 | 诊断后新题 | 中英文接口 |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| P-MECH-001 | 运动学 | 5 | 0 | 12 | 10 | 2/2 |
| P-MECH-002 | 牛顿运动定律及其应用 | 8 | 2 | 12 | 10 | 2/2 |
| P-MECH-003 | 动量与冲量 | 5 | 5 | 11 | 10 | 2/2 |
| P-MECH-004 | 功与能 | 8 | 2 | 11 | 10 | 2/2 |
| P-MECH-005 | 圆周运动与万有引力 | 9 | 1 | 11 | 10 | 2/2 |
| P-MECH-006 | 简谐振动与机械波 | 10 | 0 | 12 | 11 | 2/2 |
| P-EM-001 | 静电场 | 8 | 2 | 11 | 10 | 2/2 |
| P-EM-002 | 直流电路 | 6 | 4 | 11 | 10 | 2/2 |
| P-EM-003 | 磁场 | 8 | 2 | 12 | 11 | 2/2 |
| P-EM-004 | 电磁感应 | 7 | 3 | 11 | 10 | 2/2 |
| P-THERM-001 | 分子动理论 | 10 | 0 | 11 | 10 | 2/2 |
| P-THERM-002 | 理想气体状态方程 | 5 | 5 | 12 | 11 | 2/2 |
| P-THERM-003 | 热力学第一定律 | 8 | 2 | 12 | 11 | 2/2 |
| P-OPT-001 | 几何光学 | 7 | 3 | 12 | 11 | 2/2 |
| P-OPT-002 | 物理光学 | 10 | 0 | 11 | 10 | 2/2 |
| P-MODERN-001 | 光电效应 | 10 | 0 | 11 | 10 | 2/2 |
| P-MODERN-002 | 原子结构 | 8 | 2 | 11 | 10 | 2/2 |
| P-MODERN-003 | 核物理基础 | 7 | 3 | 11 | 10 | 2/2 |
| C-BASIC-001 | 物质分类与状态变化 | 5 | 0 | 12 | 10 | 2/2 |
| C-BASIC-002 | 化学用语与方程式书写 | 10 | 0 | 12 | 10 | 2/2 |
| C-BASIC-003 | 溶液浓度与 pH 计算 | 6 | 4 | 13 | 11 | 2/2 |
| C-BASIC-004 | 物质的量相关计算 | 6 | 4 | 14 | 13 | 2/2 |
| C-BASIC-005 | 理想气体状态方程应用 | 5 | 5 | 11 | 10 | 2/2 |
| C-MATTER-001 | 常见无机物性质 | 10 | 0 | 11 | 10 | 2/2 |
| C-MATTER-002 | 基础有机化合物 | 10 | 0 | 11 | 10 | 2/2 |
| C-MATTER-003 | 氧化还原反应判断 | 10 | 0 | 11 | 10 | 2/2 |
| C-MATTER-004 | 离子反应与检验方法 | 10 | 0 | 12 | 11 | 2/2 |
| C-THEORY-001 | 原子结构与元素周期律 | 10 | 0 | 11 | 10 | 2/2 |
| C-THEORY-002 | 化学键与分子间作用力 | 10 | 0 | 11 | 10 | 2/2 |
| C-THEORY-003 | 化学反应速率与平衡 | 10 | 0 | 11 | 10 | 2/2 |
| C-THEORY-004 | 电解质溶液理论 | 10 | 0 | 11 | 10 | 2/2 |
| C-EXP-001 | 实验室安全与仪器使用 | 10 | 0 | 11 | 10 | 2/2 |
| C-EXP-002 | 常见气体制备与检验 | 10 | 0 | 11 | 10 | 2/2 |
| C-EXP-003 | 物质分离提纯方法 | 10 | 0 | 12 | 11 | 2/2 |
| C-EXP-004 | 工业化工流程分析 | 9 | 1 | 11 | 10 | 2/2 |

## 准入与闭环

沿用现有草稿校验、导入、题目更新及主题发布服务。交付载荷均为 draft；所有候选仍保留 `studentPublicationAllowed: false`、`humanReviewCompleted: false`。新增 JSON 没有建立第二套题库或审核后台。

既有 source-corpus 工作包明确要求 `generatedCandidatesMayFillSourceCapacity: false`。本轮扩写按普通练习草稿审阅，不将其伪装成 340 份新独立原始来源，也不虚构 capacity/work-pack 或独立签审记录来填测量题源缺口。需按该源语料流程入库的正式原题/译文，仍须满足它本身的来源与审核要求。

普通练习的用途限制复用已有 `externalImport.publicationScope`。直接题目继续从 `reviewMetadata` 读取；`SpecialPractice` 通过 `localizations._reviewMetadata` 保留同一评审信封。公共 eligibility 函数仅识别 `ordinary_practice_only` 的禁止用途，不因此授予任何正式发布或独立验证资格。

349 道普通练习稿（原 9 道加新增 340 道）被排除在非数学初始诊断之外；独立验证也不会接收这批普通练习。正式复盘、间隔验证、连续通过及数学 1.43 的既有规则保留。

## 本地真实接口验证

使用新建的 Compose 项目 `moodlelike-nonmath-expansion-20261214`，数据库 `moodlelike_nonmath_followup_acceptance`。沿用现有 104 个迁移，没有新增 schema 迁移。后端仅绑定 `127.0.0.1:3105`，前端预览为 <http://127.0.0.1:5196/diagnostic>。没有更改其他项目的服务、卷、网络或配置。

在专用库中先导入 401 道草稿并验证学生不能取用，再通过原管理接口将工程 fixture 激活。题目带 `engineeringOnly: true`、`formalContentApproved: false` 与验收 runId；该库里的 published 状态只用于观察工程行为，不能作为正式审核凭据。验收账号的邮箱标记只在此测试库设置，不证明真实邮件送达。

基线 `content-v2` 的 70 组接口用例已通过：35 个知识点 × 中英文。每组独立账号完成 20 题诊断、保存恢复、知识点覆盖、报告、目标薄弱点选择、结算、5 题普通针对练习、续批及第二批 5 题提交。检查诊断题、首批题与下一批题不重叠，首两批均为同一知识点；普通练习合计计量 10 题，诊断免额。另测未结算不可续批、重复点击只建一个后继批次、跨账号不能读取报告。

当前交付为 `content-v3`：原子模型措辞仅改 1 题。定点脚本先核对隔离库 401 题与已验基线一致，再校验 400 题载荷完全相同，通过原管理 PATCH 仅更新目标 1 题，并确认实际语义变更的 ID 也只有该题。该知识点的中英文 2 组接口与宽窄屏 4 组浏览器重新通过，且都实际做到了修订题。没有把旧版本的该题结果直接算成新版本通过。

初始诊断仍只取原 52 道候选，物理覆盖 18 个、化学覆盖 17 个知识点，每次基础/中等/较难为 4/8/8；新增普通练习没有混入。验收库数学生成任务和数学引擎题均为 0，没有配置新的物化生成或翻译 provider。

## 浏览器发现并修复的结算竞争

首轮浏览器在圆周运动复现：报告自动结算与“继续下一批”各发一次结算请求，后一个返回 `AGENT_TASK_SETTLEMENT_IN_PROGRESS`。后台最终完成结算，前端却先退出，未发续批请求。对应失败记录已归档，不能混入最终通过结果。

修复复用 `request.ts` 已有的进行中请求表。只有显式选择的无请求体幂等 POST 才可合并，`settleAgentPractice` 开启该选项。同账号、同轮次的自动和手动结算共用进行中的请求，完成或失败后清除；不同账号、不同轮次及普通写入仍独立。不会缓存已完成的结算结果，也不对所有409盲目重试。

回归测试覆盖并发共享、账号隔离、成功/失败后清理、可重试和普通 POST 行为，前端 TypeScript 与生产构建通过。

修复后的完整浏览器矩阵 140/140 通过：35 知识点 × 中英文 × 1440/393 像素。使用真实本地接口、独立新账号和安装的无头 Edge；阻断页面的非本机网络请求。每组通过 UI 回答 20 题诊断、打开报告，点击真实针对练习入口，答完首批 5 题，再点续批并答完下一批 5 题。随后对 content-v3 修订的知识点另完成 4 组定点浏览器复测。

完整矩阵期间一次测试辅助 GET 遇到本机连接重置，后端没有重启或 OOM。失败记录已归档，只对读取的连接错误允许最多 2 次传输重试，不重试业务状态码或普通写入；已完成用例保留，未完成用例重新准备无作答历史的账号。最终结果未沿用失败用例的部分进度。

`followup-final-coverage.json` 为当前版本的合成验收：核对前后端构建一致、400 题不变、其他知识点用例不引用被修订题，再由基线的未受影响用例与定点复测组成当前 70 组接口、140 组浏览器覆盖。该校验器已通过，状态为 `pass_full_matrix_with_targeted_content_regression`。这也明确区分了完整矩阵与单题修订后定点复测的来源。

## 证据与复跑

根目录：`E:/CodexData/build/moodlelike/nonmath-followup-expansion-20261214/`。

- `content-v3/reviewed-bilingual.md`：401 道当前中英文题干、选项、答案、解析及来源说明。
- `content-v3/`：当前题目、草稿载荷、绑定清单；`content-v1`、`content-v2` 保留为历史及完整矩阵基线。
- `followup-matrix-http.json`、`followup-http-runs/`：完整真实接口矩阵及历史。
- `followup-matrix-browser.json`、`browser-runs/`：完整浏览器矩阵及结算竞争、连接中断的历史记录。结果绑定内容、前端入口、后端镜像和账号批次。
- `followup-topic-retest-http.json`、`followup-topic-retest-browser.json`：content-v3 单题修订的定点复测。
- `followup-final-coverage.json`、`final-coverage-runs/`：当前版本逐知识点覆盖与继承证据的严格校验；`followup-capacity-actual.json` 保留完整矩阵时的实际库存计数，v3 题数没有变化。
- `settlement-race-observed.log`：原失败分支的 2 次结算竞争与修复后 4 组中英文/宽窄屏分支的无冲突日志。
- `*-diagnostic-question.png`、`*-diagnostic-report.png`、`*-first-agent.png`、`*-first-report.png`、`*-second-agent.png`、`*-second-report.png`：页面截图。
- 私有账号与答案 oracle 只留此隔离证据目录，不入 Git。

```powershell
node scripts/nonmath-followup-expansion-test.cjs --base-pack=E:/CodexData/build/moodlelike/nonmath-diagnostic-gap-closure-20261214/verified/review-pack.json --source-bank=E:/CodexData/build/moodlelike/nonmath-source-resolution-20261211/existing-four-choice-content.json
node scripts/agent-practice-settlement-race-test.cjs
node scripts/nonmath-initial-diagnostic-selection-test.cjs
node scripts/math143-initial-diagnostic-rules-test.cjs
docker compose -f E:/CodexData/build/moodlelike/nonmath-followup-expansion-20261214/compose.yaml exec -T backend node /app/acceptance-scripts/nonmath-followup-matrix-http.cjs
docker compose -f E:/CodexData/build/moodlelike/nonmath-followup-expansion-20261214/compose.yaml exec -T backend node /app/acceptance-scripts/nonmath-followup-browser-fixtures.cjs
$env:PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
$env:NONMATH_BROWSER_BASE_URL='http://127.0.0.1:5196'
$env:TEMP='E:/CodexData/temp'
$env:TMP='E:/CodexData/temp'
node scripts/nonmath-followup-matrix-browser.cjs --evidence-root=E:/CodexData/build/moodlelike/nonmath-followup-expansion-20261214 --new-run=true
node scripts/nonmath-followup-final-coverage.cjs --evidence-root=E:/CodexData/build/moodlelike/nonmath-followup-expansion-20261214
```

接口脚本固定专用库名、容器数据库主机和验收开关；不能指向共享本地库、线上或 test。重跑浏览器前先准备新账号；`--new-run=true` 会归档旧结果。不要用旧账号的已消耗库存充当全新学生的去重验证。

默认重跑读取当前 content-v3 并执行全部 70/140 组。历史定点选项仅用于仍处在已验 content-v2 状态的隔离库：接口脚本使用 `--retest-topic=P-MODERN-002`，账号与浏览器脚本使用 `--retest=true`。已经更新至 v3 的库应使用默认全量重跑，不能再次冒充旧基线。校验器核对恰好 1 题修改及其余 400 题一致后才允许合成覆盖；运行环境或其他题目变化时不继承旧覆盖。

## 需要用户确认的事项

1. **正式学科和双语审核责任人**：建议沿用现有独立审核角色、白名单和内容签名机制。这里已准备完整审稿材料；未签审前只保留为草稿与工程 fixture，不正式放行。
2. **设计难度与教学适配的最终审定**：建议采纳保守的基础/中等分级，再结合真实作答校准。若要求各知识点的各个指定难度也都连续两批不重题，需另按难度补足库存；本次默认自适应矩阵不代替这一验收。

本轮本地验证不需要新增外部服务账号或付费 API。线上发布、test 更新、支付和完整模考均未执行。
