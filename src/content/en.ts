import type { PortfolioContent } from "./types";

export const enContent: PortfolioContent = {
  locale: "en",
  htmlLang: "en",
  meta: {
    title: "Yangyang Gao — AI Product Manager Portfolio",
    description:
      "Portfolio of Yangyang Gao, AI Product Manager focusing on multi-agent engineering workflows, deep research systems, and graph contrastive learning under label scarcity.",
    brandName: "YANGYANG GAO",
    resumeUrl: "/resume/Yangyang-Gao-Resume.pdf",
    resumeLabel: "Resume PDF",
  },
  nav: {
    items: [
      { id: "work", label: "Work", href: "/#work" },
      { id: "research", label: "Research", href: "/#research" },
      { id: "about", label: "About", href: "/#about" },
    ],
    resumeLabel: "Resume PDF",
    menuOpenLabel: "Open navigation menu",
    menuCloseLabel: "Close navigation menu",
    languageAriaLabel: "Switch language",
  },
  hero: {
    eyebrow: "AI PRODUCT MANAGER · BUILDER",
    headline:
      "Turning frontier Agent capabilities into calm, dependable human–AI collaboration.",
    paragraphs: [
      "M.S. candidate in Network & Information Security at Sun Yat-sen University, focused on AI Agent orchestration, long-horizon research workflows, and practical human–AI boundaries.",
      "From auditable approval loops in developer tooling to checkpointed deep research assistants with citation verification, I validate product hypotheses in code—balancing quality, latency, and human control.",
      "Alongside hands-on building, I conduct research on graph contrastive learning under label scarcity, bridging rigorous analytical attribution with 0-to-1 product execution.",
    ],
    signature: "Yangyang Gao",
    roleLabel: "AI PRODUCT MANAGER · BUILDER · SYSU",
    primaryCta: "Selected Work ↓",
    secondaryCta: "Download Resume PDF",
    figureCaption: "00 / PHOTOGRAPH BY YANGYANG GAO",
    heroImageAlt: "Original waterfall landscape photograph by Yangyang Gao",
  },
  workSection: {
    eyebrow: "SELECTED WORK",
    heading: "Selected Work",
    items: [
      {
        index: "01",
        slug: "devflow-ai",
        title: "DevFlow AI",
        subtitle: "Multi-Agent Engineering Collaboration Assistant",
        tagline:
          "Connects GitHub Issues, PRs, CI logs, and repository docs into a Planner–Orchestrator–Observer workflow with ActionDraft human approval and AuditLog traceability.",
        tags: [
          "Multi-Agent",
          "LangChain",
          "Milvus + BM25 Hybrid RAG",
          "RAGAS",
          "FastAPI",
          "Next.js",
        ],
        ctaLabel: "Read Case Study →",
        previewCaption: "SCHEMATIC 01 — MULTI-AGENT APPROVAL PIPELINE",
      },
      {
        index: "02",
        slug: "deep-research-agent",
        title: "Deep Research Agent",
        subtitle: "Automated Deep Research Assistant · Open Source",
        tagline:
          "Orchestrates topic decomposition, multi-source retrieval, SQLite checkpoint recovery, and citation faithfulness evaluation with real-time FastAPI SSE streaming.",
        tags: [
          "LangGraph",
          "DeepSeek",
          "Pydantic",
          "SQLite Checkpoints",
          "FastAPI SSE",
          "Citation Eval",
        ],
        ctaLabel: "Read Case Study →",
        previewCaption: "SCHEMATIC 02 — RESUMABLE RESEARCH STATE GRAPH",
      },
      {
        index: "03",
        slug: "vinyl-typewriter",
        title: "Vinyl Typewriter",
        subtitle: "Dual-Mode AI Audio-Visual Web App · Live Demo",
        tagline:
          "Pairs a tactile vinyl-pressing typewriter with a 3D night-valley piano room, separating zero-latency client synthesis from on-demand server AI with production security guardrails.",
        tags: [
          "Next.js",
          "Web Audio API",
          "Three.js",
          "DeepSeek",
          "Tavily",
          "Canvas",
        ],
        ctaLabel: "Read Case Study →",
        demoHost: "vinyl-typewriter.netlify.app",
        demoCtaLabel: "Live Demo ↗",
        previewImage: "/photos/vinyl-typewriter-demo.webp",
        previewImageAlt: "Vinyl Typewriter 3D night-valley piano room live demo screenshot",
        previewCaption: "LIVE DEMO — 3D NIGHT-VALLEY PIANO ROOM",
      },
    ],
  },
  researchSection: {
    eyebrow: "RESEARCH · MANUSCRIPT / PREPRINT",
    statusNote:
      "Full manuscript is not yet public. Below is a concise product-facing overview and key experimental results.",
    title:
      "Contrastive Graph Learning for Intrusion Detection on Attack Graphs under Label Scarcity",
    subtitle: "攻击图标签稀缺场景下的入侵检测对比图学习（PACT）",
    pillars: [
      {
        index: "01",
        label: "Problem Framing",
        description:
          "Security intrusion labels are costly to annotate and quickly become stale as attacks evolve. Existing GNN detectors on fixed attack graphs rely on fully supervised training, leaving abundant unlabeled data unused.",
      },
      {
        index: "02",
        label: "Method Innovation",
        description:
          "Introduces PACT (Privilege-centric Attack-graph Contrastive Training), leveraging stable privilege-node correspondence across fixed attack-graph templates to build topology-preserving feature-masked views and jointly optimize classification, SupCon, and NT-Xent—removing the contrastive branch at inference for zero extra latency.",
      },
      {
        index: "03",
        label: "Rigorous Attribution",
        description:
          "Evaluated on Synthetic-AG and CICIDS17-Mapped (1%–20% labeled ratios) and under Gaussian noise, PACT-GAT consistently outperforms supervised baselines (at 1% labels on Synthetic-AG: Macro-F1 0.528 → 0.605, ROC-AUC 0.657 → 0.849, FNR 0.497 → 0.204); ablations attribute primary gains to SupCon, with conditional contributions from NT-Xent and feature masking.",
      },
    ],
    metrics: [
      {
        label: "Macro-F1",
        baseline: "0.528",
        improved: "0.605",
        note: "Synthetic-AG · 1% labeled ratio (+0.077)",
      },
      {
        label: "ROC-AUC",
        baseline: "0.657",
        improved: "0.849",
        note: "Synthetic-AG · 1% labeled ratio (+0.192)",
      },
      {
        label: "FNR",
        baseline: "0.497",
        improved: "0.204",
        note: "Synthetic-AG · 1% labeled ratio · lower is better (-59%)",
      },
    ],
    figureCaption:
      "FIG 01 — PACT TWO-STAGE CONTRASTIVE GRAPH LEARNING & ZERO-OVERHEAD INFERENCE",
    stageLabels: {
      stageOne:
        "STAGE 01 · TRAINING (FIXED ATTACK GRAPH + FEATURE MASKING + SUPCON/NT-XENT)",
      stageTwo:
        "STAGE 02 · INFERENCE (CONTRASTIVE BRANCH REMOVED · ZERO EXTRA OVERHEAD)",
    },
  },
  aboutSection: {
    eyebrow: "ABOUT & CONTACT",
    heading: "About & Contact",
    educationTitle: "Education",
    education: [
      {
        period: "2025.09 – 2028.06 (Expected)",
        institution: "Sun Yat-sen University · School of Computer Science",
        degree: "M.S. in Network & Information Security",
        detail:
          "Focusing on AI Agent productization and graph contrastive learning under label scarcity.",
      },
      {
        period: "2021.09 – 2025.06",
        institution:
          "Sun Yat-sen University · School of Cyber Science and Technology",
        degree: "B.Eng. in Cyberspace Security",
        detail: "Ranked 3 / 89 (Top 3.4%), GPA 4.139 / 5.0.",
      },
    ],
    honorsTitle: "Honors & Credentials",
    honors: [
      "National Scholarship",
      "Sun Yat-sen University First-Class Scholarship (2021–2022)",
      "Sun Yat-sen University Second-Class Scholarship (2022–2023)",
      "CET-4 586 · CET-6 473 (Proficient in English technical papers & docs)",
    ],
    capabilitiesTitle: "Core Capabilities",
    capabilities: [
      {
        index: "01",
        title: "AI Product & Agent Orchestration",
        items: [
          "Task decomposition & multi-agent workflow architecture",
          "Human-in-the-loop approval & auditability design",
          "Retrieval faithfulness (RAGAS) & citation evaluation",
        ],
      },
      {
        index: "02",
        title: "0-to-1 Prototyping & Engineering",
        items: [
          "Python, FastAPI, SSE streaming & SQLite checkpoint recovery",
          "LangGraph / LangChain & Pydantic schema validation",
          "Full-stack delivery with Next.js / Vue 3 & open-source release",
        ],
      },
      {
        index: "03",
        title: "Research Rigor & Attribution",
        items: [
          "Contrastive modeling under label scarcity & controlled ablations",
          "Product trade-off framing (quality vs. latency vs. control)",
          "Bilingual technical storytelling & structured case studies",
        ],
      },
    ],
    visualNotes: {
      eyebrow: "VISUAL NOTES · PHOTOGRAPHY",
      description: "Training observation and compositional restraint through the lens.",
      prevLabel: "Previous photograph",
      nextLabel: "Next photograph",
      closeLabel: "Close preview",
      photos: [
        {
          id: "guangzhou-night",
          index: "01",
          src: "/photos/01-guangzhou-night.webp",
          caption: "01 / PEARL RIVER NIGHT · GUANGZHOU",
          alt: "Night skyline photograph along the Pearl River in Guangzhou",
        },
        {
          id: "dusk-islet",
          index: "02",
          src: "/photos/02-dusk-islet.webp",
          caption: "02 / DUSK ISLET · TWILIGHT",
          alt: "Minimalist dusk photograph of an islet on calm water",
        },
        {
          id: "lone-ferry",
          index: "03",
          src: "/photos/03-lone-ferry.webp",
          caption: "03 / LONE FERRY · SOLITUDE",
          alt: "Quiet waterscape photograph featuring a lone ferry",
        },
        {
          id: "autumn-cypress",
          index: "04",
          src: "/photos/04-autumn-cypress.webp",
          caption: "04 / AUTUMN CYPRESS · AUTUMN",
          alt: "Autumn cypress trees reflected on still water",
        },
      ],
    },
    contactEyebrow: "CONTACT · DIRECT ACCESS",
    contact: {
      resumeLabel: "Resume PDF",
      resumeAction: "Preview / Download ↗",
      githubLabel: "GitHub",
      githubHandle: "github.com/Colofuluang",
      emailLabel: "Email",
      emailAddress: "gaoyy23@mail2.sysu.edu.cn",
      copyHint: "Click to copy",
      copiedToast: "Copied to clipboard",
      phoneLabel: "Phone",
      revealPhoneCta: "Reveal Phone",
      callPhoneCta: "Call",
    },
  },
  footer: {
    copyright: "© 2026 Yangyang Gao · SYSU",
    backToTop: "Back to Top ↑",
  },
};
