# 物理、化学双语内容复核与本地诊断验收

日期：2026-12-14。仅限本地代码和专用隔离验收库；未操作线上、test 或共享本地题库。数学 1.43 冻结引擎未改。

## 本轮内容成果

复核两科共 52 道诊断候选，每科 20 主候选和 6 备用；另整理 9 道来源绑定的普通针对练习题。61 道均有中英文题干、四个选项、答案与解析。正式材料是以下三个文件：

- [双语内容与技术复核](nonmath-bilingual-content-review-20261214.json)：52 道的原稿哈希、逐题中英文、科学表述修订和难度建议。
- [六道较难题位的新改编稿](nonmath-reviewed-hard-slot-replacements-20261214.json)：原题降级记录、父版本哈希、新题题意、推理与答案。
- [九道普通针对练习候选](nonmath-agent-followup-review-20261214.json)：原始题源、原答案、双语稿及改写边界。

这次是技术与内容预审，未冒充独立学科/双语审核人。所有交付候选的 `studentPublicationAllowed`、`humanReviewCompleted` 均为 false；学生实测难度也未校准。题源来自既有本地只读题库快照，不是物理/化学生成插件，不扩展数学引擎的职责。

实质修订包括：光电效应选项明确无光电子发射、抛体同高度落地的前提、密闭定量理想气体、容器热容忽略、无水晶体、纯 AgCl 与完全沉淀、氢气全部逸出且无溅失、碳氧反应只生成 CO/CO2 等条件。硅题去掉“硅属于非金属”的分类歧义，保留同周期原子半径判断。双语保护核对复用原有符号检查，并补充带符号数值与不等号方向检查。

原 p05、p15、p20、c09、c14、c15 的难度建议降为中等，未直接贴回较难标签。另写六道多步推理新题补相应较难题位：卫星周期与会合、三偏振片、粗糙斜面、离子检验的试剂干扰、滴定管尖嘴容积、气体检验的假阳性。四个数值题有绑定当前题干的计算模型，两个定性题有逐步推理核对；这些不是通用形式化证明。

每科主候选按设计难度匹配基础/中等/较难 4/8/8，物理覆盖 18 个、化学覆盖 17 个正式知识点。较难设计题仍须学科审定，尤其偏振题虽提供马吕斯定律，仍应确认是否符合预期考核深度。

