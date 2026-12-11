# CSCAPilot P0 本地改造与验收

最新规则与本地实现：诊断免费，仅完整模考作为未来拟收费产品。日常刷题限额已设计为可配置开关，当前默认关闭、不限量但持续计量；开启后默认三科合计每账号每日 200 道新题。诊断、复盘和独立验证免额，失败不扣、同题/同批恢复不重复扣；开启需明确生效时间，不追算此前使用。详见 [额度设计与本地实现](cscapilot-practice-quota-design.md)。真实支付未实现，线上、test 及共享本地数据库未改。

更新：2026-12-11。范围为本地代码、隔离构建及验收；不含线上或 test 站点操作。

## 用户确认后的范围修订

原技术验收记录保留。最新业务规则见 [确认记录](cscapilot-p0-business-inputs.md)，新增工作见 [后续实施计划](cscapilot-p0-next-plan.md)：首页独立诊断入口/流程/报告优先；现阶段免费，普通刷题不设每日题量上限，取消此前 50–70 题及 60 题建议；AI 辅导上限另行核查，不作为刷题额度。收费接口预留，完整模考、申请客户赠送、真实支付、咨询账号和 UCAC CRM 延期。新增学生反馈，研究官方信息自动采集。内部联调由全栈开发承担。

以下表格是范围修订前的技术成果快照，收费价格、联系账号及 CRM 等旧待办不再作为本轮阻塞。首页导航、双入口、独立诊断及报告已完成本地实现和验证，见 [实现记录](homepage-diagnostic-local-implementation.md)。刷题限额开关已完成且默认关闭；文字反馈、本人查询与后台处理已完成本地验证，见 [学生反馈记录](student-feedback-local-implementation.md)。自动采集、批量翻译及外部账号相关事项仍待实施。

## 状态

数学初始诊断题源更新（2026-12-11）：数学 1.43 已接入本地初始诊断，20 题覆盖 12 个正式主题，基础/中等/较难为 6/10/4；真实生成、报告、Agent 后续练习和复测去重已验证，独立验证仍不接收 1.43。见 [实现与验收](math143-initial-diagnostic-local-implementation.md)。这不是正式考试预测分，也不表示已上线。

英文内容盘点进度（2026-12-11）：完成本地三科资料、演示库隔离、数学常用知识点/难度统计和数学 1.43 英文抽样；已生成 7 题规划元数据补齐草稿。化学 87 题英文、诊断真实供给、原图核验及内容审核未发布，见 [盘点记录](cscapilot-english-content-inventory-20261211.md)。以下旧表仍是较早成果快照。

| 优先项 | 本地成果 | 尚未闭合的部分 |
| --- | --- | --- |
| P0-01 学习闭环 | 普通针对练习与错题复盘/独立验证分开；保留间隔验证、连续通过、状态冲突与题源不足的明确处理 | 生产环境验收和发布另行执行 |
| P0-02 历史问题 | 修复过期考期推算、FAQ 的固定旧日期和默认费用、伪造核验日期；旧题缺译文时禁止替换题意；错题复盘保留实际译文 | 答案错误、化学坏数据、PDF 邮箱泄露缺少原样例；最新官方时间/费用需要人工核实 |
| P0-03 英文/移动端 | 修复备考页 CMS 中文回退、三科名称、报告及练习工作区英文标签；新增桌面/平板/手机路径验收 | 旧题译文覆盖、真实邮件送达、真实内容全量审校不能由界面测试代替 |
| P0-04 免费/付费边界 | 梳理 SKU、次数、有效期、AI 额度与申请客户权益的决策清单 | 待业务确认；未擅自改收费或现有题库权限 |
| P0-05 UCAC 承接 | 首页、关于页和报告加入 UCAC 入口；配置真实地址后才显示咨询入口；固定来源归因 | 真实联系人、接收人及 CRM/同意流程待提供；没有虚构“线索已收到” |

业务输入详见 [待确认清单](cscapilot-p0-business-inputs.md)。上述状态不表示全部 P0 已达到商业上线条件。

## 关键实现边界

- 不删除三科题库，不改变现有作答及评分规则。数学 1.43 仍为正式生成插件；冻结包和数据库 schema 未改动。
- 普通针对练习不携带复盘记录 ID；独立验证必须绑定当前复盘证据，不能静默降级为普通练习。
- 缺少英文题干或选项时返回 `QUESTION_TRANSLATION_UNAVAILABLE`，前端给出对应语言提示，不保留旧答案却换成通用题干。
- UI 报告本地化只改展示标题和说明，不改题干、答案、评分、状态、题目/复盘 ID。
- 考期按北京时间整天比较，过期、非法或缺失的日期显示待官方公布；不推算下一月份。公开 FAQ 同时去掉固定旧日期及未核验默认费用。
- `VITE_UCAC_URL` 默认 `https://ucac.cn/`，仅接受 UCAC 域名下的 HTTPS 地址。`VITE_PUBLIC_CONSULTATION_URL` 默认空，可配置公开 HTTPS 联系入口或单一 `mailto:` 地址；拒绝脚本协议、凭据和换行注入。
- 点击归因仅有固定页面来源；不把学生联系方式、作答或报告参数放进外链或埋点。咨询点击不是表单接收。

