import type { LocalizedCaseStudy } from "./types";

export const deepResearchCaseStudy: LocalizedCaseStudy = {
  zh: {
    slug: "deep-research-agent",
    index: "02",
    pageTitle: "Deep Research Agent — 自动化深度研究助手",
    title: "Deep Research Agent",
    subtitle: "支持双模式路由、SQLite 断点续跑与原文引用核验的深度研究工作流",
    summary:
      "基于 LangGraph、DeepSeek、Tavily、FastAPI SSE 与 Vue 3 构建的开源深度研究应用。将主题规划、多分支并发检索、来源筛选、中断恢复与结论引用抽查整合为透明可控的端到端研究体验。",
    meta: {
      roleLabel: "角色 Role",
      role: "独立产品设计与全栈开源作者",
      timelineLabel: "周期 Timeline",
      timeline: "2026.11（开源）",
      stackLabel: "核心栈 Stack",
      stack: "LangGraph · DeepSeek · Tavily · Pydantic · SQLite · FastAPI SSE · Vue 3",
      repoLabel: "开源仓库",
      repoPath: "/Colofuluang/deep-research-agent",
    },
    sections: {
      context: {
        number: "01",
        heading: "背景与痛点",
        paragraphs: [
          "面对一个陌生行业或技术主题，一次性问答往往流于表面，且容易编造并不存在的来源链接；而人工逐篇检索、去重、提炼与交叉核对又极其耗时。",
          "但在真实使用长程 Research Agent 时，用户很快会遇到三个致命体验断层：普通追问被误触发成重型调研、网络或模型超时导致几分钟的研究成果全部归零，以及最终报告里的引用编号无法证明原文真的支持该结论。",
        ],
        painPoints: [
          "意图错配：普通对话与深度调研混在一起，要么等待过久、要么消耗过多 API 额度。",
          "长程脆弱：多轮搜索与模型调用耗时数分钟，任何超时或刷新都会中断任务。",
          "引用黑盒：报告里标了 [1][2] 并不代表原文确实支撑该句结论，人工复核成本高。",
        ],
      },
      architecture: {
        number: "02",
        heading: "AI 介入逻辑与系统架构",
        paragraphs: [
          "深度研究天然是一个有向状态图 + 并发子图问题：先由模型将主题拆解为最少但充分的 1–5 个子任务（Pydantic 强校验），再通过 LangGraph Send 并发分发研究子图，在有界工具预算内自主决定搜索或抓取网页，随后筛选 Top-5 来源、重新编号并汇合撰写带引用的报告。",
          "工程层将执行恢复状态（SQLite Checkpoints）与面向用户的阶段成果（JSON / Markdown）彻底拆离，并由独立后台进程配合 FastAPI SSE 事件重放驱动 Vue 3 工作台，确保页面刷新或连接断开不影响后台研究。",
        ],
        figureCaption: "FIG 02 — DEEP RESEARCH AGENT 双模式路由、LANGGRAPH 并发子图与 SQLITE 检查点恢复架构",
      },
      decisions: {
        number: "03",
        heading: "关键产品决策与权衡",
        intro:
          "在个人独立交付这款开源产品时，所有设计权衡都围绕三个核心目标展开：不乱花用户的等待时间、中断后不白费已有进度、对引用可信度保持诚实。",
        tableHeaders: ["产品维度", "常规做法（痛点）", "最终产品取舍", "核心收益"],
        comparisonRows: [
          {
            dimension: "双模式路由",
            naiveApproach: "每条输入都触发完整联网调研，或完全分离聊天与调研",
            chosenDesign: "默认连续聊天；仅明确提出调研需求时才派发后台研究，并发上限 2 项、SSE 断开不取消",
            productImpact: "追问即刻响应，重型调研可后台运行、随时切换会话",
          },
          {
            dimension: "SQLite 断点续跑",
            naiveApproach: "全流程放内存，超时或重启只能重头再跑",
            chosenDesign: "checkpoints.sqlite 按 run_id + 文件锁记录节点状态；JSON/MD 独立存可读成果",
            productImpact: "网络或模型中断后精准从失败节点续跑，保留已完成分支",
          },
          {
            dimension: "结论原文引用核验",
            naiveApproach: "仅检查编号是否存在，或让模型自己改写再打分",
            chosenDesign: "抽查最多 3 条结论：模型只逐字选原文，程序提取编号并映射原来源输出支持度",
            productImpact: "明确区分流程完成与证据通过，诚实暴露抽查失败状态",
          },
          {
            dimension: "预算与降级策略",
            naiveApproach: "无上限 ReAct 循环，单页抓取失败即中断分支",
            chosenDesign: "1–5 子任务、最多 4 轮×2 次工具调用、分阶段超时与仅报告开 32K 输出；抓取失败降级摘要",
            productImpact: "成本与耗时上限可预测，单源异常不拖垮整份报告",
          },
        ],
        tradeoffs: [
          {
            index: "DECISION 01",
            title: "双模式路由：把追问与重型调研分层处理",
            tension: "用户既想在同一会话里围绕报告反复追问，又希望按需发起新一轮联网深挖。",
            alternative: "每次发消息都走完整研究图，或者做成一次性表单工具（不支持多轮上下文）。",
            decision: "在总图中区分普通聊天与调研触发：普通交流直接结合当前会话与已完成报告流式回复；仅当用户明确发起调研时，提交独立后台进程执行，同一会话多次调研独立存档互不覆盖。",
            rationale: "既保留了连贯的研究工作台心智，又避免了无谓的搜索延迟与额度浪费。",
          },
          {
            index: "DECISION 02",
            title: "SQLite 检查点续跑与双职责持久化",
            tension: "长程研究极易遭遇模型超时或服务重启，但直接拼接残缺文本会引入上下文污染。",
            alternative: "失败后让用户重新输入主题从零开始，或把半截流式文本硬拼继续生成。",
            decision: "用 checkpoints.sqlite 承载 LangGraph 执行态（配合 run.lock 防止 CLI 与网页并发写同一检查点），同时将各子任务与最终产物分别落盘为 JSON / Markdown；恢复时按原 run_id 重跑未完成节点，不拼接半截文字。",
            rationale: "实测可在进程中断甚至服务重启后无缝恢复至最终报告，显著提升长程任务的完成确定性。",
          },
          {
            index: "DECISION 03",
            title: "逐字抽取的引用忠实度核验（Honest Verification）",
            tension: "模型很容易给无来源观点随手加上 [1] 编号，甚至在自评时改写原句糊弄过去。",
            alternative: "只做正则编号存在性检查，或者把整篇报告直接丢给 LLM 打一个模糊总分。",
            decision: "报告生成后最多抽查 3 条关键结论：要求模型严格逐字选择报告原文，由程序提取引用编号并按 report_source_map 映射回原始材料，输出支持 / 部分支持 / 不支持与依据，并单独写入 evaluation.json。",
            rationale: "把流程 completed 与结论已被来源支持明确解耦；即使抽查阶段失败，也诚实记录 stage=extract, status=failed 供用户复核。",
          },
        ],
      },
      solution: {
        number: "04",
        heading: "方案展示与边界说明",
        highlightsTitle: "已验证的核心产品能力",
        highlights: [
          "端到端可观测工作台：Vue 3 前端订阅 FastAPI SSE（started / progress / text_delta / completed / error / job_status），支持 stream_seq 去重、刷新恢复与按研究编号续跑。",
          "来源去重与两阶段提炼：Tavily 搜索结果统一 URL 去重，正文为空或过短时平滑降级搜索摘要；各分支最多精选 5 条来源并重新编号，避免长报告引用混乱。",
          "报告与首页摘要解耦：仅报告节点申请 32K 输出并检测服务端截断；首页摘要在完整报告和抽查后凝练生成，摘要失败不影响完整报告交付。",
        ],
        boundariesTitle: "明确的能力边界与取舍",
        boundaries: [
          "网页提取仅检查正文是否为空或过短，不代表来源具备权威性；筛选阶段基于标题、链接与最多 800 字符片段，并非全文质量认证。",
          "单次抽查最多覆盖 3 条结论，来源支持某条结论不等于整篇报告或网页本身经过事实认证。",
          "当前采用本地单调度器 + 文件锁方案，面向个人学习与演示，尚未包含公网多租户认证与分布式任务隔离。",
        ],
      },
      reflection: {
        number: "05",
        heading: "复盘与演进方向",
        paragraphs: [
          "从零开源 Deep Research Agent 让我真正理解了长程 Agent 的产品体验本质上是状态管理与预期管理。相比一味堆高提示词技巧，把中断恢复、超时降级、进度事件重放和引用诚实度做扎实，才是用户愿意把真实调研任务交出去的前提。",
          "后续版本计划沿三个方向演进：",
        ],
        nextSteps: [
          "增加报告内引用编号点击定位与右侧来源原文对照预览，缩短人工复核路径。",
          "记录各阶段真实耗时与 Token 消耗，建立可量化的成本-质量评估面板。",
          "扩充离线回归与真实研究质量评测集，系统评估模型自主补搜决策的有效性。",
        ],
      },
    },
    navigation: {
      backToWork: "← 返回精选项目",
      backToHome: "← 返回首页",
      nextProjectLabel: "下一个案例",
      nextSlug: "vinyl-typewriter",
      nextTitle: "Vinyl Typewriter",
      nextIndex: "03",
    },
  },
  en: {
    slug: "deep-research-agent",
    index: "02",
    pageTitle: "Deep Research Agent — Automated Deep Research Assistant",
    title: "Deep Research Agent",
    subtitle: "Dual-Mode Routing, SQLite Checkpoint Recovery & Citation Verification",
    summary:
      "An open-source research workflow built with LangGraph, DeepSeek, Tavily, FastAPI SSE, and Vue 3—combining parallel subtask execution, durable checkpoint resumption, and verbatim quote-to-source verification.",
    meta: {
      roleLabel: "Role",
      role: "Independent Product Designer & Open-Source Author",
      timelineLabel: "Timeline",
      timeline: "Nov 2026 (Open Source)",
      stackLabel: "Stack",
      stack: "LangGraph · DeepSeek · Tavily · Pydantic · SQLite · FastAPI SSE · Vue 3",
      repoLabel: "Open Source",
      repoPath: "/Colofuluang/deep-research-agent",
    },
    sections: {
      context: {
        number: "01",
        heading: "Context & Problem",
        paragraphs: [
          "Researching an unfamiliar domain with one-shot LLM chat produces shallow summaries and fabricated citations, while manual multi-tab searching, deduplication, and cross-checking is painfully slow.",
          "Yet naive long-horizon research agents break down in three critical ways: casual follow-ups accidentally trigger expensive research runs, mid-flight timeouts wipe out minutes of work, and numbered citations offer no proof that cited pages actually support the claims.",
        ],
        painPoints: [
          "Intent mismatch between quick follow-up chat and multi-minute web research.",
          "Fragile long-running loops where network hiccups or page refreshes destroy progress.",
          "Opaque citations where [1] or [2] tags mask unsupported or paraphrased claims.",
        ],
      },
      architecture: {
        number: "02",
        heading: "Why AI & System Architecture",
        paragraphs: [
          "Deep research maps naturally to a stateful concurrent graph: DeepSeek decomposes a topic into 1–5 Pydantic-validated subtasks, LangGraph Send fans out parallel subgraphs with bounded tool loops (search + webpage fetch), each branch curates up to 5 sources and re-indexes citations, and a final pass synthesizes report.md, verifies key claims, and distills summary.md.",
          "Execution durability (checkpoints.sqlite) is decoupled from human-readable artifacts (JSON/Markdown), while an isolated worker streams replayable FastAPI SSE events to a Vue 3 workbench so closing the browser never cancels active research.",
        ],
        figureCaption: "FIG 02 — DEEP RESEARCH AGENT DUAL-MODE ROUTING, PARALLEL LANGGRAPH & SQLITE CHECKPOINT RECOVERY",
      },
      decisions: {
        number: "03",
        heading: "Key Decisions & Trade-offs",
        intro:
          "Every product decision centered on three user-facing guarantees: protect response time on casual turns, never waste completed research on failures, and stay honest about citation confidence.",
        tableHeaders: ["Dimension", "Naive Pattern", "Chosen Design", "Product Impact"],
        comparisonRows: [
          {
            dimension: "Dual-Mode Routing",
            naiveApproach: "Trigger full web research on every message, or split chat and research completely",
            chosenDesign: "Streamed chat by default; explicit research intent spawns background job (max 2 concurrent; SSE disconnect never cancels)",
            productImpact: "Instant follow-ups while heavy research runs safely in the background",
          },
          {
            dimension: "SQLite Checkpoints",
            naiveApproach: "Keep graph state in memory; restart from scratch on timeout",
            chosenDesign: "checkpoints.sqlite keyed by run_id with file locks; separate JSON/Markdown deliverables",
            productImpact: "Resumes cleanly from failed nodes even after server restarts",
          },
          {
            dimension: "Citation Verification",
            naiveApproach: "Check citation number syntax only, or ask LLM for a vague overall score",
            chosenDesign: "Sample up to 3 claims: LLM selects verbatim quotes, code extracts citation IDs and checks source support",
            productImpact: "Separates pipeline completion from factual support in evaluation.json",
          },
          {
            dimension: "Budgets & Degradation",
            naiveApproach: "Unbounded ReAct loops; abort branch on webpage fetch errors",
            chosenDesign: "1–5 subtasks, max 4x2 tool calls, tiered timeouts, 32K output reserved for reports; snippet fallback on fetch errors",
            productImpact: "Predictable latency/cost ceiling with resilient single-source degradation",
          },
        ],
        tradeoffs: [
          {
            index: "DECISION 01",
            title: "Dual-Mode Routing: Separating Follow-Up Chat from Deep Research",
            tension: "Users want conversational follow-ups on existing reports without paying multi-minute research latency on every turn.",
            alternative: "Run the full research pipeline on every prompt, or ship a one-shot form with no conversation context.",
            decision: "Route normal turns to streamed chat grounded in session history and completed reports; only explicit research intent spawns an isolated background job, saving each report independently without overwriting prior runs.",
            rationale: "Preserves a unified research workspace while keeping casual turns fast and affordable.",
          },
          {
            index: "DECISION 02",
            title: "SQLite Checkpoint Recovery & Dual-Role Persistence",
            tension: "Multi-branch web research frequently hits API timeouts, yet concatenating half-streamed text corrupts synthesis.",
            alternative: "Force users to re-submit topics from scratch after failures, or splice partial generations.",
            decision: "Persist LangGraph execution state in checkpoints.sqlite (guarded by run.lock against concurrent CLI/web writes) separately from JSON/Markdown artifacts; resume re-executes unfinished nodes cleanly by run_id.",
            rationale: "Verified end-to-end recovery across interruptions and process restarts without losing completed branches.",
          },
          {
            index: "DECISION 03",
            title: "Verbatim Quote Extraction & Honest Citation Evaluation",
            tension: "LLMs readily attach plausible-looking [1] markers to unsupported claims or paraphrase quotes during self-grading.",
            alternative: "Validate only that bracket numbers exist, or prompt an LLM for an unstructured confidence score.",
            decision: "Sample up to 3 conclusions: constrain the model to verbatim report excerpts, let deterministic code extract citation IDs via report_source_map, grade support (supported / partially / unsupported), and log extract failures honestly in evaluation.json.",
            rationale: "Makes clear that workflow status completed does not automatically certify every claim.",
          },
        ],
      },
      solution: {
        number: "04",
        heading: "Solution & Boundaries",
        highlightsTitle: "Verified Product Capabilities",
        highlights: [
          "Observable SSE workbench: Vue 3 subscribes to replayable FastAPI SSE events (started / progress / text_delta / completed / error / job_status) with stream_seq deduplication and one-click resume.",
          "Deduplication & two-stage curation: Deduplicates Tavily URLs, falls back to snippets when HTML extraction is empty/short, and curates up to 5 sources per branch with clean re-indexing.",
          "Decoupled report & executive summary: Allocates 32K output tokens exclusively to final report synthesis with truncation detection, while summary failures never block full report delivery.",
        ],
        boundariesTitle: "Explicit System Boundaries",
        boundaries: [
          "Webpage checks validate non-empty length rather than editorial authority; source curation inspects 800-character snippets rather than full documents.",
          "Citation evaluation samples up to 3 conclusions—supporting evidence for sampled claims does not certify the entire report or source.",
          "Single-worker local scheduler with file locks is scoped for local learning and demos rather than multi-tenant public deployment.",
        ],
      },
      reflection: {
        number: "05",
        heading: "Reflection & Next Steps",
        paragraphs: [
          "Shipping Deep Research Agent end to end taught me that long-horizon AI UX is fundamentally about state durability and calibrated trust. Checkpoints, bounded budgets, replayable progress, and honest citation checks matter far more in real use than clever prompt phrasing.",
          "Key next evolutions on the roadmap:",
        ],
        nextSteps: [
          "Add inline citation jump-to-source side-by-side preview in the Markdown report reader.",
          "Instrument per-stage latency and token telemetry for measurable cost-vs-quality trade-offs.",
          "Expand offline regression and real-world research quality benchmarks to evaluate adaptive follow-up search decisions.",
        ],
      },
    },
    navigation: {
      backToWork: "← Back to Selected Work",
      backToHome: "← Back to Home",
      nextProjectLabel: "Next Case Study",
      nextSlug: "vinyl-typewriter",
      nextTitle: "Vinyl Typewriter",
      nextIndex: "03",
    },
  },
};