科学复核参考：[偏振与马吕斯定律](https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization)、[阴离子检验的试剂与顺序](https://www.chemguide.co.uk/14to16/analysis/anions.html)、[滴定管的正确使用](https://www.chem.fsu.edu/chemlab/chm1lab/glassware.html)。参考资料不能代替题目的独立学科审核。

## 复用机制及修复

- 沿用 `SpecialPractice` 草稿校验、导入、题目修改和主题发布服务，不新建出题/翻译后台，不恢复已停用的旧 AI 出题路由。
- 非数学初始诊断按设计难度精确取题，缺某难度题位就明确失败，不用其他难度补位。普通练习的既有选择策略保留；数学初始诊断、复盘与独立验证的规则未放宽。
- 修复管理员仅改状态时清空既有译文的问题；局部 PATCH 现在保留原译文。
- 草稿适配器遵循现有“默认正文为中文、英文放本地化字段”的运行约定，保留中英文双份及正文哈希，避免中文诊断实际取到英文默认正文。
- 35 个物理/化学正式知识点复用已有英文/越南文名称，仅补三个缺失名称；修复 Agent 原始难度码显示，并修复接口将英文 medium/hard 错显示为 Core 的问题。难度设计、评分与语言展示分别核验。

## 本地完整链路与证据

隔离工程库为 `moodlelike_nonmath_diagnostic_acceptance`，独立 Compose 项目为 `moodlelike-nonmath-review-20261214`，API 仅绑定 `127.0.0.1:3104`。没有新数据库迁移，沿用现有 104 个迁移。真实 AI/邮件服务未配置；数学生成关闭。

验收通过现有管理接口导入 61 道草稿，先验证草稿不能被学生取用，再在此专用库按工程 fixture 激活。激活记录带 `engineeringOnly: true` 和 `formalContentApproved: false`。这是为了测试发布后的技术行为，不能拿该库的 published 状态充当正式内容审核。验收脚本要求固定库名、容器数据库主机与显式验收环境开关；不得指向普通本地库、线上或 test。

真实 HTTP 用例覆盖物理/化学 × 中/英四组：登录与邮箱门槛、20 题、知识点覆盖、4/8/8 设计难度、提交前答案/解析隔离、保存恢复、18/20 报告与结算、进入单知识点 5 道新题的 Agent、提交 5/5、诊断免额与练习准确计量、其他账号不可读取。数学生成任务数为 0。

真实浏览器用例覆盖上述四组 × 1440/393 像素八组：逐题作答 20 题、报告 18/20、展开 20 道解析、点击实际“开始针对练习”按钮进入 Agent。无 API mock；阻断非本机网络请求。检查题目、报告和 Agent 的横向溢出、浏览器异常及公式错误，保存 24 张截图。另对 61 道 × 两语言 × 六字段进行 732 次实际 MathContent 渲染检查。

证据根目录：`E:/CodexData/build/moodlelike/nonmath-bilingual-flow-20261214/`。

- `acceptance-content-v3/reviewed-bilingual.md`：61 道完整双语人工可读审稿材料。
- `acceptance-content-v3/`：本次题目、草稿载荷及绑定哈希；v1/v2 保留为历史，不作为最终输入。
- `http-acceptance.json`、`http-runs/`：真实接口结果及历次记录。
- `browser-acceptance.json`、`*-question.png`、`*-report.png`、`*-agent.png`：浏览器结果和截图。
- `followup-capacity.json`：诊断后的各知识点新题库存，不把总题数误当作每个知识点可续练。

本地预览为 <http://127.0.0.1:5195/diagnostic>，使用工程验收环境，不能作为正式学生内容库。私有验收账号/token 文件仅留隔离证据目录，不入 Git。

## 未闭合的内容容量与正式准入

本轮 61 道覆盖了两科 20 题诊断，但只有运动学 `P-MECH-001` 和物质分类 `C-BASIC-001` 两个知识点，在诊断后各有至少 5 道未出现的新题；其余 33 个知识点只有 0–1 道。完整链路验收刻意让这两个知识点成为薄弱点，因此证明了这两条真实交接路径，**不证明其他知识点都有 5 题针对练习库存，也不证明可无限继续下一批**。

后续先沿用同一题源、双语与审核链路补齐其余知识点的新题库存，再按薄弱点矩阵验收。现有来源不足时明确列缺口，不从未审题自动填充，不调整题位或复用已答题来冒充新题。

正式放行仍沿用现有独立学科/双语审核角色、审核人白名单与签名机制。当前未配置真实审核身份或签名，不生成伪审核记录。工程验证通过不能替代这一环节。

## 需要用户确认的事项

1. **正式内容审核责任人**：建议指定能承担物理/化学及英文复核的独立审核人，沿用已有角色与签名流程；不另建平台。影响：未完成前候选只能留在草稿/隔离验收环境，不能正式供学生使用。账号与密钥走既有配置渠道，不在聊天中提交密钥。
2. **新增六道较难题的考核深度**：建议由上述审核人按现行大纲逐题确认，尤其确认提供公式后的三偏振片计算是否纳入。影响：若不接受，应替换为符合范围的新题；不能直接删题或降低题位标准而宣称 20 题覆盖通过。

不需新增付费翻译/AI 服务账号即可继续本地补题。正式支付、完整模考和线上发布不属于本轮。

## 复跑

内容预审、符号与变异测试：

```powershell
node scripts/nonmath-bilingual-review-test.cjs --base-pack=E:/CodexData/build/moodlelike/nonmath-diagnostic-gap-closure-20261214/verified/review-pack.json --source-bank=E:/CodexData/build/moodlelike/nonmath-source-resolution-20261211/existing-four-choice-content.json
node scripts/nonmath-initial-diagnostic-selection-test.cjs
node scripts/nonmath-topic-labels-test.cjs
node scripts/math143-initial-diagnostic-rules-test.cjs
node scripts/diagnostic-entry-rules-test.cjs
```

已有专用容器运行时，接口和浏览器验收：

```powershell
docker compose -f E:/CodexData/build/moodlelike/nonmath-bilingual-flow-20261214/compose.yaml exec -T backend node /app/acceptance-scripts/nonmath-diagnostic-http-acceptance.cjs
docker compose -f E:/CodexData/build/moodlelike/nonmath-bilingual-flow-20261214/compose.yaml exec -T backend node /app/acceptance-scripts/nonmath-followup-capacity-audit.cjs
$env:NONMATH_BROWSER_BASE_URL='http://127.0.0.1:5195'
$env:PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
$env:TEMP='E:/CodexData/temp'
$env:TMP='E:/CodexData/temp'
node scripts/nonmath-diagnostic-browser-acceptance.cjs --evidence-root=E:/CodexData/build/moodlelike/nonmath-bilingual-flow-20261214
```

脚本会在该专用库创建新的工程测试账号与作答，不应对其他数据库复跑。浏览器必须使用刚通过接口验收生成的四组私有 fixture；接口/浏览器结果只有 `state: pass` 才算通过。
