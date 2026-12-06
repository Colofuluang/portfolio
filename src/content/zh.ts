import type { PortfolioContent } from "./types";

export const zhContent: PortfolioContent = {
  locale: "zh",
  htmlLang: "zh-CN",
  meta: {
    title: "高洋洋 Yangyang Gao — AI 产品经理作品集",
    description:
      "高洋洋（Yangyang Gao）AI 产品经理个人作品集，聚焦多 Agent 研发协作、深度研究工作流与标签稀缺下的图对比学习研究。",
    brandName: "YANGYANG GAO",
    resumeUrl: "/resume/Yangyang-Gao-Resume.pdf",
    resumeLabel: "Resume PDF",
  },
  nav: {
    items: [
      { id: "work", label: "作品", href: "/#work" },
      { id: "research", label: "研究", href: "/#research" },
      { id: "about", label: "关于", href: "/#about" },
    ],
    resumeLabel: "Resume PDF",
    menuOpenLabel: "打开导航菜单",
    menuCloseLabel: "关闭导航菜单",
    languageAriaLabel: "切换语言",
  },
  hero: {
    eyebrow: "AI PRODUCT MANAGER · BUILDER",
    headline: "以克制的产品直觉，把前沿 Agent 能力落成可靠的人机协作体验。",
    paragraphs: [
      "中山大学网络与信息安全在读硕士，关注 AI Agent 编排、长程研究工作流与人机协同边界。比起追逐喧嚣的概念演示，我更在意模型能力在真实约束下如何稳定交付价值。",
      "从研发协作里的审批审计闭环，到支持断点恢复与引用核验的深度研究助手，我习惯直接用代码验证产品假设，在效果、延迟与人工可控性之间寻找清晰的工程权衡。",
      "同时在学术研究中探索标签稀缺下的图对比学习与严谨归因，希望将研究者的拆解深度与产品构建者的落地节奏结合在一起。",
    ],
    signature: "Yangyang Gao",
    roleLabel: "AI PRODUCT MANAGER · BUILDER · SYSU",
    primaryCta: "浏览作品 ↓",
    secondaryCta: "下载简历 PDF",
    figureCaption: "00 / PHOTOGRAPH BY YANGYANG GAO",
    heroImageAlt: "高洋洋原创瀑布风景摄影作品",
  },
  workSection: {
    eyebrow: "SELECTED WORK",
    heading: "精选项目",
    items: [
      {
        index: "01",
        slug: "devflow-ai",
        title: "DevFlow AI",
        subtitle: "多 Agent 研发协作助手",
        tagline:
          "面向 GitHub 研发场景，串联 Issue、PR、CI 日志与项目文档，通过 Planner–Orchestrator–Observer 协作与 ActionDraft 人工审批闭环，让自动化研发操作可核验、可审计。",
        tags: [
          "Multi-Agent",
          "LangChain",
          "Milvus + BM25 Hybrid RAG",
          "RAGAS",
          "FastAPI",
          "Next.js",
        ],
        ctaLabel: "阅读案例 →",
        previewCaption: "SCHEMATIC 01 — MULTI-AGENT APPROVAL PIPELINE",
      },
      {
        index: "02",
        slug: "deep-research-agent",
        title: "Deep Research Agent",
        subtitle: "自动化深度研究助手 · 开源项目",
        tagline:
          "将主题拆解、多源检索、SQLite 检查点中断恢复与引用忠实度评估编排为端到端研究工作流，配合 FastAPI SSE 实时推送，让长程调研可控、可续跑、可溯源。",
        tags: [
          "LangGraph",
          "DeepSeek",
          "Pydantic",
          "SQLite Checkpoints",
          "FastAPI SSE",
          "Citation Eval",
        ],
        ctaLabel: "阅读案例 →",
        previewCaption: "SCHEMATIC 02 — RESUMABLE RESEARCH STATE GRAPH",
      },
      {
        index: "03",
        slug: "vinyl-typewriter",
        title: "Vinyl Typewriter",
        subtitle: "情绪黑胶打字机 · 双模式 AI 视听交互应用",
        tagline:
          "融合「写字压黑胶」与「3D 夜谷琴房」的极简桌面视听产品，以纯前端零延迟热路径叠加服务端按需 AI 冷路径，在零卡顿手感、可控 Token 成本与上线级网安护栏之间达成平衡。",
        tags: [
          "Next.js",
          "Web Audio API",
          "Three.js",
          "DeepSeek",
          "Tavily",
          "Canvas",
        ],
        ctaLabel: "阅读案例 →",
        demoHost: "vinyl-typewriter.netlify.app",
        demoCtaLabel: "在线体验 ↗",
        previewImage: "/photos/vinyl-typewriter-demo.webp",
        previewImageAlt: "Vinyl Typewriter 3D 夜谷琴房实机演示截图",
        previewCaption: "LIVE DEMO — 3D NIGHT-VALLEY PIANO ROOM",
      },
    ],
  },
  researchSection: {
    eyebrow: "RESEARCH · MANUSCRIPT / PREPRINT",
    statusNote:
      "论文全文暂未公开，以下呈现面向产品与算法协作视角的精炼解读与核心实验指标。",
    title: "攻击图标签稀缺场景下的入侵检测对比图学习（PACT）",
    subtitle:
      "Contrastive Graph Learning for Intrusion Detection on Attack Graphs under Label Scarcity",
    pillars: [
      {
        index: "01",
        label: "问题洞察",
        description:
          "安全入侵检测标注昂贵且随攻击演化过时，现有固定攻击图 GNN 检测器依赖全监督训练，浪费了大量无标签数据。",
      },
      {
        index: "02",
        label: "方法创新",
        description:
          "提出 PACT（Privilege-centric Attack-graph Contrastive Training），利用固定攻击图模板跨样本的稳定特权节点对应关系，通过保留拓扑结构的特征掩码构造视图，联合优化分类损失、SupCon 监督对比与 NT-Xent 无监督对比——推理阶段移除对比分支，零额外延迟开销。",
      },
      {
        index: "03",
        label: "严谨归因",
        description:
          "在 Synthetic-AG 与 CICIDS17-Mapped（1%–20% 标签比例）及高斯噪声下验证，PACT-GAT 稳定优于监督基线；1% 标签下 Synthetic-AG 的 Macro-F1 由 0.528 升至 0.605、ROC-AUC 由 0.657 升至 0.849、FNR 由 0.497 降至 0.204；消融实验客观定位 SupCon 为主要驱动力，NT-Xent 与掩码提供条件性收益。",
      },
    ],
    metrics: [
      {
        label: "Macro-F1",
        baseline: "0.528",
        improved: "0.605",
        note: "Synthetic-AG · 1% 标签比例 (+0.077)",
      },
      {
        label: "ROC-AUC",
        baseline: "0.657",
        improved: "0.849",
        note: "Synthetic-AG · 1% 标签比例 (+0.192)",
      },
      {
        label: "FNR（漏报率）",
        baseline: "0.497",
        improved: "0.204",
        note: "Synthetic-AG · 1% 标签比例 · 越低越优 (-59%)",
      },
    ],
    figureCaption: "FIG 01 — PACT 训练与推理双阶段对比图学习框架",
    stageLabels: {
      stageOne: "STAGE 01 · 训练阶段（固定攻击图 + 特征掩码 + SupCon/NT-Xent 联合优化）",
      stageTwo: "STAGE 02 · 推理阶段（移除对比分支，零额外开销检测）",
    },
  },
  aboutSection: {
    eyebrow: "ABOUT & CONTACT",
    heading: "关于与联系",
    educationTitle: "教育背景",
    education: [
      {
        period: "2025.09 – 2028.06（预计）",
        institution: "中山大学 · 计算机学院",
        degree: "网络与信息安全 硕士",
        detail: "聚焦 AI Agent 系统落地与标签稀缺下的图对比学习研究。",
      },
      {
        period: "2021.09 – 2025.06",
        institution: "中山大学 · 网络空间安全学院",
        degree: "网络空间安全 本科",
        detail: "专业排名 3 / 89（前 3.4%），GPA 4.139 / 5.0。",
      },
    ],
    honorsTitle: "荣誉与资质",
    honors: [
      "国家奖学金",
      "中山大学一等奖学金（2021–2022）",
      "中山大学二等奖学金（2022–2023）",
      "CET-4 586 · CET-6 473（流畅阅读英文论文与技术文档）",
    ],
    capabilitiesTitle: "能力方向",
    capabilities: [
      {
        index: "01",
        title: "AI 产品设计与 Agent 编排",
        items: [
          "复杂任务拆解与多 Agent 协作流设计",
          "Human-in-the-loop 审批确认与审计闭环",
          "检索忠实度（RAGAS）与引用溯源评估",
        ],
      },
      {
        index: "02",
        title: "从 0 到 1 原型构建与工程落地",
        items: [
          "Python、FastAPI、SSE 流式交互与 SQLite 检查点恢复",
          "LangGraph / LangChain、Pydantic 结构化输出校验",
          "Next.js / Vue 3 独立全栈交付与开源维护",
        ],
      },
      {
        index: "03",
        title: "研究思维与数据归因",
        items: [
          "标签稀缺条件下的对比建模假设与消融实验设计",
          "面向业务指标的权衡分析（效果 vs 延迟 vs 可控性）",
          "中英双语技术文档与结构化案例叙事",
        ],
      },
    ],
    visualNotes: {
      eyebrow: "VISUAL NOTES · PHOTOGRAPHY",
      description: "用镜头训练观察力与构图克制。",
      prevLabel: "上一张照片",
      nextLabel: "下一张照片",
      closeLabel: "关闭预览",
      photos: [
        {
          id: "guangzhou-night",
          index: "01",
          src: "/photos/01-guangzhou-night.webp",
          caption: "01 / 珠江夜色 · GUANGZHOU",
          alt: "广州珠江夜景与城市天际线摄影作品",
        },
        {
          id: "dusk-islet",
          index: "02",
          src: "/photos/02-dusk-islet.webp",
          caption: "02 / 暮色孤岛 · TWILIGHT",
          alt: "暮色光影中的水面孤岛摄影作品",
        },
        {
          id: "lone-ferry",
          index: "03",
          src: "/photos/03-lone-ferry.webp",
          caption: "03 / 静水孤舟 · SOLITUDE",
          alt: "静谧水面上的孤舟极简构图摄影作品",
        },
        {
          id: "autumn-cypress",
          index: "04",
          src: "/photos/04-autumn-cypress.webp",
          caption: "04 / 秋杉倒影 · AUTUMN",
          alt: "秋日落羽杉与水面静谧倒影摄影作品",
        },
      ],
    },
    contactEyebrow: "CONTACT · DIRECT ACCESS",
    contact: {
      resumeLabel: "Resume PDF",
      resumeAction: "新标签页预览 / 下载 ↗",
      githubLabel: "GitHub",
      githubHandle: "github.com/Colofuluang",
      emailLabel: "Email",
      emailAddress: "gaoyy23@mail2.sysu.edu.cn",
      copyHint: "点击复制",
      copiedToast: "已复制到剪贴板",
      phoneLabel: "Phone",
      revealPhoneCta: "点击显示电话",
      callPhoneCta: "拨打",
    },
  },
  footer: {
    copyright: "© 2026 Yangyang Gao · SYSU",
    backToTop: "返回顶部 ↑",
  },
};
