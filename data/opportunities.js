// 机会数据源。每日自动化更新于 2027-01-02：基于 01/01 分支；【重大刷新】SAIGE / BlueDot AGI Strategy / 挑战杯近窗至 1/3（约1天）；ACL ARR 至 1/4（约2天）；PRISM 终稿至 1/8（约6天）；YOCSEF 具身 OS 至 1/9（约7天）；MATS 至 1/10（约8天，/apply 仍 open；/program/summer-2027 文案冲突写 closed，仍以 /apply 为准）；【状态更新】USENIX SAIS HotCRP 站点已上线（sais27.usenix.hotcrp.com；提交通道仍 closed，可先建账号+ORCID）；挑战杯近窗补【中石油华东计科/青岛软件学院种子预遴选至 1/10 10:00】；BlueDot 增列 AGI Strategy intensive 2/15–19 Apply by 2/7；【核验】SPAR Sp27 至 1/13；WASST OR due 仍 1/14 11:59 UTC；Beyond/HAI/SpaVLE/AIWILD/ASBS/ARR dues 不变；SEA/UniWorld OR 仍 404；BnB CFP 已发、OR Submission 邀请尚未创建（关注池）；ISAIL Fellowship 正式表单尚未投放（EOI 已关，关注池）；字节 Seed 对口岗仍 200；上海 AI Lab Agent 安全岗仍 200；G-Research 2027 travel grant 申请仍未开；TARA Round1 至 1/17 但无内地城市（关注池）；主列表 25 条。
// tags: A=学术产出 B=公开曝光 C=资源网络 D=履历里程碑
const LAST_UPDATED = "2027-01-02";