## 本地验证与证据

本次产物根目录：`E:/CodexData/build/moodlelike/cscapilot-p0-20261211/`。

- 前后端 TypeScript、语言键和图标检查。
- `node scripts/cscapilot-p0-contracts-test.cjs`：北京时间边界、日期校验、科目匹配、联系地址校验、报告内容完整性、缺译文拒绝、埋点字段约束。
- `node scripts/csca-learning-dashboard-rules-test.cjs`、`node scripts/csca-wrong-questions-rules-test.cjs`：既有学习闭环与数学 1.43 英文错题投影。
- Vite 生产构建在 `frontend-dist/`，日志 `frontend-build.log`；公共页面预渲染及 SEO 检查使用显式 `--dist-dir=`，不覆盖项目原 dist。
- 浏览器测试位于 `frontend/e2e/cscapilot-p0.spec.ts` 及 `agent-runtime.spec.ts` 的 P0 与复盘用例。请求被本地 fixture 接管；UI 测试不证明生产题库覆盖或真实邮件送达。
- 最终统一浏览器验收 `browser-final-pass/`：17 项通过，4 项因平板/手机没有桌面侧栏而跳过；覆盖英文公开入口、普通同知识点练习、英文错题复盘与独立验证，以及原中文闭环入口。已检查保存的页面截图，并补齐截图暴露的报告中文回退。
- 真实接口验证脚本为 `backend/scripts/practice-review-loop-live-test.cjs`，支持 `--question-language=en`；只允许专用回环验收库，不读取 `.env`，禁外部 fetch，并使用本次独立测试用户。
- 2026-12-10 中文真实接口五阶段通过证据保存在 `E:/CodexData/build/moodlelike/practice-review-loop-20261210/live-http-final.json`，详见 [闭环修复记录](targeted-practice-report-fix.md)。本次新增英文真实接口证据另存 `live-http-english.json`，只有 `state: pass` 才算通过。
- 本次英文真实接口五阶段全部通过，独立验收库用户 ID 1，外部 provider 调用为 0。手动控制的仅为该测试账号的复盘日期和题目 fixture，不改变全局时钟，不代表生产验证题库存充足。

## 版本与后续发布准备

基线：`a144ae0e7b8e9bb3e832819bfa546ec6e4bdbbe4`，分支 `codex/math143-student-release`。本地候选同时包含前后端修改，不能只替换前端。构建时确认 Agent 开关与两个公开承接配置；不含新的数据库迁移。

本次另行构建 `moodlelike-backend:cscapilot-p0-local-20261211` 和 `moodlelike-frontend:cscapilot-p0-local-20261211` 本地候选镜像，前端最终归档为 `frontend-final-image.tar`。Docker 前端导入曾遇到本机快照错误，改为导出 tar 后成功导入；未清理 Docker 缓存或重启其他服务。

本地镜像数据库连通、数学 1.43 引擎 `ready`、Redis 配置正常；整体 `/ops/ready` 为 `degraded`，因为本次不配置外部 AI 网关/模型凭据，不能据此声称 AI 功能或生产部署就绪。脱敏结果见 `container-readiness.json`。发布前还需确认宿主契约和真实 AI 配置，并补齐业务阻塞项。

镜像联通验收使用 `scripts/cscapilot-p0-container-smoke.cjs`，在本任务的 Docker 内网内执行，不依赖对外发布端口。自动审批拒绝了接入 Docker 默认桥接网络的尝试，实际未执行该连接；后续采用容器内部检查，不扩大网络边界。

最终 `container-smoke.json` 为 `pass`：生产 Nginx、真实英文数学 1.43 新题、提交结算与英文错题持久化、未见过的新题继续批次全部通过。候选镜像 ID 在 `candidate-images.txt`，没有推送镜像或 GitHub。验收后停止本次新建的前端、后端、Redis 和数据库容器，保留数据和镜像，不停止原有项目服务。

生产备份及回滚沿用现有 [部署说明](math143-github-deployment.md) 与 [回滚手册](math143-release-runbook.md)，但历史备份不能代替发布当天的新备份与恢复校验。本次不执行其线上命令。无 schema 变化时优先用原镜像/配置回滚；如上线后已产生学生数据，不应直接恢复旧数据库覆盖新增记录。

不得因技术用例通过，就跳过收费权益、真实咨询承接和历史内容问题的业务验收。
