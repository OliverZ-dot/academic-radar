// 机会数据源。每日自动化更新于 2026-12-15：基于 12/14 分支；【关键】SafeOSE Paper HotCRP Past（12/13 AoE ≈12/14 11:59 UTC 已过）标已截止；【关键】Apart Attribution 提交窗已过标已截止（官网 /sprints 暂无下一正式 sprint；Iberia 1/29–31 仍 watch）；STALA HotCRP 仍 Dec 15 06:59 EST（=12/14 AoE ≈今日 11:59 UTC【今日仍开】，未再延）；Deep Field Apply by 15 Dec【今日】；LAST-X 至 12/15 AoE（≈明日 11:59 UTC）；【关键】PRISM Fellow 申请今日开窗–1/8（Priority 12/30），官网已上线 January 2027 Projects（含多 agent/red-team/Physical AI）；Agents-in-Wild CFP 已于 12/14 AoE 开窗；SPAR FAQ 导师决定日写 Dec 14，/projects 仍 Fall 2026，学员 12/16 开窗；BlueDot Technical 新增 intensive 1/25–30 至 1/17；挑战杯：山东理工外国语 12/14 已过，西南石油经管【今日】17:00；YOCSEF合肥 12/19 学术诚信专场（同日备选，优先仍 CCF-INFORSEC）；无满7天归档、无主列表腾位；主列表 25 条。
// tags: A=学术产出 B=公开曝光 C=资源网络 D=履历里程碑
const LAST_UPDATED = "2026-12-15";