const OPPORTUNITIES = [
  // ---- 今日最紧迫 / 近窗 ----
  {
    title: "SAIGE Residential Fellowship（Safe AI Germany）【至1/3 CET·约1天】",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C", "D"],
    deadline: "2027-01-03",
    deadlineLabel: "申请至 2027-01-03 23:59 CET（约1天）；项目期 2027-03-15 至 06-06（12 周全职）；Technical track 在 Tübingen（与 ELLIS Institute Tübingen 合作，导师含 Maksym Andriushchenko / Sahar Abdelnabi / Jonas Geiping 等）；Governance track 在 Berlin；€3,000/月+算力；Stage1 决定约 1/10；work test 1/11–22；面试至 1/31；最终决定约 2/14；国际申请者可申但不提供签证担保",
    matchScore: 5,
    status: "开放中（至1/3 CET·约1天）",
    link: "https://www.safeaigermany.org/programmes/residential-fellowship/",
    note: "今天务必交：打开申请页勾 Technical track，对齐 Sahar（AI security）/Maksym（alignment）/Jonas（ML safety）并写清可赴 Tübingen 12 周；同步核签证能否自办（官方不担保），赶 1/3 23:59 CET。"
  },
  {
    title: "BlueDot Impact · Technical AI Safety / AGI Strategy / Project Sprint【近窗1/3·约1天】",
    type: "演讲/论坛",
    tags: ["A", "B", "C"],
    deadline: "2027-01-03 / 2027-01-10 / 2027-01-17 / 2027-02-07",
    deadlineLabel: "【近窗】AGI Strategy intensive 1/11–15 Apply by 1/3（约1天）；下一 AGI intensive 2/1–5 与 part-time 2/1–3/7 至 1/24；再下一 AGI intensive 2/15–19 Apply by 2/7；Technical AI Safety part-time 1/18–2/28 至 1/10；intensive 1/25–30 至 1/17；下一 intensive 2/22–27 Apply by 2/14；Project Sprint 下一轮 2/15–3/21 Apply by 2/7；Biosecurity 亦有 Apply by 1/3；Frontier AI Governance Apply by 1/10",
    matchScore: 5,
    status: "开放中（AGI Strategy 至1/3·约1天）",
    link: "https://bluedot.org/courses/technical-ai-safety",
    note: "今天优先投 https://bluedot.org/courses/agi-strategy 的 1/3 截止 intensive（或同日 Biosecurity）；同步准备 Technical part-time（至 1/10）或 1/17 intensive；Sprint/下一 AGI 日历锁 2/7。"
  },
  {
    title: "'挑战杯'第二十届 / 中国国际大学生创新大赛（2027）【近窗：1/3–1/8】",
    type: "竞赛",
    tags: ["A", "D"],
    deadline: "2027-01-03 / 2027-01-04 / 2027-01-08 / 2027-01-10",
    deadlineLabel: "【近窗】上海第二工业大学国创赛·集成电路学院院赛材料至 2027-01-03 18:00（约1天）；华中科技大学电信学院院赛至 1/4；上海二工大厚技杯校级报名至 1/4；山大哲社非种子可延至 1/7；山大管理院赛/国创赛材料至 1/8 24:00；西交大第38届腾飞杯报名至 1/8、作品申报至 2/22；南京医科大学康达至 1/8 16:00；中石油华东计科/青岛软件学院种子预遴选 PPT 至 1/10 10:00；上海二工大国创赛校级报名至 1/11；上海大学机自至 1/13；南京工程至 1/15；清华第45届校赛报名已开",
    matchScore: 5,
    status: "校级选拔阶段（近窗1/3–1/10）",
    link: "https://www.tiaozhanbei.net/timing",
    note: "你是上一届全国唯一冠军：立刻问学院团委本校截止日与申报书模板。若在上海二工大集成电路，今天起准备材料并于 1/3 18:00 前发 sspujcdltw@163.com；华科电信 1/4 前发 eic_kc@163.com；山大管理 1/8 前交院赛/国创赛全套；西交大先完成 1/8 前腾飞杯系统报名；中石油华东计科则 1/10 10:00 前交种子 PPT。"
  },
  {
    title: "ACL ARR 2027 January（ACL 2027 最后一轮 ARR）【Submission 已开·约2天】",
    type: "顶会",
    tags: ["A", "D"],
    deadline: "2027-01-04",
    deadlineLabel: "ARR January 2027 截稿 1/4 AoE（约2天；亦为 ACL 2027 可提交的最后一轮 ARR）；OpenReview Submission 已开（due ≈2027-01-05 11:59 UTC）；审稿人注册 1/6；作者回复 2/14–18；meta-review 3/9；ACL commitment 3/15；录用通知 5/7；会期 2027-08-20–22",
    matchScore: 5,
    status: "开放中（OpenReview 已开·约2天）",
    link: "https://openreview.net/group?id=aclweb.org/ACL/ARR/2027/January",
    note: "若手头有 LLM reasoning / agent / safety 成稿，这是进 ACL 2027 的最后 ARR 窗口。今天核对全体作者 OR+ORCID，按 ARR 模板匿名化，1/4 前投 https://openreview.net/group?id=aclweb.org/ACL/ARR/2027/January，并预留 1/6 审稿人注册。"
  },
  {
    title: "PRISM AI Safety Research Fellowship 2027（Fellow）【终稿至1/8·约6天】",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C"],
    deadline: "2027-01-08",
    deadlineLabel: "优先截止 Priority 12/30 已过；Fellow 终稿申请仍开–1/8（约6天）；官网 January 2027 Projects 已上线（含 Red-Teaming Multi-Agent / RSI multi-agent / Physical AI misalignment 等）；Mentor 窗已过；项目期 2027-01-31 至 05-23（远程，≥20h/周）；Q&A 录像可回看",
    matchScore: 5,
    status: "开放中（优先已过·终稿至1/8·约6天）",
    link: "https://prism-research.org/",
    note: "优先窗已过仍务必在 1/8 前投：打开 See Projects，勾 Red-Teaming Multi-Agent / RSI Multi-Agent / Physical AI Misalignment，手写动机+一页代码/评测证据提交。"
  },
  {
    title: "CCF YOCSEF · 具身智能机器人进入人机共域：操作系统该不该为动作风险托底？【1/9·约7天】",
    type: "演讲/论坛",
    tags: ["B", "C"],
    deadline: "2027-01-09",
    deadlineLabel: "论坛预告 2027-01-09（约7天）；主题直打具身智能 OS/动作风险托底；联系人冯智伟、于明鹤（15382112999）；同日另有多场 YOCSEF 具身相关预告（西安商业化迷思 / 苏州世界模型 / 重庆特种具身 / 福州柔性装配）可按城市择一",
    matchScore: 5,
    status: "开放关注（约7天）",
    link: "https://yocsef.ccf.org.cn/YOCSEF/Upcoming_Events/2026-07-08/913429.shtml",
    note: "今天致电/加微信联系人冯智伟确认地点、报名方式与是否开放旁听提问；准备 1 个关于动作安全/权限托底的具体问题，现场认识具身安全方向同学与产业人。"
  },
  {
    title: "MATS（ML Alignment Transparency & Security）Summer 2027 · 学员申请【Streams 已上线】",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C", "D"],
    deadline: "2026-12-17 / 2027-01-10",
    deadlineLabel: "今日核验：/apply 仍写 Summer 2027 applications are now open，截止 1/10 EOD AoE（约8天）；/program/summer-2027 顶部另有「Applications are now closed」冲突文案——以 /apply 与 FAQ 时间线为准直至 1/10；Stage 1 general application closes Jan 10 AoE；Summer streams 已上线（含 Empirical/Systems Security 等）；项目期 2027-06-01 至 08-20（Berkeley/London，约12周）；Stage 2 约 1 月中下旬；Offer 约 3 月中；Apply now → portal.matsprogram.org/apply/summer-2027",
    matchScore: 5,
    status: "开放中（至1/10·Streams已上线）",
    link: "https://www.matsprogram.org/apply",
    note: "今天打开 /apply 或 portal.matsprogram.org/apply/summer-2027 交 Stage 1（背景+短答；推荐人可延至 Stage 2），优先勾 Systems Security / Empirical；同步浏览 /program/summer-2027 streams 记下对口导师，勿拖到 1/10；勿被 program 页「closed」文案误导。"
  },
  {
    title: "ICML 2027【Suggested OR 已过·改盯摘要1/14】",
    type: "顶会",
    tags: ["A", "D"],
    deadline: "2027-01-14 / 2027-01-22",
    deadlineLabel: "Suggested OpenReview 账号创建 12/31 AoE 已过；提交系统 1/8 开放；摘要 1/14 AoE（约12天）；正文 1/22 AoE；一阶段拒稿 2/23；最终通知 5/3；会期 2027-07-31–08-06（Rio）；Workshop Application 1/4 开–1/29 AoE；$20 投稿费（有低收入国家减免）；Financial Aid 尚未开放；G-Research 2027 顶会 travel grant 仍可先登记兴趣（申请未开）",
    matchScore: 5,
    status: "开放中（摘要至1/14·约12天）",
    link: "https://icml.cc/Conferences/2027/Dates",
    note: "若尚未建 OR：今天立刻用机构邮箱补全全体作者账号；列 reasoning/安全方向可投稿清单，1/8 系统开后立刻注册摘要（作者名单此后锁定）；需要 travel 可先在 https://www.gresearch.com/g-research-at-neurips/ 登记兴趣。"
  },
  {
    title: "WASST 2027 · Security, Safety, and Trust for Agents on the Web（The Web Conference）【OR 至1/13 AoE】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2027-01-13",
    deadlineLabel: "今日核验 OpenReview due 2027-01-14 11:59 UTC（=1/13 AoE，约11天；OR id：ACM.org/TheWebConf/2027/Workshop/WASST/-/Submission）；通知 02/01；终稿 02/16；会期 05/10–11 都柏林（WWW 2027）；支持 archival(≤8/4页) 与 non-archival(≤8页) 双轨；官网页今日核验仍可能 404，提交走 OpenReview",
    matchScore: 5,
    status: "开放中（OR 至1/13 AoE）",
    link: "https://openreview.net/group?id=ACM.org/TheWebConf/2027/Workshop/WASST",
    note: "WWW 附属、主题覆盖 web agent 的 prompt injection/工具链/MCP/归因。今天建 OpenReview 档案并选定 archival 或 non-archival；把 agent 攻防/评测草稿按 ACM sigconf 匿名化，1/13 AoE（OR 显示 1/14 11:59 UTC）前投出。"
  },
  {
    title: "SPAR（Supervised Program for Alignment Research）Spring 2027 · 学员申请【已开放】",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C"],
    deadline: "2027-01-13",
    deadlineLabel: "今日核验：Spring 2027 fellow applications are open，截止 1/13 AoE（约11天）；项目页 /projects/sp27/ 已上线；项目期 2027-02-08 至 05-10，Demo Day 05/15；决定 2/1；Fellow 申请禁用 AI 代写；可多项目申请并可编辑至截止",
    matchScore: 5,
    status: "开放中（至1/13）",
    link: "https://sparai.org/projects/sp27/",
    note: "今天打开 /projects/sp27/：优先勾 Multi-Agent Security、Honeypots for AI Agent Security、Agent Monitoring、Graph-Guided Event Discovery for Distributed Agent Attacks 等对口题，手写（禁用 AI）投 forms.sparai.org/spar/mentee-app，勿拖到 1/13。"
  },
  {
    title: "Apart Research · Characterizing Capability Progress Hackathon",
    type: "黑客松/演讲",
    tags: ["A", "B", "C"],
    deadline: "2027-01-15 至 2027-01-17",
    deadlineLabel: "线上黑客松 1/15–17；提交截止 1/17 23:59 AoE（约15天）；与 UK AISI Pace of Progress 合办；四轨：进度建模 / AI R&D 自动化度量 / 真实工作新评测 / 让 benchmark 更可理解；可 1–5 人、无需事先组队；优胜可获 Apart Studio→Fellowship 通道；同页提示 Pace of Progress Research Scientist/Engineer 招聘亦至 1/17 23:00 UK；东京线下意向站点仍待确认，优先线上本场",
    matchScore: 4,
    status: "开放报名（约15天）",
    link: "https://apartresearch.com/sprints/capability-progress-2027",
    note: "今天先加 Apart Discord（页面底部），浏览四轨 brief 并预选 Track 3/4 中与 agent/安全评测相关的小题；日历锁 1/15–17，周末交可复核的实验/评测/数据集短报告（提交后有 infohazard review，勿抢先公开发布）。"
  },
  {
    title: "HotSoS 2027 · Hot Topics in the Science of Security（NSA）",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2027-01-17",
    deadlineLabel: "Workshop Papers 截止 1/17（OR due ≈01/18 05:59 UTC；约15天）；通知 02/26；线上会期 2027-04-13–15；≤4 页双盲短文；OpenReview：HotSoS.org/2027/Symposium",
    matchScore: 5,
    status: "开放中（约15天）",
    link: "https://www.sos-vo.org/news/call-papers-hotsos-2027",
    note: "NSA 赞助的 Science of Security 论坛，主题含 LLM/SI-agent 攻防、沙箱/权限——与 TOPOSHIELD 高度重合且线上易参加。今天建 OpenReview 档案，把评测/负结果压成 ≤4 页匿名短文，1/17 前投出。"
  },
  {
    title: "How Agents Investigate (HAI) @ ICLR 2027【OR 已开】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-21 / 2027-01-22",
    deadlineLabel: "OpenReview HAI/-/Submission 已开（cdate 12/21；due ≈2027-01-23 11:59 UTC = 1/22 AoE，约20天）；通知 2/22；camera-ready 3/12；会期 2027-04-29/30 旧金山；非 archival；Main≤8 / Blueprint≤4 / Position≤4 页；含 MysteryArena shared task（可选）",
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
    title: "USENIX SAIS '27 · Secure Agentic-AI Systems【HotCRP 已上线·至2/4 AoE】",
    type: "顶会",
    tags: ["A", "B", "D"],
    deadline: "2027-02-04",
    deadlineLabel: "首届 USENIX Conference on Secure Agentic-AI Systems；论文截稿 2027-02-04 23:59 AoE（约33天；HotCRP sub 时间戳 ≈2027-02-05 11:59 UTC）；通知 3/16；shepherd 批准 3/30；终稿 4/20；会期 2027-06-07–08 Santa Clara, CA；双盲、正文≤13 页（USENIX 模板）；主题含 prompt injection、工具链安全、agent 沙箱/权限、红队/威胁模型、负结果；【今日核验】HotCRP 站点 https://sais27.usenix.hotcrp.com/ 已上线（可 Create an account）；提交通道仍显示 Submissions are currently closed——先建档+ORCID，开投后立刻提交；CFP 页仍写 submission system available soon",
    matchScore: 5,
    status: "开放中（HotCRP 已上线·提交通道即将开放）",
    link: "https://www.usenix.org/conference/sais27/call-for-papers",
    note: "今天先去 https://sais27.usenix.hotcrp.com/ 注册账号并补齐 ORCID；对照 CFP 把 TOPOSHIELD/agent 攻防或负结果压成 USENIX 双栏匿名稿提纲，提交通道一开立刻投，勿拖到 2/4。"
  },
  {
    title: "SpaVLE @ ICLR 2027（Space in Vision, Language, and Embodied AI）【OR 已开】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-16 / 2027-01-25",
    deadlineLabel: "OpenReview SpaVLE/-/Submission 已开（cdate 12/16；due ≈2027-01-26 11:59 UTC = 1/25 AoE，约23天）；通知 2/26；camera-ready 约 3/19；会期 2027-04-29/30 旧金山；非 archival；Regular≤9 / Short≤4 / Tiny≤2 / Spatial Failure Atlas≤2 页",
    matchScore: 5,
    status: "开放中（OpenReview 已开）",
    link: "https://openreview.net/group?id=ICLR.cc/2027/Workshop/SpaVLE",
    note: "直打空间推理/具身/VLA/世界模型：把现有具身或 VLM 空间失败压成 Tiny 或 Spatial Failure Atlas（≤2页，≥10 例可复现失败）。今天建 OR 档案并对照 https://spavle-iclr-2027.github.io/ 选题，1/25 前投出。"
  },
  {
    title: "ASBS @ ICLR 2027（AI Safety Beyond the Screen · 物理世界安全）【OR 已开】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-28 / 2027-01-31",
    deadlineLabel: "官网 https://www.asbs-workshop.org/：Submissions open 12/28 AoE；截稿 1/31 23:59 AoE（约29天；OR ASBS/-/Submission due ≈2027-02-01 11:59 UTC）；通知 2/26；会期 2027-04-29/30 旧金山；非 archival；Regular 6–8 / Short 3–5 页；主题：物理感知危害识别 / 安全推理决策 / 安全动作与及时干预 / 评测·护栏·红队；另有 Judgement Day II 物理 AI 红队挑战（细则待公布）",
    matchScore: 5,
    status: "开放中（OpenReview 已开）",
    link: "https://openreview.net/group?id=ICLR.cc/2027/Workshop/ASBS",
    note: "直打具身/物理世界 AI 安全（感知→推理→动作全链路失效），与 AI Security×Embodied 高度重合。今天对照 https://www.asbs-workshop.org/ 把动作风险/护栏/红队负结果压成 Short(3–5页) 或 Regular，1/31 AoE 前投 OR ASBS；同步关注 Judgement Day II 细则。"
  },
  {
    title: "Beyond the Judge @ ICLR 2027（Evaluating Long-Horizon and Agentic AI）【OR 已开】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-23 / 2027-02-01",
    deadlineLabel: "OpenReview Beyond_the_Judge/-/Submission 已开（cdate 12/23；due ≈2027-02-02 11:59 UTC = 2/1 AoE，约30天）；通知 2/24；会期 2027-04-29/30 旧金山；非 archival；Long≤8 / Short≤4 / Tiny≤2 页；主题：评测栈审计、LLM judge/verifier 缺陷、长程失败归因、runtime contamination、reward hacking",
    matchScore: 5,
    status: "开放中（OpenReview 已开）",
    link: "https://openreview.net/group?id=ICLR.cc/2027/Workshop/Beyond_the_Judge",
    note: "直打 agent 评测完整性/LLM-as-judge 失效/负结果审计——与 TOPOSHIELD 评测侧高度重合。今天对照 https://beyond-the-judge.github.io/iclr2027/ 把现有评测负结果压成 Tiny(≤2) 或 Short(≤4) 匿名稿，2/1 AoE 前投 OR。"
  },
  {
    title: "Agents in the Wild @ ICLR 2027（第四届 · Safety/Security）【OR 已开】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-14 / 2027-02-01",
    deadlineLabel: "ICLR 已于 12/7 录取；OpenReview AIWILD/-/Submission 已开（cdate 12/14；due ≈2027-02-02 12:00 UTC ≈ 2/1 AoE，约30天）；通知 2/26；camera-ready 3/25；会期 2027-04-29/30 旧金山；非 archival；Long ≤9 页 / Short ≤4 页；ICLR 主会注册已于 12/23 10:00 PST 开放；另有 Call for Reviewers 至 1/31",
    matchScore: 5,
    status: "开放中（OpenReview 已开）",
    link: "https://openreview.net/group?id=ICLR.cc/2027/Workshop/AIWILD",
    note: "方向直打 agent safety/security/RSI/评测完整性。今天按 ICLR 模板起草 Regular(≤9页)或 Short(≤4页) 匿名稿，在 OpenReview AIWILD 提交；官网 https://agentwild-workshop.github.io/iclr2027/ 可对照 scope；若计划线下参会，可在 iclr.cc 注册主会。"
  },

  // ---- 实验室实习 ----
  {
    title: "微软亚洲研究院（MSRA）Research Intern · Human-Agent Interaction【尽快投】",
    type: "实验室实习",
    tags: ["C", "D"],
    deadline: "滚动招募，Preferred start as early as possible",
    deadlineLabel: "2026-12-02 起公开招募（Sitong Wang / Juheon Yi 联名）；北京；在读学生可申；时长 3–6 个月；Preferred start：as early as possible；偏好 HAI 研究经验与相关发表",
    matchScore: 5,
    status: "开放中（越早越好）",
    link: "https://www.owlindex.com/academic-research-opportunities/research-intern-human-agent-interaction-microsoft-research-asia/3df47af9-eac1-4671-a3ef-7f1ea729c56e/",
    note: "今天把中英文简历+1–2 句 HAI/agent 协作契合说明发 sitongwang@microsoft.com 或 jyi@microsoft.com，主题写「Research Intern, Human-Agent Interaction」；简历内链上 agent/安全相关项目或论文。"
  },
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
    title: "上海人工智能实验室 · Agent算法 / 大模型&智能体安全 研究实习",
    type: "实验室实习",
    tags: ["C", "D"],
    deadline: "滚动招募（Agent 岗 + 攻防平台中心安全岗均开放）",
    deadlineLabel: "常年开放；详情页需带 ?mode=campus；今日核验安全岗页仍 200；另有飞书「Agent安全算法实习生」+ 官网「AI Agent安全实习生」（岗位 ID 7707582570679339307）滚动岗；另有「AI 安全研究实习生·安全工具集」偏硕博；另见 Agentic RL / 智能体训练滚动岗",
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
    deadlineLabel: "应届生面向 2026.9–2027.8 毕业；实习面向 2027.9 及以后毕业在读；「大模型安全与对齐研究实习生」对口岗今日核验仍在招（北京/上海，≥3 个月；岗位 ID 7696062042885687557；HTTP 200）",
    matchScore: 5,
    status: "开放中",
    link: "https://seed.bytedance.com/zh/seedearlycareer",
    note: "官网含基础大模型/RL/reasoning/multi-agent/具身；对口岗 https://jobs.bytedance.com/campus/position/7696062042885687557/detail（Agent 可控/红队/监控）。本周按毕业年份选通道投递，优先搜投「大模型安全与对齐」，邮件 seedcampus@bytedance.com 备询。"
  },
];
