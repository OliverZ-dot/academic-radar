// 机会数据源。每日自动化更新于 2026-12-12：基于 12/11 分支；STALA HotCRP 确认延期至 12/13 AoE（Deadline Dec 14 06:59 EST；NDSS 官页仍写 12/11，以 HotCRP 为准）；紧迫节点刷新（Attribution 进行中至 12/13；首经贸挑战杯种子今日 20:00；SafeOSE 约1天；Deep Field/PRISM/Agents-in-Wild 12/14；LAST-X 12/15；SPAR 学员 12/16；MATS 12/17；AIM/CCF-INFORSEC 12/18）；Threat Intel/DataCon 未满7天暂留（约明日可归档）；SPAR /projects 仍 Fall 2026；YOCSEF 12 月无强 AI 安全专场（仍优先 CCF-INFORSEC）；AISB London 需 7+ 年安全经验→watch only；主列表 25 条。
// tags: A=学术产出 B=公开曝光 C=资源网络 D=履历里程碑
const LAST_UPDATED = "2026-12-12";

const OPPORTUNITIES = [
  // ---- 今日最紧迫 / 近窗 ----
  {
    title: "Apart Research · Agent Attribution Hackathon",
    type: "黑客松/演讲",
    tags: ["B", "C"],
    deadline: "2026-12-11 至 2026-12-13",
    deadlineLabel: "【进行中】12/11–13 线上（提交截止 12/13 23:59 AoE ≈12/14 11:59 UTC；hub 含 Tel Aviv / London / Melbourne / Cape Town / Barcelona / Mexico / Türkiye 等）",
    matchScore: 5,
    status: "进行中（提交至12/13 AoE）",
    link: "https://apartresearch.com/sprints/agent-attribution-2026",
    note: "区分 rogue agent vs 人控 agent 的归因/检测，奖金池 $10k。今天立刻完成组队与 Collect/Simulate/Attribute 一轨方法提纲，周日 12/13 AoE 前提交报告+代码+一页卡片。"
  },
  {
    title: "NDSS 2027 Workshop · STALA（Security Testing and Assurance for LLMs and Agents）【HotCRP延期】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-13",
    deadlineLabel: "HotCRP deadlines 确认延期：Submission deadline Monday Dec 14, 2026, 6:59:59 AM EST（=12/13 23:59 AoE ≈12/14 11:59 UTC；约1–2天）；NDSS 官页仍写 12/11，以 HotCRP 为准；通知 2027-02-01；camera-ready 02/19；会期 2027-03-22 首尔；HotCRP：stala27.hotcrp.com",
    matchScore: 5,
    status: "开放中（HotCRP延期至12/13·约1–2天）",
    link: "https://www.ndss-symposium.org/ndss2027/submissions/cfp-stala/",
    note: "今日关键变化：HotCRP 把截止从 12/11 AoE 延到 12/13 AoE。立刻在 stala27.hotcrp.com 选定 full(≤8页)或 short(≤4页) 匿名稿，把 TOPOSHIELD/评测工作改写成威胁模型+实验证据，按延期窗口投出。"
  },
  {
    title: "NDSS 2027 Workshop · SafeOSE（Security, Privacy, and Trust in Open-Source Ecosystems）【延期】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-13",
    deadlineLabel: "HotCRP/workshop 站确认延至 12/13 23:59 AoE（约1–2天；≈12/14 11:59 UTC；NDSS 官页已同步 12/13；open:true）；通知 2027-01-27；camera-ready 02/08；会期 2027-03-22 首尔；HotCRP：safeose27.hotcrp.com；≤8 页双盲",
    matchScore: 5,
    status: "开放中（延期至12/13·约1–2天）",
    link: "https://safe-ose.github.io/cfp.html",
    note: "主题含开源 AI/agent 生态、MCP/A2A、身份与委托——与 TOPOSHIELD 高度重合。今天注册 HotCRP，把协议/供应链/权限边界工作改写成 ≤8 页匿名稿；与 STALA 同窗，优先先投更对口的一篇再改写另一篇。"
  },
  {
    title: "Apart Research · Threat Intelligence & Threat Modelling Hackathon（× SL5）",
    type: "黑客松/演讲",
    tags: ["B", "C"],
    deadline: "2026-12-04 至 2026-12-06",
    deadlineLabel: "活动 12/4–6 已结束；提交截止 12/6 AoE 已过（未满7天暂留；约 12/13 可归档）；线上为主；线下 hub：San Francisco SL5 + Bengaluru + Israel（Heron）；与 Security Level 5 合办",
    matchScore: 5,
    status: "已截止（未满7天暂留）",
    link: "https://apartresearch.com/sprints/threat-intelligence-threat-modelling-2026",
    note: "Threat Intel 窗已关。若已交：盯评审/Apart Fellowship 邀请邮件；未交则今天优先冲 STALA/SafeOSE（均约至 12/13 AoE）并完成 Agent Attribution 提交。"
  },
  {
    title: "DataCon2026 · 大数据安全分析竞赛（秋季赛）",
    type: "竞赛",
    tags: ["B", "C", "D"],
    deadline: "2026-12-06 / 2026-12-15",
    deadlineLabel: "报名窗已关；秋季赛 12/1 10:00–12/6 18:00 已收尾（未满7天暂留；约 12/13 可归档）；答辩约 12/14–15（第三方确认）；春季赛约 2027-04；赛道含 APT 日志分析智能体 / 漏洞环境复现 / GEO",
    matchScore: 5,
    status: "比赛已收尾（等答辩·未满7天暂留）",
    link: "https://www.datacon.org.cn/datacon2026",
    note: "若已晋级：本周末完成 12/14–15 答辩 PPT（问题/方法/结果/局限各 1 页）并演练 5 分钟口述；未参赛则改打挑战杯校选与 Apart Attribution。"
  },
  {
    title: "BlueDot Impact · Deep Field Fellowship（SF 全职）【申请已开】",
    type: "导师匹配 Mentorship",
    tags: ["B", "C", "D"],
    deadline: "2026-12-14",
    deadlineLabel: "官网确认申请已开：2/1–3/26 轮截止 12/14（约2天）；其后 3/8–4/30 至 1/24、4/12–6/4 至 2/28；旧金山全职 8 周；机票/住宿/餐饮覆盖，符合签证规则可有 $10k 津贴；本科可申；书面申请+3 分钟视频",
    matchScore: 5,
    status: "开放中（约2天）",
    link: "https://bluedot.org/programs/deep-field",
    note: "申请已开窗。今天选定 2/1–3/26 轮并起草三道手写短答（约 300/300/150 词，禁用 AI）+3 分钟视频提纲；确认能全职赴 SF 八周后于 12/14 前提交。"
  },
  {
    title: "Agents in the Wild @ ICLR 2027（第四届 · Safety/Security）【已录取】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-14 / 2027-02-01",
    deadlineLabel: "ICLR 已于 12/7 录取本 workshop；投稿 12/14 AoE 开放–2/1 AoE 截止（约2天开窗；约51天截稿）；通知 2/26；camera-ready 3/25；会期 2027-04-29/30 旧金山；OpenReview 入口待公布；非 archival",
    matchScore: 5,
    status: "即将开窗（12/14·ICLR 已录取）",
    link: "https://agentwild-workshop.github.io/iclr2027/",
    note: "方向直打 agent safety/security/RSI/评测完整性，与 TOPOSHIELD 高度重合。今天起按 ICLR 模板起草 Regular(≤9页)或 Short(≤4页) 匿名稿，并建好 OpenReview；盯官网 Submission Portal，12/14 开窗后尽快投。"
  },
  {
    title: "PRISM AI Safety Research Fellowship 2027（Fellow EOI）",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C"],
    deadline: "2026-12-14 / 2027-01-08",
    deadlineLabel: "Fellow 申请 12/14 开放–1/8 截止（约2天开窗）；Mentor 窗 10/29–11/25 AoE 已过；Mentor 宣布/入职 12/7 已过；项目期 2027-01-31 至 05-23（远程，≥20h/周，4–5 人团队+导师）；另有 Q&A 12/20、12/27",
    matchScore: 5,
    status: "关注中（Fellow EOI 可先填；Mentor 已宣布）",
    link: "https://prism-research.org/",
    note: "本科生优先走 Fellow：今天在官网点 Express Interest as Fellow，并刷 /mentors 与 /projects 看已宣布的导师项目；材料准备一页研究方向（agent security/eval）+可复用代码证据；预约 12/20 Q&A，等 12/14 开窗当天投。"
  },
  {
    title: "NDSS 2027 Workshop · LAST-X（LLM Assisted Security and Trust Exploration）【HotCRP 已开】",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2026-12-15",
    deadlineLabel: "官网投稿截止 12/15；HotCRP lastx2027.hotcrp.com 确认 open:true（约3–4天；≈12/16 11:59 UTC / 06:59 EST）；通知约 2027-01-15/20；camera-ready 01/30；≤10 页 IEEE 双栏双盲",
    matchScore: 4,
    status: "开放中（HotCRP 已开·约3–4天）",
    link: "https://www.ndss-symposium.org/ndss2027/submissions/cfp-last-x/",
    note: "LLM 辅助 fuzzing/代码分析/安全 agent——HotCRP 已开。先冲完 STALA/SafeOSE 后立刻注册 lastx2027.hotcrp.com，按 ≤10 页 IEEE 双栏匿名投出，勿拖到 12/15 当晚。"
  },
  {
    title: "SPAR（Supervised Program for Alignment Research）Spring 2027 · 学员关注",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C"],
    deadline: "2026-12-16 / 2027-01-13",
    deadlineLabel: "官网已锁定：学员申请 12/16 开放–1/13 截止（约4天开窗）；导师/机构申请窗 11/30 已关；导师决定 12/10 已发布；EOI 可先填；/projects 今日仍指向 Fall 2026，持续刷 Spring 项目页",
    matchScore: 5,
    status: "关注中（导师已决定·学员 12/16 开窗）",
    link: "https://sparai.org/",
    note: "导师决定日（12/10）已过：今天核验邮件与 /projects（仍是 Fall 2026 则继续刷）。立刻点 Express interest；材料按 Security/Technical 赛道手写（禁用 AI 代写），等 12/16 开窗当天投。"
  },
  {
    title: "MATS（ML Alignment Transparency & Security）Summer 2027 · 学员申请",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C", "D"],
    deadline: "2026-12-17",
    deadlineLabel: "官网确认 Summer 学员申请 12/17 开放（约5天）；项目期 2027-06-01 至 08-20（Berkeley/London，约12周，$19.2k stipend+$24k 算力+食宿）；含 Systems Security 等七轨；Autumn 2027 已宣布开放但学员窗未公布；Winter 已关；导师申请 Summer/Autumn 已开",
    matchScore: 5,
    status: "即将开窗（12/17·材料需提前准备）",
    link: "https://www.matsprogram.org/apply",
    note: "AI safety 顶级导师匹配（Anthropic/OpenAI/DeepMind/Redwood 等）。今天起起草 Stage 1：背景+两道长答（200–600 词）+两名推荐人联系方式，优先勾 Systems Security / Empirical；12/17 开窗当天提交，勿等截止。"
  },
  {
    title: "AIM Safety Fellowship · Cohort 1（Feb 2027）",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C", "D"],
    deadline: "2026-12-18",
    deadlineLabel: "申请至 12/18 23:59 KST（约6天）；决定 12/31；入职准备 1/20–31；项目期 2027-02-01 起 3 个月；首尔办公室优先，可远程；四轨：Defensive / Offensive / Physical AI / Frontier Safety；顶会录用可获 travel grant",
    matchScore: 5,
    status: "开放中（约6天）",
    link: "https://aim-fellowship-website.vercel.app/",
    note: "AIM Intelligence 首届付费 fellowship，轨含 Agent Defense/Fingerprinting/Physical AI——与 AI Security/具身高度重合。今天打开 /apply：准备 PDF 简历 + 研究经历/选题/动机四题短文，优先勾 Defensive 或 Offensive Security。"
  },
  {
    title: "CCF-INFORSEC 网络空间安全前沿创新论坛（深圳）",
    type: "论坛/演讲",
    tags: ["B", "C"],
    deadline: "2026-12-18 / 2026-12-19",
    deadlineLabel: "报名至 12/18；论坛 12/19 深圳塘朗城君璞酒店；主题「智能体时代安全研究的范式变革与前沿机遇」；学生注册费 400 元；报名入口 ccf.org.cn/inforsec2026；12/11 晚官方再发重要通知确认节点",
    matchScore: 5,
    status: "开放报名（约6天）",
    link: "https://ccf.org.cn/inforsec2026",
    note: "CCF 网安专委论坛，双轨「智能体赋能安全」+「智能体自身安全」——国内高密度刷脸机会。今天在 CCF 会议系统报名（学生档），列 3 个想认识的讲者/老师，到场后主动要名片并跟进一次 1 页研究介绍。"
  },
  {
    title: "'挑战杯'第二十届全国大学生课外学术科技作品竞赛（2027 届）",
    type: "竞赛",
    tags: ["A", "D"],
    deadline: "2026 年内校级选拔陆续启动（各校不同，通常 11 月前后），国赛在 2027 年",
    deadlineLabel: "多校校级选拔持续推进（南航申报书 12/8 已过、作品 12/17–18；中石油（北京）12/10 23:00 已过；交大机械种子 12/11 17:00 已过；首经贸院内至 12/12 20:00【今日】；山大未来技术学院种子至 12/13 22:00；上海海洋大学材料至 12/13 18:00；西南石油经管 12/15 17:00；立信约 12/16；华东师大校团委汇总至 12/21、院系因院而异（药学院 12/17 17:00、传播 12/16、经管约 12/16）；山东大学青岛研究院材料至 12/18；信阳师院至 12/18；东北大学秦皇岛至 12/20；合肥工大 12/28；上海大学机自学院材料至 2027-01-13；南京工程学院院赛材料至 2027-01-15；上海第二工业大学至 2027-01-04；清华第45届校赛报名已开（未央书院 11/28 通知，院系截止因院而异）；深技大 AI 校复赛材料 12/7 已过）",
    matchScore: 5,
    status: "校级选拔阶段（因校而异）",
    link: "https://www.tiaozhanbei.net/timing",
    note: "你是上一届全国唯一冠军：今天立刻问学院团委第二十届校内选拔截止日与申报书模板；若在首经贸盯今晚 20:00；若在山大未来技术学院盯 12/13 22:00；若在上海海洋大学盯 12/13 18:00；若在华东师大先交本院系节点，再跟校团委 12/21 汇总；若在上海大学机自盯 1/13。"
  },
  {
    title: "BlueDot Impact · Technical AI Safety Course（下一期 cohort）",
    type: "演讲/论坛",
    tags: ["A", "B", "C"],
    deadline: "2026-12-27 / 2027-01-10",
    deadlineLabel: "part-time（约 12/7–1/17）申请窗 11/29 AoE 已过；intensive 12/14–19 申请至 12/6 已过；下一窗 intensive 1/4–9 申请至 12/27；part-time 1/18–2/28 申请至 1/10；免费；需具备 LLM 训练/微调基础",
    matchScore: 5,
    status: "开放中（下一 intensive 至12/27）",
    link: "https://bluedot.org/courses/technical-ai-safety",
    note: "12/14–19 intensive 申请窗已关。今天改投 1/4–9 intensive（至 12/27）并同步申 Technical AI Safety Project Sprint（至 12/27）。"
  },
  {
    title: "BlueDot Impact · Technical AI Safety Project Sprint",
    type: "导师匹配 Mentorship",
    tags: ["A", "B", "C"],
    deadline: "2026-12-27",
    deadlineLabel: "申请至 12/27 23:59 AoE（约15天）；项目期 2027-01-04 至 02-07（5 周 part-time，约 25h）；优先录取 Technical AI Safety 课程毕业生；可申请 Rapid Grants 算力",
    matchScore: 5,
    status: "开放中（约15天）",
    link: "https://bluedot.org/courses/technical-ai-safety-project",
    note: "把 agent 安全/评测想法做成可公开小项目。今天同步申 1/4–9 Technical AI Safety intensive（至 12/27），并准备 1 页项目设想（问题/方法/可交付物），12/27 前投本 sprint。"
  },
  {
    title: "WASST 2027 · Security, Safety, and Trust for Agents on the Web（The Web Conference）",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2027-01-04",
    deadlineLabel: "OpenReview due 2027-01-04 00:00 UTC（约23天；OR id：ACM.org/TheWebConf/2027/Workshop/WASST/-/Submission 已确认开放）；通知 02/01；终稿 02/16；会期 05/10–11 都柏林（WWW 2027）；支持 archival(≤8/4页) 与 non-archival(≤8页) 双轨",
    matchScore: 5,
    status: "开放中（约23天）",
    link: "https://www-agent-sec.github.io/",
    note: "WWW 附属、主题覆盖 web agent 的 prompt injection/工具链/MCP/归因——与 Apart Attribution / SafeOSE 可前后衔接。今天建 OpenReview 档案并选定 archival 或 non-archival；把 agent 攻防/评测草稿按 ACM sigconf 匿名化，1/4 00:00 UTC 前投出。"
  },
  {
    title: "HotSoS 2027 · Hot Topics in the Science of Security（NSA）",
    type: "会议 Workshop",
    tags: ["A", "B", "C"],
    deadline: "2027-01-17",
    deadlineLabel: "Workshop Papers 截止 1/17（OR due ≈01/18 05:59 UTC；约36天）；通知 02/26；线上会期 2027-04-13–15；≤4 页双盲短文；OpenReview：HotSoS.org/2027/Symposium",
    matchScore: 5,
    status: "开放中（约36天）",
    link: "https://www.sos-vo.org/news/call-papers-hotsos-2027",
    note: "NSA 赞助的 Science of Security 论坛，主题含 LLM/SI-agent 攻防、沙箱/权限、多模态多智能体安全——与 TOPOSHIELD 高度重合且线上易参加。今天建 OpenReview 档案，把评测/负结果压成 ≤4 页匿名短文，1/17 前投出。"
  },
  {
    title: "ICML 2027",
    type: "顶会",
    tags: ["A", "D"],
    deadline: "2027-01-14 / 2027-01-22",
    deadlineLabel: "提交系统 1/8 开放；摘要 1/14 AoE；正文 1/22 AoE；一阶段拒稿 2/23；最终通知 5/3；会期 2027-08-02–04（Workshop 8/5–6）",
    matchScore: 5,
    status: "开放中（距摘要约33天；官网已公布 Dates）",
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
    deadlineLabel: "常年开放；详情页需带 ?mode=campus；安全岗仍开（本科优秀可申）；另有「Agent安全算法实习生」「AI Agent安全实习生」滚动岗；另有「AI 安全研究实习生·安全工具集」偏硕博",
    matchScore: 5,
    status: "开放中",
    link: "https://www.shlab.org.cn/joinus/detail/7677804403931728179?mode=campus",
    note: "安全岗直打 Agent Safety/Jailbreak/红队（须用 ?mode=campus 打开）。今天优先投安全/智能体攻防岗，并同步看飞书「Agent安全算法实习生」与官网 AI Agent 安全工程岗；邮件 comm@pjlab.org.cn，简历突出 AI Security/Agent 一作与可实习时长。"
  },
  {
    title: "字节跳动 Seed 大模型人才校招 / 研究实习（含安全对齐 · 具身 · Reasoning · Multi-Agent）",
    type: "实验室实习",
    tags: ["C", "D"],
    deadline: "滚动招募（2027 届校招 + 实习通道已开）",
    deadlineLabel: "应届生面向 2026.9–2027.8 毕业；实习面向 2027.9 及以后毕业在读；另有「大模型安全与对齐研究实习生」对口岗（北京/上海，≥3 个月）",
    matchScore: 5,
    status: "开放中",
    link: "https://seed.bytedance.com/zh/seedearlycareer",
    note: "官网含基础大模型/RL/reasoning/multi-agent/具身；对口岗 https://jobs.bytedance.com/campus/position/7696062042885687557/detail（Agent 可控/红队/监控）。本周按毕业年份选通道投递，优先搜投「大模型安全与对齐」，邮件 seedcampus@bytedance.com 备询。"
  },
];