const OPPORTUNITIES = [
  // ---- 今日最紧迫 / 近窗 ----
  {
    title: "NDSS 2027 Workshop · STALA（Security Testing and Assurance for LLMs and Agents）【HotCRP再延期】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-14",
    deadlineLabel: "HotCRP 今日确认未再延：Submission deadline Tuesday Dec 15, 2026, 6:59:59 AM EST（=12/14 23:59 AoE ≈12/15 11:59 UTC；今日仍开至约 11:59 UTC）；NDSS 官页仍写 12/11，以 HotCRP 为准；通知 2027-02-01；camera-ready 02/19；会期 2027-03-22 首尔；HotCRP：stala27.hotcrp.com",
    matchScore: 5,
    status: "开放中（今日仍开至约11:59 UTC）",
    link: "https://www.ndss-symposium.org/ndss2027/submissions/cfp-stala/",
    note: "今天约 11:59 UTC 前是 STALA 最后窗口：立刻在 stala27.hotcrp.com 选定 full(≤8页)或 short(≤4页) 匿名稿，把 TOPOSHIELD 改写成威胁模型+实验证据投出；SafeOSE 已关，本轨优先收尾。"
  },
  {
    title: "BlueDot Impact · Deep Field Fellowship（SF 全职）【申请已开】",
    type: "导师匹配 Mentorship",
    tags: ["B", "C", "D"],
    deadline: "2026-12-15",
    deadlineLabel: "官网确认：2/1–3/26 轮 Apply by 15 Dec【今日】；其后 3/8–4/30 至 1/24、4/12–6/4 至 2/28；旧金山全职 8 周；机票/住宿/餐饮覆盖，符合签证规则可有 $10k 津贴；本科可申；书面申请+3 分钟视频（禁用 AI 代写）",
    matchScore: 5,
    status: "开放中（今日截止）",
    link: "https://bluedot.org/programs/deep-field",
    note: "今天截止首轮。立刻完成三道手写短答（约 300/300/150 词）+3 分钟视频并选定 2/1–3/26 轮；确认能全职赴 SF 八周后于今日前提交；若签证来不及可改投 1/24 或 2/28 轮。"
  },
  {
    title: "PRISM AI Safety Research Fellowship 2027（Fellow）【今日开窗】",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C"],
    deadline: "2026-12-15 / 2026-12-30 / 2027-01-08",
    deadlineLabel: "【今日开窗】Fellow 申请 12/15 开放–1/8 截止；优先截止 Priority deadline 12/30；官网已上线 January 2027 Projects（含 Red-Teaming Multi-Agent / RSI multi-agent / Physical AI misalignment 等）；Mentor 窗已过；项目期 2027-01-31 至 05-23（远程，≥20h/周，4–5 人团队+导师）；Q&A 12/20 16:00 UTC、12/27 08:00 UTC",
    matchScore: 5,
    status: "开放中（今日开窗·优先截止12/30）",
    link: "https://prism-research.org/",
    note: "今天立刻打开 See Projects：优先勾 Renee Swaney「Red-Teaming Multi-Agent」/ Jiaming Cui「Co-Evolving Safeguards for RSI Multi-Agent」/ Benjamin Alt「Physical AI Misalignment」等对口题，手写动机+一页代码/评测证据并投出；同步 RSVP 12/20 Q&A，冲 12/30 优先截止。"
  },
  {
    title: "NDSS 2027 Workshop · LAST-X（LLM Assisted Security and Trust Exploration）【HotCRP 已开】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-15",
    deadlineLabel: "HotCRP lastx2027.hotcrp.com 确认 Submission deadline Wednesday Dec 16, 2026, 6:59:59 AM EST（=12/15 23:59 AoE ≈12/16 11:59 UTC；约1天）；通知约 2027-01-15/20；camera-ready 01/30；≤10 页 IEEE 双栏双盲",
    matchScore: 4,
    status: "开放中（约1天）",
    link: "https://www.ndss-symposium.org/ndss2027/submissions/cfp-last-x/",
    note: "LLM 辅助 fuzzing/代码分析/安全 agent——先冲完 STALA/Deep Field 后立刻注册 lastx2027.hotcrp.com，按 ≤10 页 IEEE 双栏匿名投出，勿拖到 12/15 当晚。"
  },
  {
    title: "SPAR（Supervised Program for Alignment Research）Spring 2027 · 学员关注",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C"],
    deadline: "2026-12-16 / 2027-01-13",
    deadlineLabel: "FAQ 确认 Mentor decisions December 14；学员申请 12/16 开放–1/13 截止（约1天开窗）；/projects 今日仍标题 Fall 2026（Spring 项目页待换）；EOI 可先填；Fellow 申请禁用 AI 代写",
    matchScore: 5,
    status: "关注中（学员明日12/16开窗）",
    link: "https://sparai.org/",
    note: "今天反复刷 /projects 等 Spring 2027 项目页上线；已填 EOI 则盯邮件；材料按 Security/Technical 赛道手写（禁用 AI 代写），明天 12/16 开窗当天投。"
  },
  {
    title: "MATS（ML Alignment Transparency & Security）Summer 2027 · 学员申请",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C", "D"],
    deadline: "2026-12-17",
    deadlineLabel: "官网确认 Summer 学员申请 12/17 开放（约2天）；项目期 2027-06-01 至 08-20（Berkeley/London，约12周，$19.2k stipend+$24k 算力+食宿）；含 Systems Security 等七轨；Autumn 2027 已宣布开放但学员窗未公布；Winter 已关；导师申请 Summer/Autumn 已开",
    matchScore: 5,
    status: "即将开窗（12/17·材料需提前准备）",
    link: "https://www.matsprogram.org/apply",
    note: "今天起起草 Stage 1：背景+两道长答（200–600 词）+两名推荐人联系方式，优先勾 Systems Security / Empirical；12/17 开窗当天提交，勿等截止。"
  },
  {
    title: "AIM Safety Fellowship · Cohort 1（Feb 2027）",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C", "D"],
    deadline: "2026-12-18",
    deadlineLabel: "申请至 12/18 23:59 KST（约3天）；决定 12/31；入职准备 1/20–31；项目期 2027-02-01 起 3 个月；首尔办公室优先，可远程；四轨：Defensive / Offensive / Physical AI / Frontier Safety；顶会录用可获 travel grant",
    matchScore: 5,
    status: "开放中（约3天）",
    link: "https://aim-fellowship-website.vercel.app/",
    note: "AIM Intelligence 首届付费 fellowship，轨含 Agent Defense/Fingerprinting/Physical AI。今天打开 /apply：准备 PDF 简历 + 研究经历/选题/动机四题短文，优先勾 Defensive 或 Offensive Security。"
  },
  {
    title: "CCF-INFORSEC 网络空间安全前沿创新论坛（深圳）",
    type: "论坛/演讲",
    tags: ["B", "C"],
    deadline: "2026-12-18 / 2026-12-19",
    deadlineLabel: "报名至 12/18；论坛 12/19 深圳塘朗城君璞酒店；主题「智能体时代安全研究的范式变革与前沿机遇」；学生注册费 400 元；报名入口 ccf.org.cn/inforsec2026；同日备选：YOCSEF合肥「AI科创生态下学术诚信」特别观点论坛（14:00–17:30，腾讯会议 644-118-581），对口度低于本条",
    matchScore: 5,
    status: "开放报名（约3天）",
    link: "https://ccf.org.cn/inforsec2026",
    note: "CCF 网安专委论坛，双轨「智能体赋能安全」+「智能体自身安全」。今天在 CCF 会议系统报名（学生档），列 3 个想认识的讲者/老师；若去不了深圳可改听同日合肥 YOCSEF/学术诚信专场或 CCF AIIIC 任奎 AI 原生攻防报告。"
  },
  {
    title: "'挑战杯'第二十届全国大学生课外学术科技作品竞赛（2027 届）",
    type: "竞赛",
    tags: ["A", "D"],
    deadline: "2026 年内校级选拔陆续启动（各校不同，通常 11 月前后），国赛在 2027 年",
    deadlineLabel: "多校校级选拔持续推进（南航申报书 12/8 已过、作品 12/17–18；中石油（北京）12/10 23:00 已过；交大机械种子 12/11 17:00 已过；首经贸院内 12/12 20:00 已过；山大未来技术学院种子 12/13 22:00 已过；上海海洋大学材料 12/13 18:00 已过；山东理工外国语学院 12/14 17:00 已过；西南石油经管至 12/15 17:00【今日】、石油与天然气工程学院院赛报名至 12/15；立信约 12/16；华东师大校团委汇总至 12/21、院系因院而异（药学院 12/17 17:00、传播 12/16、经管约 12/16）；山东大学青岛研究院材料至 12/18；信阳师院至 12/18；东北大学秦皇岛至 12/20；合肥工大 12/28；上海大学机自学院材料至 2027-01-13；南京工程学院院赛材料至 2027-01-15；上海第二工业大学至 2027-01-04；清华第45届校赛报名已开（未央书院 11/28 通知，院系截止因院而异）；深技大 AI 校复赛材料 12/7 已过）",
    matchScore: 5,
    status: "校级选拔阶段（因校而异）",
    link: "https://www.tiaozhanbei.net/timing",
    note: "你是上一届全国唯一冠军：今天立刻问学院团委第二十届校内选拔截止日与申报书模板；若在西南石油经管/石工盯今晚 17:00；若在华东师大先交本院系节点，再跟校团委 12/21 汇总；若在上海大学机自盯 1/13。"
  },
  {
    title: "Agents in the Wild @ ICLR 2027（第四届 · Safety/Security）【已录取】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-14 / 2027-02-01",
    deadlineLabel: "ICLR 已于 12/7 录取；投稿 12/14 AoE 已开放–2/1 AoE 截止（约48天）；通知 2/26；camera-ready 3/25；会期 2027-04-29/30 旧金山；OpenReview 入口待公布；非 archival；邀请讲者含 Bengio / Dawn Song 等",
    matchScore: 5,
    status: "开放中（CFP 已开）",
    link: "https://agentwild-workshop.github.io/iclr2027/",
    note: "方向直打 agent safety/security/RSI/评测完整性。今天按 ICLR 模板起草 Regular(≤9页)或 Short(≤4页) 匿名稿并建好 OpenReview；盯官网 Submission Portal，开窗后尽快投，勿等 2/1。"
  },
  {
    title: "NDSS 2027 Workshop · SafeOSE（Security, Privacy, and Trust in Open-Source Ecosystems）【已截止】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-13",
    deadlineLabel: "HotCRP Past：Submission deadline Sunday Dec 13, 2026, 11:59:59 PM AoE（≈12/14 11:59 UTC 已过）；通知 2027-01-27；camera-ready 02/08；会期 2027-03-22 首尔；HotCRP：safeose27.hotcrp.com",
    matchScore: 5,
    status: "已截止（过期未满7天·留主列表）",
    link: "https://safe-ose.github.io/cfp.html",
    note: "投稿窗已关。若已投：记下 1/27 通知日并准备 camera-ready；未投则改打今日仍开的 STALA/LAST-X，并把 MCP/A2A 权限边界材料改写成 Agents in the Wild 短文。"
  },
  {
    title: "Apart Research · Agent Attribution Hackathon【已截止】",
    type: "黑客松/演讲",
    tags: ["B", "C"],
    deadline: "2026-12-11 至 2026-12-13",
    deadlineLabel: "活动 12/11–13 已结束；提交截止 12/13 23:59 AoE（≈12/14 11:59 UTC 已过）；官网 /sprints 暂无下一正式 sprint 开放报名；Iberia 本地节点约 1/29–31（Lisbon/Madrid/Barcelona，Luma 需审批）仍 watch",
    matchScore: 5,
    status: "已截止（过期未满7天·留主列表）",
    link: "https://apartresearch.com/sprints/agent-attribution-2026",
    note: "提交窗已关。若已交：盯评审与 Apart Fellowship 邀请邮件；未交则改打 PRISM/SPAR/MATS 近窗，并把 Collect/Simulate/Attribute 草稿改写成 Agents in the Wild 短文；Iberia 节点待官网正式 sprint 页再报名。"
  },
  {
    title: "SafeVoiceAgents @ ICLR 2027（Voice Agent Safety）【已录取】",
    type: "会议 Workshop",
    tags: ["A", "B"],
    deadline: "2027-01-25",
    deadlineLabel: "ICLR 已录取；CFP 已发；暂定截稿 1/25（日期暂定，以官网最终表为准）；通知 2/24；camera-ready 3/26；OpenReview 即将开放；Full ≤8 页 / Tiny ≤4 页，非 archival",
    matchScore: 4,
    status: "开放中（CFP 已发·OR 即将开）",
    link: "https://safevoiceagents.com/call-for-papers",
    note: "主题含 voice-driven multimodal/embodied agents 的安全与指令误听/越权——可把具身/多模态安全负结果压成 Tiny(≤4页)。今天建 OpenReview 档案并订阅官网 OR 链接；若更偏纯 agent security 优先冲 Agents in the Wild。"
  },
  {
    title: "SAFE-SEARCH @ ECIR 2027（Conversational/Agent Search Safety）",
    type: "会议 Workshop",
    tags: ["A", "B"],
    deadline: "2027-01-15",
    deadlineLabel: "投稿已开；截稿 1/15 AoE（约31天）；通知 2/23；camera-ready 3/9；会期 2027-03-25 南安普顿（ECIR）；OpenReview 提交；短文 5–9 页 / 全文 10–15 页",
    matchScore: 3,
    status: "开放中（约31天）",
    link: "https://safe-search-workshop.github.io/ecir-2027/",
    note: "对口度低于 NDSS/HotSoS/Agents-in-Wild，适合把 agent 检索/工具调用安全或 faithfulness 负结果改写成短文。本周先在 OpenReview 建档，有余力再写，勿挤占 STALA/Deep Field/PRISM 时间。"
  },
  {
    title: "BlueDot Impact · Technical AI Safety Course（下一期 cohort）",
    type: "演讲/论坛",
    tags: ["A", "B", "C"],
    deadline: "2026-12-27 / 2027-01-10 / 2027-01-17",
    deadlineLabel: "part-time（约 12/7–1/17）申请窗 11/29 AoE 已过；intensive 12/14–19 申请至 12/6 已过；下一窗 intensive 1/4–9 申请至 12/27；part-time 1/18–2/28 申请至 1/10；新增 intensive 1/25–30 申请至 1/17；免费；需具备 LLM 训练/微调基础",
    matchScore: 5,
    status: "开放中（下一 intensive 至12/27）",
    link: "https://bluedot.org/courses/technical-ai-safety",
    note: "12/14–19 intensive 申请窗已关。今天改投 1/4–9 intensive（至 12/27）并同步申 Technical AI Safety Project Sprint（至 12/27）；若赶不上可改投 1/25–30 intensive（至 1/17）。"
  },
  {
    title: "BlueDot Impact · Technical AI Safety Project Sprint",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C"],
    deadline: "2026-12-27",
    deadlineLabel: "申请至 12/27 23:59 AoE（约12天）；项目期 2027-01-04 至 02-07（5 周 part-time，约 25h）；优先录取 Technical AI Safety 课程毕业生；可申请 Rapid Grants 算力",
    matchScore: 5,
    status: "开放中（约12天）",
    link: "https://bluedot.org/courses/technical-ai-safety-project",
    note: "把 agent 安全/评测想法做成可公开小项目。今天同步申 1/4–9 Technical AI Safety intensive（至 12/27），并准备 1 页项目设想（问题/方法/可交付物），12/27 前投本 sprint。"
  },
  {
    title: "WASST 2027 · Security, Safety, and Trust for Agents on the Web（The Web Conference）",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2027-01-04",
    deadlineLabel: "OpenReview due 2027-01-04 00:00 UTC（约20天；OR id：ACM.org/TheWebConf/2027/Workshop/WASST/-/Submission 已确认开放）；通知 02/01；终稿 02/16；会期 05/10–11 都柏林（WWW 2027）；支持 archival(≤8/4页) 与 non-archival(≤8页) 双轨",
    matchScore: 5,
    status: "开放中（约20天）",
    link: "https://www-agent-sec.github.io/",
    note: "WWW 附属、主题覆盖 web agent 的 prompt injection/工具链/MCP/归因。今天建 OpenReview 档案并选定 archival 或 non-archival；把 agent 攻防/评测草稿按 ACM sigconf 匿名化，1/4 00:00 UTC 前投出。"
  },
  {
    title: "HotSoS 2027 · Hot Topics in the Science of Security（NSA）",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2027-01-17",
    deadlineLabel: "Workshop Papers 截止 1/17（OR due ≈01/18 05:59 UTC；约33天）；通知 02/26；线上会期 2027-04-13–15；≤4 页双盲短文；OpenReview：HotSoS.org/2027/Symposium",
    matchScore: 5,
    status: "开放中（约33天）",
    link: "https://www.sos-vo.org/news/call-papers-hotsos-2027",
    note: "NSA 赞助的 Science of Security 论坛，主题含 LLM/SI-agent 攻防、沙箱/权限——与 TOPOSHIELD 高度重合且线上易参加。今天建 OpenReview 档案，把评测/负结果压成 ≤4 页匿名短文，1/17 前投出。"
  },
  {
    title: "ICML 2027",
    type: "顶会",
    tags: ["A", "D"],
    deadline: "2027-01-14 / 2027-01-22",
    deadlineLabel: "提交系统 1/8 开放；摘要 1/14 AoE；正文 1/22 AoE；一阶段拒稿 2/23；最终通知 5/3；会期 2027-08-02–04（Workshop 8/5–6）；Financial Aid 尚未开放",
    matchScore: 5,
    status: "开放中（距摘要约30天；官网已公布 Dates）",
    link: "https://icml.cc/Conferences/2027/Dates",
    note: "官网已锁定摘要/正文节点。把 reasoning/安全方向下一篇主会目标对准 ICML；本周列可投稿工作清单，并在 1/8 前提前建好 OpenReview 账号。"
  },

  // ---- 实验室实习 ----
  {
    title: "微软亚洲研究院（MSRA）Research Intern in AI Safety（Societal AI Group）",
    type: "实验室实习",
    tags: ["C", "D"],
    deadline: "滚动招募，无固定截止",
    deadlineLabel: "2026-10-20 新帖；北京；本科可申；需导师书面同意 + ≥3 个月",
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
    deadlineLabel: "常年开放，建议尽快投递",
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
    deadlineLabel: "常年开放；详情页需带 ?mode=campus；安全岗仍开（本科优秀可申）；另有飞书「Agent安全算法实习生」+ 官网「AI Agent安全实习生」（岗位 ID 7707582570679339307，2026-11-18）滚动岗；另有「AI 安全研究实习生·安全工具集」偏硕博",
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
    deadlineLabel: "应届生面向 2026.9–2027.8 毕业；实习面向 2027.9 及以后毕业在读；「大模型安全与对齐研究实习生」对口岗仍见（北京/上海，≥3 个月；第三方 12/14 仍列在招）",
    matchScore: 5,
    status: "开放中",
    link: "https://seed.bytedance.com/zh/seedearlycareer",
    note: "官网含基础大模型/RL/reasoning/multi-agent/具身；对口岗 https://jobs.bytedance.com/campus/position/7696062042885687557/detail（Agent 可控/红队/监控）。本周按毕业年份选通道投递，优先搜投「大模型安全与对齐」，邮件 seedcampus@bytedance.com 备询。"
  },
];
