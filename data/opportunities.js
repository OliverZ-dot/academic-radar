// 机会数据源。每日自动化更新于 2026-12-27：基于 12/25 分支（无 12/26 运行）；【新增】Beyond the Judge @ ICLR 2027（OR 已开，due≈2/2 11:59 UTC=2/1 AoE；评测栈/LLM judge/长程 agent）；【归档】YOCSEF合肥「失控边界」（12/26 已举办，腾位）；【重大更新】WASST OR due 现为 2027-01-14 11:59 UTC（=1/13 AoE；tmdate 12/25，此前记录为 1/11 00:00 UTC）；【今日截止】BlueDot Technical AI Safety intensive/Sprint/部分治理课均至 12/27；【刷新】PRISM 优先 12/30（约3天）+ 今日 Q&A；ICML Suggested OR 至 12/31（约4天）；挑战杯近窗改盯【明日】山大管理/哲社种子与合肥工大 12/28；下一场 YOCSEF 具身 OS 风险预告 1/9；字节 Seed 对口岗仍 200；UniWorld/SEA/Verifiable OR 仍 TBA；主列表 25 条。
// tags: A=学术产出 B=公开曝光 C=资源网络 D=履历里程碑
const LAST_UPDATED = "2026-12-27";

const OPPORTUNITIES = [
  // ---- 今日最紧迫 / 近窗 ----
  {
    title: "BlueDot Impact · Technical AI Safety Course / Project Sprint【今日截止】",
    type: "演讲/论坛",
    tags: ["A", "B", "C"],
    deadline: "2026-12-27 / 2027-01-03 / 2027-01-10 / 2027-01-17",
    deadlineLabel: "【今日截止】Technical AI Safety intensive 1/4–9 与 Project Sprint 1/4–2/7、Frontier AI Governance / Biosecurity 等同页轮次均 Apply by 12/27；AGI Strategy 下一轮 intensive 1/11–15 Apply by 1/3；part-time Technical 1/18–2/28 至 1/10；intensive 1/25–30 至 1/17；Sprint 下一轮 2/15–3/21 Apply by 2/7",
    matchScore: 5,
    status: "开放中（今日截止）",
    link: "https://bluedot.org/courses/technical-ai-safety",
    note: "今天 23:59 前务必提交 Technical AI Safety 1/4–9 intensive 与 Project Sprint（均至 12/27）；错过则改投 1/3 截止的 AGI Strategy intensive，或等 Sprint 下一轮 Apply by 2/7。"
  },
  {
    title: "BlueDot Impact · Technical AI Safety Project Sprint【今日截止】",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C"],
    deadline: "2026-12-27",
    deadlineLabel: "【今日截止】申请至 12/27；项目期 2027-01-04 至 02-07（5 周 part-time，约 25h）；优先录取 Technical AI Safety 课程毕业生；可申请 Rapid Grants 算力；下一轮 2/15–3/21 Apply by 2/7",
    matchScore: 5,
    status: "开放中（今日截止）",
    link: "https://bluedot.org/courses/technical-ai-safety-project",
    note: "今天把 agent 安全/评测想法写成 1 页设想（问题/方法/可交付物）并在 bluedot.org 提交；若赶不及，日历锁 2/7 下一轮 Sprint，同步先完成 Technical 课程申请。"
  },
  {
    title: "PRISM AI Safety Research Fellowship 2027（Fellow）【优先截止12/30】",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C"],
    deadline: "2026-12-30 / 2027-01-08",
    deadlineLabel: "Fellow 申请已开–1/8 截止；优先截止 Priority deadline 12/30（约3天）；官网 January 2027 Projects 已上线（含 Red-Teaming Multi-Agent / RSI multi-agent / Physical AI misalignment 等）；Mentor 窗已过；项目期 2027-01-31 至 05-23（远程，≥20h/周）；今日 Q&A 12/27 08:00 UTC",
    matchScore: 5,
    status: "开放中（优先截止12/30·约3天）",
    link: "https://prism-research.org/",
    note: "若还能赶上今日 08:00 UTC Q&A 先听项目 spotlight；否则直接打开 See Projects，优先勾 Red-Teaming Multi-Agent / RSI Multi-Agent / Physical AI Misalignment，手写动机+一页代码/评测证据冲 12/30 优先截止。"
  },
  {
    title: "ICML 2027【Suggested OR 账号至12/31】",
    type: "顶会",
    tags: ["A", "D"],
    deadline: "2027-01-14 / 2027-01-22",
    deadlineLabel: "Suggested OpenReview 账号创建至 12/31（约4天）；提交系统 1/8 开放；摘要 1/14 AoE；正文 1/22 AoE；一阶段拒稿 2/23；最终通知 5/3；会期 2027-07-31–08-06（Rio）；$20 投稿费（有低收入国家减免）；Financial Aid 尚未开放；G-Research 2027 顶会 travel grant 仍可先登记兴趣（申请未开）",
    matchScore: 5,
    status: "开放中（距摘要约18天；Suggested OR 至12/31）",
    link: "https://icml.cc/Conferences/2027/Dates",
    note: "本周内用机构邮箱建好 OpenReview 账号（勿拖过 12/31）；列 reasoning/安全方向可投稿清单，1/8 系统开后立刻注册摘要；需要 travel 可先在 https://www.gresearch.com/g-research-at-neurips/ 登记兴趣。"
  },
  {
    title: "'挑战杯'第二十届全国大学生课外学术科技作品竞赛（2027 届）【近窗：山大/合肥工大12/28】",
    type: "竞赛",
    tags: ["A", "D"],
    deadline: "2026 年内校级选拔陆续启动（各校不同，通常 11 月前后），国赛在 2027 年",
    deadlineLabel: "多校校级选拔持续推进（【明日】山大管理学院种子至 12/28、院赛材料至 1/8；山大哲社种子至 12/28（非种子可延至 1/7）；合肥工大 12/28；西安交通大学第38届腾飞杯报名至 2027-01-08、作品申报至 2/22；华中科技大学电信学院院赛材料至 2027-01-04；南京医科大学康达院内至 2027-01-08 16:00；上海第二工业大学厚技杯至 2027-01-04；上海大学机自学院至 2027-01-13；南京工程学院院赛至 2027-01-15；清华第45届校赛报名已开；中国国际大学生创新大赛（2027）上海二工大选拔报名至 1/11、山大管理院赛至 1/8、山大哲社种子至 12/28；北石化/南财/常州 12/25 与山大公卫 12/26 近窗已过）",
    matchScore: 5,
    status: "校级选拔阶段（因校而异）",
    link: "https://www.tiaozhanbei.net/timing",
    note: "你是上一届全国唯一冠军：今天问学院团委第二十届校内截止日与申报书模板；若在山大管理/哲社或合肥工大，【明日12/28】前交种子材料；若在华科电信 1/4 前把材料发 eic_kc@163.com；若在西交大先完成 1/8 前腾飞杯系统报名；同步盯国创赛校内近窗（山大哲社种子 12/28、管理 1/8、上海二工大 1/11）。"
  },
  {
    title: "ACL ARR 2027 January（ACL 2027 最后一轮 ARR）【Submission 已开】",
    type: "顶会",
    tags: ["A", "D"],
    deadline: "2027-01-04",
    deadlineLabel: "ARR January 2027 截稿 1/4 AoE（约8天；亦为 ACL 2027 可提交的最后一轮 ARR）；OpenReview Submission 已开（cdate 2026-12-23；due ≈2027-01-05 11:59 UTC）；审稿人注册 1/6；作者回复 2/14–18；meta-review 3/9；ACL commitment 3/15；录用通知 5/7；会期 2027-08-20–22",
    matchScore: 5,
    status: "开放中（OpenReview 已开·约8天）",
    link: "https://openreview.net/group?id=aclweb.org/ACL/ARR/2027/January",
    note: "若手头有 LLM reasoning / agent / safety 成稿，这是进 ACL 2027 的最后 ARR 窗口。今天核对全体作者 OR+ORCID，按 ARR 模板匿名化，1/4 前投 https://openreview.net/group?id=aclweb.org/ACL/ARR/2027/January，并预留 1/6 审稿人注册。"
  },
  {
    title: "MATS（ML Alignment Transparency & Security）Summer 2027 · 学员申请【Streams 已上线】",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C", "D"],
    deadline: "2026-12-17 / 2027-01-10",
    deadlineLabel: "官网确认：学员申请 12/17 开放–1/10 EOD AoE 截止（约14天）；Summer 页脚「Applications Open」+ streams 已上线（含 Empirical/Systems Security 等）；项目期 2027-06-01 至 08-20（Berkeley/London，约12周）；Stage 2 约 1 月中下旬；Offer 约 3 月中；Apply now → portal.matsprogram.org/apply/summer-2027",
    matchScore: 5,
    status: "开放中（至1/10·Streams已上线）",
    link: "https://www.matsprogram.org/apply",
    note: "今天打开 /apply 或 portal.matsprogram.org/apply/summer-2027 交 Stage 1（背景+短答；推荐人可延至 Stage 2），优先勾 Systems Security / Empirical；同步浏览 /program/summer-2027 streams 记下对口导师，勿拖到 1/10。"
  },
  {
    title: "WASST 2027 · Security, Safety, and Trust for Agents on the Web（The Web Conference）【OR 现至1/13 AoE】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2027-01-13",
    deadlineLabel: "今日核验 OpenReview due 2027-01-14 11:59 UTC（=1/13 AoE，约17天；tmdate 12/25 曾调整；此前记录 1/11 00:00 UTC，以当前 OR 为准；OR id：ACM.org/TheWebConf/2027/Workshop/WASST/-/Submission）；通知 02/01；终稿 02/16；会期 05/10–11 都柏林（WWW 2027）；支持 archival(≤8/4页) 与 non-archival(≤8页) 双轨；官网页今日核验仍 404，提交走 OpenReview",
    matchScore: 5,
    status: "开放中（OR 现至1/13 AoE）",
    link: "https://openreview.net/group?id=ACM.org/TheWebConf/2027/Workshop/WASST",
    note: "WWW 附属、主题覆盖 web agent 的 prompt injection/工具链/MCP/归因。今天建 OpenReview 档案并选定 archival 或 non-archival；把 agent 攻防/评测草稿按 ACM sigconf 匿名化，1/13 AoE（OR 显示 1/14 11:59 UTC）前投出。"
  },
  {
    title: "SPAR（Supervised Program for Alignment Research）Spring 2027 · 学员申请【已开放】",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C"],
    deadline: "2027-01-13",
    deadlineLabel: "官网确认 Fellow applications are open，截止 1/13 AoE（约17天）；项目页 /projects/sp27/ 已上线；项目期 2027-02-08 至 05-10，Demo Day 05/15；决定 2/1；Fellow 申请禁用 AI 代写；可多项目申请并可编辑至截止",
    matchScore: 5,
    status: "开放中（至1/13）",
    link: "https://sparai.org/projects/sp27/",
    note: "今天打开 /projects/sp27/：优先勾 Multi-Agent Security、Honeypots for AI Agent Security、Agent Monitoring、Graph-Guided Event Discovery for Distributed Agent Attacks 等对口题，手写（禁用 AI）投 forms.sparai.org/spar/mentee-app，勿拖到 1/13。"
  },
  {
    title: "HotSoS 2027 · Hot Topics in the Science of Security（NSA）",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2027-01-17",
    deadlineLabel: "Workshop Papers 截止 1/17（OR due ≈01/18 05:59 UTC；约21天）；通知 02/26；线上会期 2027-04-13–15；≤4 页双盲短文；OpenReview：HotSoS.org/2027/Symposium",
    matchScore: 5,
    status: "开放中（约21天）",
    link: "https://www.sos-vo.org/news/call-papers-hotsos-2027",
    note: "NSA 赞助的 Science of Security 论坛，主题含 LLM/SI-agent 攻防、沙箱/权限——与 TOPOSHIELD 高度重合且线上易参加。今天建 OpenReview 档案，把评测/负结果压成 ≤4 页匿名短文，1/17 前投出。"
  },
  {
    title: "How Agents Investigate (HAI) @ ICLR 2027【OR 已开】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-21 / 2027-01-22",
    deadlineLabel: "OpenReview HAI/-/Submission 已开（cdate 12/21；due ≈2027-01-23 11:59 UTC = 1/22 AoE，约26天）；通知 2/22；camera-ready 3/12；会期 2027-04-29/30 旧金山；非 archival；Main≤8 / Blueprint≤4 / Position≤4 页；含 MysteryArena shared task（可选）",
    matchScore: 5,
    status: "开放中（OpenReview 已开）",
    link: "https://openreview.net/group?id=ICLR.cc/2027/Workshop/HAI",
    note: "直打 agent 调查过程评测/欺骗下推理/证据 grounding——与 LLM reasoning×AI security 高度重合。今天对照 https://how-agents-investigate.github.io/ 选题，优先投 Blueprint 负结果或 Main 评测稿，1/22 AoE 前在 OR HAI 提交。"
  },
  {
    title: "Pivotal Research · AI Safety Fellowship 2027 Q2 / Spring·Summer【申请页已开】",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C", "D"],
    deadline: "2027-01-24",
    deadlineLabel: "今日核验 apply 门户标题「Apply to the 2027 Q2 Fellowships」；官方截止 2027-01-24 23:59 AoE（=2027-01-25 06:59 America/New_York；营销页亦写 25 Jan 11:59 London）；项目期 2027-05-17 至 08-27（15 周，LISA 伦敦线下）；£15–18k 津贴+住房/旅费/算力；欢迎 outstanding undergraduates；书面申请→视频面试→work task→导师面试",
    matchScore: 5,
    status: "开放中（至1/24 AoE）",
    link: "https://apply.pivotal-research.org/",
    note: "今天打开 apply.pivotal-research.org 直接开写 Q2 表单；同步浏览 https://www.pivotal-research.org/fellowships/ai-safety-fellowship 与导师列表，手写（勿 AI 代写）动机并勾对口 AI Safety/技术治理流，目标赶 1/24 AoE 前投出；与 MATS 时间部分重叠需提前排期。"
  },
  {
    title: "BlueDot Impact · Deep Field Fellowship（SF 全职）【首轮已过·下一轮】",
    type: "导师匹配 Mentorship",
    tags: ["B", "C", "D"],
    deadline: "2027-01-24 / 2027-02-28",
    deadlineLabel: "官网现列下一轮：3/8–4/30 Apply by 24 Jan、4/12–6/4 Apply by 28 Feb、5/17–7/9 Apply by 4 Apr（2/1–3/26 首轮 Apply by 15 Dec 已过）；旧金山全职 8 周；机票/住宿/餐饮覆盖；中国籍通常无法收 transition grant/津贴，需自办访客签证；书面申请+短视频（禁用 AI 代写）",
    matchScore: 5,
    status: "开放中（下一轮至1/24）",
    link: "https://bluedot.org/programs/deep-field",
    note: "锁 3/8–4/30 轮并倒排签证：先起草三道手写短答+3 分钟视频，1/24 前投；确认能全职赴 SF 八周，勿与 SPAR/MATS/Pivotal 时间硬撞。"
  },
  {
    title: "SpaVLE @ ICLR 2027（Space in Vision, Language, and Embodied AI）【OR 已开】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-16 / 2027-01-25",
    deadlineLabel: "OpenReview SpaVLE/-/Submission 已开（cdate 12/16；due ≈2027-01-26 11:59 UTC = 1/25 AoE，约29天）；通知 2/26；camera-ready 约 3/19；会期 2027-04-29/30 旧金山；非 archival；Regular≤9 / Short≤4 / Tiny≤2 / Spatial Failure Atlas≤2 页",
    matchScore: 5,
    status: "开放中（OpenReview 已开）",
    link: "https://openreview.net/group?id=ICLR.cc/2027/Workshop/SpaVLE",
    note: "直打空间推理/具身/VLA/世界模型：把现有具身或 VLM 空间失败压成 Tiny 或 Spatial Failure Atlas（≤2页，≥10 例可复现失败）。今天建 OR 档案并对照 https://spavle-iclr-2027.github.io/ 选题，1/25 前投出。"
  },
  {
    title: "Apart Research · Characterizing Capability Progress Hackathon",
    type: "黑客松/演讲",
    tags: ["A", "B", "C"],
    deadline: "2027-01-15 至 2027-01-17",
    deadlineLabel: "线上黑客松 1/15–17；提交截止 1/17 23:59 AoE（约21天）；与 UK AISI Pace of Progress 合办；四轨：进度建模 / AI R&D 自动化度量 / 真实工作新评测 / 让 benchmark 更可理解；可 1–5 人、无需事先组队；优胜可获 Apart Studio→Fellowship 通道；同页提示 Pace of Progress Research Scientist/Engineer 招聘亦至 1/17 23:00 UK",
    matchScore: 4,
    status: "开放报名（约21天）",
    link: "https://apartresearch.com/sprints/capability-progress-2027",
    note: "今天先加 Apart Discord（页面底部），浏览四轨 brief 并预选 Track 3/4 中与 agent/安全评测相关的小题；日历锁 1/15–17，周末交可复核的实验/评测/数据集短报告（提交后有 infohazard review，勿抢先公开发布）。"
  },
  {
    title: "Beyond the Judge @ ICLR 2027（Evaluating Long-Horizon and Agentic AI）【OR 已开·新增】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-23 / 2027-02-01",
    deadlineLabel: "OpenReview Beyond_the_Judge/-/Submission 已开（cdate 12/23；due ≈2027-02-02 11:59 UTC = 2/1 AoE，约36天）；通知 2/24；会期 2027-04-29/30 旧金山；非 archival；Long≤8 / Short≤4 / Tiny≤2 页；主题：评测栈审计、LLM judge/verifier 缺陷、长程失败归因、runtime contamination、reward hacking",
    matchScore: 5,
    status: "开放中（OpenReview 已开·新增）",
    link: "https://openreview.net/group?id=ICLR.cc/2027/Workshop/Beyond_the_Judge",
    note: "直打 agent 评测完整性/LLM-as-judge 失效/负结果审计——与 TOPOSHIELD 评测侧高度重合。今天对照 https://beyond-the-judge.github.io/iclr2027/ 把现有评测负结果压成 Tiny(≤2) 或 Short(≤4) 匿名稿，2/1 AoE 前投 OR。"
  },
  {
    title: "Agents in the Wild @ ICLR 2027（第四届 · Safety/Security）【OR 已开】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-14 / 2027-02-01",
    deadlineLabel: "ICLR 已于 12/7 录取；OpenReview AIWILD/-/Submission 已开（cdate 12/14；due ≈2027-02-02 12:00 UTC = 2/1 AoE，约36天）；通知 2/26；camera-ready 3/25；会期 2027-04-29/30 旧金山；非 archival；Long ≤9 页 / Short ≤4 页；ICLR 主会注册已于 12/23 10:00 PST 开放",
    matchScore: 5,
    status: "开放中（OpenReview 已开）",
    link: "https://openreview.net/group?id=ICLR.cc/2027/Workshop/AIWILD",
    note: "方向直打 agent safety/security/RSI/评测完整性。今天按 ICLR 模板起草 Regular(≤9页)或 Short(≤4页) 匿名稿，在 OpenReview AIWILD 提交；官网 https://agentwild-workshop.github.io/iclr2027/ 可对照 scope；若计划线下参会，可在 iclr.cc 注册主会。"
  },
  {
    title: "UniWorld @ ICLR 2027（Universal Representations · Perception/Reasoning/World Modeling）",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2027-02-01",
    deadlineLabel: "Research(≤8页) & Short/Position(≤4页) 截稿 2/1 23:59 AoE（约36天）；通知 2/26；camera-ready/海报视频 3/12；会期 2027-04-29/30 旧金山；非 archival；主题含 multimodal、3D/4D、world modeling、embodied interaction；今日核验 UniWorld/-/Submission 仍 404（CFP 已发，OR 待开）",
    matchScore: 5,
    status: "开放中（CFP 已发·OR TBA）",
    link: "https://uniworld-ai.github.io/",
    note: "对口具身世界模型/多模态推理表征：把 VLA/world model/跨模态复用实验压成 Short(≤4页) 或 Research(≤8页)。今天对照官网 topics 选题并建草稿，OR 一开立刻投；若更偏安全攻防优先 Agents in the Wild / WASST / HAI / Beyond the Judge，若更偏空间失败优先 SpaVLE。"
  },
  {
    title: "Apart Research · AI Safety Iberia Hackathon",
    type: "黑客松/演讲",
    tags: ["B", "C"],
    deadline: "2027-01-27 / 2027-01-29 至 2027-01-31",
    deadlineLabel: "LAISH 确认报名审批至 1/27；活动 1/29–31（周五–周日）；Lisbon AI Safety Hub 与 Madrid/Barcelona 同步节点；Apart Research sprint 主题当日公布；Luma 需审批、名额有限；面向 coder/写作者/政策思考者跨学科组队；同站 LAISH Winter Fellowship（Lisbon 线下 6 周）申请至 1/25（需在里斯本）；关注池：YOCSEF「具身智能机器人 OS 动作风险」预告 2027-01-09（联系人冯智伟）",
    matchScore: 4,
    status: "开放报名（需审批·至1/27）",
    link: "https://luma.com/9tperzmd",
    note: "今天先在 Luma 提交审批报名（勿拖到 1/27），并关注 https://www.lisbonaisafetyhub.org/events；备好可复用的 agent 安全/评测小工具。若更易参加线上，优先排 1/15–17 Capability Progress；国内可另盯 1/9 YOCSEF 具身 OS 风险论坛详情页。"
  },

  // ---- 实验室实习 ----
  {
    title: "微软亚洲研究院（MSRA）Research Intern in AI Safety（Societal AI Group）",
    type: "实验室实习",
    tags: ["C", "D"],
    deadline: "滚动招募，无固定截止",
    deadlineLabel: "2026-10-20 新帖；北京；本科可申；需导师书面同意 + ≥3 个月；另有 MSR Vancouver「Self-Improving & Secure AI Agents」岗（2026-11-18）要求在读 PhD，本科暂放关注池；明日之星 2026 暑期批次第三方汇总报名截止约 2027-02-19（以官网为准）",
    matchScore: 5,
    status: "开放中",
    link: "https://www.microsoft.com/en-us/research/opportunity/research-intern-in-ai-safety-societal-ai-group/",
    note: "AI 能力评测/价值对齐/自主系统安全可控，直打 AI Security。下载 https://aka.ms/InternApplication，中英文简历发 jingyao@microsoft.com，标题写「Social Computing组研究实习生」，注明可实习 ≥3 个月。"
  },
  {
    title: "微软亚洲研究院（MSRA）Research Intern for LLM Reasoning",
    type: "实验室实习",
    tags: ["C", "D"],
    deadline: "滚动招募，无固定截止",
    deadlineLabel: "常年开放，建议尽快投递；明日之星 2026 暑期批次第三方汇总报名截止约 2027-02-19（以官网为准）",
    matchScore: 5,
    status: "开放中",
    link: "https://www.microsoft.com/en-us/research/opportunity/research-intern-for-llm-reasoning/",
    note: "下载 https://aka.ms/InternApplication，中英文简历发 MSRAih@microsoft.com 与 shun.zheng@microsoft.com，标题写「LLM Reasoning研究实习生」，注明可实习 ≥3 个月。"
  },
  {
    title: "微软亚洲研究院（MSRA）具身智能研究实习生（Embodied AI / VLA / World Model）",
    type: "实验室实习",
    tags: ["C", "D"],
    deadline: "滚动招募，无固定截止",
    deadlineLabel: "常年开放，本科也可申请",
    matchScore: 5,
    status: "开放中",
    link: "https://www.microsoft.com/en-us/research/opportunity/research-intern-for-machine-learning-group-embodied-ai-research/",
    note: "明确欢迎有志科研的本科生；方向含 latent action / VLA / world model / RL。同一套申请表发 MSRAih@microsoft.com 与 lizo@microsoft.com，标题写「机器学习组—具身智能研究实习生」。"
  },
  {
    title: "微软亚洲研究院（MSRA）Visual Computing Group 研究实习生（多模态/VLM/Agent）",
    type: "实验室实习",
    tags: ["C", "D"],
    deadline: "滚动招募，无固定截止",
    deadlineLabel: "2026-08-31 新帖；北京/上海；1–2 人；需导师书面同意 + ≥3 个月",
    matchScore: 5,
    status: "开放中",
    link: "https://www.microsoft.com/en-us/research/opportunity/research-intern-for-visual-computing-group-microsoft-research/",
    note: "方向含 multimodal reasoning/generation、VLM、AI agents、多模态 post-training/RL，直接对口 CV×reasoning。下载申请表发 MSRAih@microsoft.com，标题写「Visual Computing组研究实习生」，附可实习时长与代表作链接。"
  },
  {
    title: "上海人工智能实验室 · Agent算法 / 大模型&智能体安全 研究实习",
    type: "实验室实习",
    tags: ["C", "D"],
    deadline: "滚动招募（Agent 岗 + 攻防平台中心安全岗均开放）",
    deadlineLabel: "常年开放；详情页需带 ?mode=campus；安全岗仍开（本科优秀可申）；另有飞书「Agent安全算法实习生」+ 官网「AI Agent安全实习生」（岗位 ID 7707582570679339307，2026-11-18）滚动岗；另有「AI 安全研究实习生·安全工具集」偏硕博；另见 Agentic RL / 智能体训练滚动岗",
    matchScore: 5,
    status: "开放中",
    link: "https://www.shlab.org.cn/joinus/detail/7707582570679339307?mode=campus",
    note: "今天优先投「AI Agent安全实习生」（须用 ?mode=campus），并同步看飞书「Agent安全算法实习生」与攻防平台中心安全岗；邮件 comm@pjlab.org.cn，简历突出 AI Security/Agent 一作与可实习时长（≥3 个月、每周≥3 天）。"
  },
  {
    title: "字节跳动 Seed 大模型人才校招 / 研究实习（含安全对齐 · 具身 · Reasoning · Multi-Agent）",
    type: "实验室实习",
    tags: ["C", "D"],
    deadline: "滚动招募（2027 届校招 + 实习通道已开）",
    deadlineLabel: "应届生面向 2026.9–2027.8 毕业；实习面向 2027.9 及以后毕业在读；「大模型安全与对齐研究实习生」对口岗今日核验仍在招（北京/上海，≥3 个月）",
    matchScore: 5,
    status: "开放中",
    link: "https://seed.bytedance.com/zh/seedearlycareer",
    note: "官网含基础大模型/RL/reasoning/multi-agent/具身；对口岗 https://jobs.bytedance.com/campus/position/7696062042885687557/detail（Agent 可控/红队/监控）。本周按毕业年份选通道投递，优先搜投「大模型安全与对齐」，邮件 seedcampus@bytedance.com 备询。"
  },
];
