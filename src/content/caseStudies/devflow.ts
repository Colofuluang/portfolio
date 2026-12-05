import type { LocalizedCaseStudy } from "./types";

export const devflowCaseStudy: LocalizedCaseStudy = {
  zh: {
    slug: "devflow-ai",
    index: "01",
    pageTitle: "DevFlow AI — 多 Agent 研发协作助手",
    title: "DevFlow AI",
    subtitle: "面向 GitHub 研发协作的多 Agent 编排与人工审批闭环",
    summary:
      "连接 GitHub Issue、PR diff、CI 日志、本地代码与项目知识库，在模型语义理解与程序规则控制之间划定清晰边界，让 AI 深度参与研发协作的同时保持可核验、可审批、可审计。",
    meta: {
      roleLabel: "角色 Role",
      role: "AI 产品设计与全栈实现（课程实践）",
      timelineLabel: "周期 Timeline",
      timeline: "2025 – 2026",
      stackLabel: "核心栈 Stack",
      stack: "Python · FastAPI · LangChain · PostgreSQL · Milvus · RAGAS · Next.js",
      repoLabel: "代码与主页",
      repoPath: "/Colofuluang",
    },
    sections: {
      context: {
        number: "01",
        heading: "背景与痛点",
        paragraphs: [
          "在真实的 GitHub 研发协作中，一次 PR 合并决策或线上 CI 排障往往横跨 Issue 讨论、代码 diff、Review 评论、CI Job 日志与历史架构文档。工程师每天在多个页面之间反复切换，才能拼出完整上下文。",
          "市面上常见的研发 Copilot 或通用对话包装器容易陷入两个极端：要么只做浅层文本总结、不感知仓库实时同步状态与当前代码；要么盲目放权给 Agent 自动写评论、关 Issue，一旦幻觉或数据不全就会污染正式仓库。",
        ],
        painPoints: [
          "上下文割裂：Issue、PR、CI 日志与知识库分散存储，单靠人工串联成本高。",
          "写操作高风险：研发协作涉及代码审查结论与外部写入，无法接受黑盒自动执行。",
          "质量不可回归：缺乏将检索命中、引用忠实度与执行状态分离的评测闭环。",
        ],
      },
      architecture: {
        number: "02",
        heading: "AI 介入逻辑与系统架构",
        paragraphs: [
          "研发决策既包含非结构化的语义理解（理解复杂用户目标、归纳 PR 风险、交叉比对日志证据），也包含强确定性的工程约束（依赖拓扑调度、超时取消、权限校验与防并发锁）。因此，系统采用 Planner 语义规划 + Orchestrator 确定性编排 + 专用 Agent 并行分析 + Observer 规则/语义双层核验 + ActionDraft 人工审批的闭环。",
          "不同数据源按权威性分流：非结构化历史知识进入 Milvus + BM25 混合 RAG，当前代码直连本地工作区词法检索，实时状态直查 PostgreSQL 与 GitHub API，避免把易过期数据塞进向量库。",
        ],
        figureCaption: "FIG 01 — DEVFLOW AI 多 AGENT 编排、混合检索与人工审批架构",
      },
      decisions: {
        number: "03",
        heading: "关键产品决策与权衡",
        intro:
          "设计 DevFlow AI 的核心不是把所有环节都交给大模型，而是为模型、规则与人类划出各自最可靠的职责边界。",
        tableHeaders: ["产品维度", "常规做法（高风险）", "DevFlow 最终取舍", "核心收益"],
        comparisonRows: [
          {
            dimension: "模型 vs 规则分工",
            naiveApproach: "全链路依赖 LLM 决定调度、重试与综合",
            chosenDesign: "Planner 用模型；Orchestrator、重规划与综合默认走规则，来源显式区分 llm / rules / rules_fallback",
            productImpact: "消除调度不确定性，模型不可用时不伪装业务结论，显式转人工复核",
          },
          {
            dimension: "RAG 知识边界",
            naiveApproach: "将仓库源码、状态字段与文档全部向量化",
            chosenDesign: "仅跨源非结构化知识进 Hybrid RAG；源码走工作区检索，实时状态直查数据库",
            productImpact: "杜绝陈旧代码切片误导，检索证据可回溯至权威数据源",
          },
          {
            dimension: "ActionDraft 审批",
            naiveApproach: "Agent 推理完成后直接调用 GitHub API 写入",
            chosenDesign: "强制产出 ActionDraft，经权限校验与人工确认后执行，并落 AuditLog",
            productImpact: "把建议权给 AI，把执行权留给人，满足研发团队审计底线",
          },
          {
            dimension: "RAGAS 质量评测",
            naiveApproach: "用单一通过率混合执行失败与低质量回答",
            chosenDesign: "拆分执行状态与质量状态，支持仅重试异常 Judge 评分并一键转 Issue 草稿",
            productImpact: "避免 Judge 超时污染质量基线，显著降低回归复测成本",
          },
        ],
        tradeoffs: [
          {
            index: "DECISION 01",
            title: "模型 vs 规则：把不确定性锁在语义层",
            tension: "全模型编排演示惊艳，但并发控制、依赖校验与超时回退极易失控。",
            alternative: "让单一 ReAct 循环全权决定调用顺序、重试次数与最终结论。",
            decision: "Planner 负责自然语言目标拆解，服务端校验依赖与环路；Orchestrator 坚持纯代码调度；Observer 先跑硬门禁规则，仅在规则未发现冲突时按需触发 20 秒上限的语义复核，且每条 finding 必须绑定两段可逐字核验的原文。",
            rationale: "明确区分 llm、rules 与 rules_fallback 来源后，模型超时只会记录为需人工复核，而不会伪装成已通过语义检查。",
          },
          {
            index: "DECISION 02",
            title: "克制的 RAG 边界：不是所有数据都该进向量库",
            tension: "全量向量化看似省事，却会让实时状态与当前 checkout 代码迅速失真。",
            alternative: "定时把全部源码文件、Issue 状态和文档统一切片存入 Milvus。",
            decision: "仅将 Issue 描述、PR 说明、Review 评论、失败 CI 日志与上传文档纳入 Milvus + BM25 混合检索；当前代码通过本地工作区工具实时读取，状态字段直查关系库。",
            rationale: "RAG 的角色被明确界定为跨源候选证据召回，而不是替代权威状态源，从源头降低幻觉率。",
          },
          {
            index: "DECISION 03",
            title: "ActionDraft 审批门禁与 RAGAS 回归闭环",
            tension: "自动化效率与生产仓库安全天然冲突；同时评测 Judge 偶发超时会拖垮整个回归。",
            alternative: "允许高置信度建议自动回写 GitHub；评测失败则整套重跑 ChatAgent。",
            decision: "所有写操作一律生成 ActionDraft 并经人工确认后写入 AuditLog；RAGAS 五维指标评测（Context Precision / Recall / Faithfulness / Answer Relevancy / Goal Accuracy）允许仅重试异常评分，并将失败 Case 一键转为 create_issue 草稿。",
            rationale: "让安全门禁与质量评测形成闭环：每一次评测暴露的缺陷都能在不自动污染仓库的前提下进入团队待办。",
          },
        ],
      },
      solution: {
        number: "04",
        heading: "方案展示与边界说明",
        highlightsTitle: "已验证的核心产品能力",
        highlights: [
          "仓库同步覆盖度透明化：区分 completed / empty / partial / failed / skipped，数据陈旧超 24 小时或同步不全时，Observer 主动阻止给出推进结论。",
          "多 Agent 协同与 Skill Runtime：专用 Agent 按需加载独立 Skill 指令并记录激活原因与工具校验轨迹，避免无关提示词膨胀。",
          "历史工具结果微压缩：仅对离开近期保护区的长工具结果做可恢复微压缩，保留来源与回读参数，兼顾长对话上下文预算与溯源能力。",
          "离线与真实模型回归体系：覆盖自然语言规划、引用伪造拦截、超时取消与并发锁回归。",
        ],
        boundariesTitle: "明确的能力边界与取舍",
        boundaries: [
          "后台评测与同步任务运行在后端进程内，尚未引入分布式持久任务队列；进程异常强杀后需人工确认并重新提交。",
          "原文引用逐字校验能有效拦截凭空捏造，但不等同于形式化的逻辑正确性证明。",
          "固定基线评测集用于版本回归，不等同于任意生产仓库下的外部盲测保证。",
        ],
      },
      reflection: {
        number: "05",
        heading: "复盘与演进方向",
        paragraphs: [
          "做完 DevFlow AI 后，我最深的体会是：面向严肃工程场景的 AI 产品，核心竞争力往往不在答对时的天花板，而在数据不全、模型超时、证据冲突时的下限设计。把故障模式诚实地暴露给用户，比包装一个看似自信的假结论更有长期价值。",
          "如果继续向团队生产级演进，我会优先补齐三块能力：",
        ],
        nextSteps: [
          "引入独立持久任务队列，彻底解耦长耗时评测与 API 进程生命周期。",
          "构建跨仓库的外部盲测评估集，用持续回归量化不同模型与重排策略的 ROI。",
          "深化 PR 级代码变更影响面分析，把 ActionDraft 从评论与 Issue 扩展到可审查的建议补丁。",
        ],
      },
    },
    navigation: {
      backToWork: "← 返回精选项目",
      backToHome: "← 返回首页",
      nextProjectLabel: "下一个案例",
      nextSlug: "deep-research-agent",
      nextTitle: "Deep Research Agent",
      nextIndex: "02",
    },
  },
  en: {
    slug: "devflow-ai",
    index: "01",
    pageTitle: "DevFlow AI — Multi-Agent Engineering Assistant",
    title: "DevFlow AI",
    subtitle: "Multi-Agent GitHub Collaboration with Auditable Human Approval",
    summary:
      "Connects GitHub Issues, PR diffs, CI logs, local code, and project docs into a Planner–Orchestrator–Observer pipeline—drawing crisp boundaries between LLM semantics, deterministic rules, and human sign-off.",
    meta: {
      roleLabel: "Role",
      role: "AI Product Design & Full-Stack Implementation",
      timelineLabel: "Timeline",
      timeline: "2025 – 2026",
      stackLabel: "Stack",
      stack: "Python · FastAPI · LangChain · PostgreSQL · Milvus · RAGAS · Next.js",
      repoLabel: "GitHub",
      repoPath: "/Colofuluang",
    },
    sections: {
      context: {
        number: "01",
        heading: "Context & Problem",
        paragraphs: [
          "Shipping a PR or diagnosing a failed CI job requires stitching context across Issue threads, code diffs, review comments, CI logs, local files, and architecture docs. Engineers lose hours hopping between tabs just to reconstruct state.",
          "Typical LLM wrappers fail at one of two extremes: shallow summarizers that miss live repo state and current code, or over-eager autonomous agents that post comments or close Issues on stale or hallucinated evidence.",
        ],
        painPoints: [
          "Fragmented engineering context across Issues, PRs, CI logs, and unstructured docs.",
          "High blast radius for write actions—teams cannot accept opaque autonomous mutations.",
          "Missing regression discipline separating retrieval quality from runtime execution failures.",
        ],
      },
      architecture: {
        number: "02",
        heading: "Why AI & System Architecture",
        paragraphs: [
          "Engineering triage mixes ambiguous semantic reasoning (parsing goals, spotting PR risks, cross-checking CI evidence) with strict deterministic constraints (dependency scheduling, timeouts, concurrency locks, and approval gates). DevFlow pairs an LLM Planner with a deterministic Orchestrator, parallel specialist agents, a rule-first Observer, and an ActionDraft approval layer.",
          "Data sources route by authority: unstructured cross-source knowledge enters Milvus + BM25 Hybrid RAG, live code uses local workspace lexical tools, and real-time Issue/PR/CI state queries PostgreSQL and GitHub directly.",
        ],
        figureCaption: "FIG 01 — DEVFLOW AI MULTI-AGENT ORCHESTRATION, HYBRID RAG & APPROVAL LOOP",
      },
      decisions: {
        number: "03",
        heading: "Key Decisions & Trade-offs",
        intro:
          "The central product challenge was not maximizing LLM autonomy, but assigning models, deterministic rules, and humans to the exact layers where each is most reliable.",
        tableHeaders: ["Dimension", "Naive Pattern", "Chosen Design", "Product Impact"],
        comparisonRows: [
          {
            dimension: "Model vs. Rules",
            naiveApproach: "Let LLM control scheduling, retries, and synthesis",
            chosenDesign: "LLM for Planner; rules-first Orchestrator, replan & synthesis; explicit llm / rules / rules_fallback provenance",
            productImpact: "Eliminates scheduling drift and routes model outages to human review instead of fake verdicts",
          },
          {
            dimension: "RAG Boundary",
            naiveApproach: "Vectorize all source code, statuses, and docs",
            chosenDesign: "Hybrid RAG strictly for unstructured knowledge; workspace tools for code; SQL/API for live state",
            productImpact: "Prevents stale code chunks from overriding current checkout truth",
          },
          {
            dimension: "ActionDraft Gate",
            naiveApproach: "Auto-write GitHub comments and Issue updates",
            chosenDesign: "Mandatory ActionDraft -> permission check + human confirmation -> AuditLog",
            productImpact: "AI recommends, humans authorize—preserving engineering auditability",
          },
          {
            dimension: "RAGAS Evaluation",
            naiveApproach: "Blend judge timeouts with answer quality scores",
            chosenDesign: "Separate execution status from quality status; retry judge-only on saved evidence; convert failures to Issue drafts",
            productImpact: "Keeps regression baselines clean and cuts re-evaluation cost",
          },
        ],
        tradeoffs: [
          {
            index: "DECISION 01",
            title: "Model vs. Rules: Isolating Uncertainty to Semantics",
            tension: "End-to-end LLM orchestration demos smoothly but breaks under dependency cycles, concurrency, and latency spikes.",
            alternative: "Let a single ReAct loop control task order, retries, and final merge readiness.",
            decision: "Use the LLM for Planner goal parsing with server-side graph validation, keep Orchestrator strictly programmatic, and run hard-gate rules in Observer before optional 20s semantic conflict review requiring two verbatim source quotes per finding.",
            rationale: "Tracking llm, rules, and rules_fallback provenance ensures a model outage surfaces honestly for human review rather than masquerading as a passed check.",
          },
          {
            index: "DECISION 02",
            title: "Restrained RAG Boundary: Not Everything Belongs in Vectors",
            tension: "Indexing every repo artifact creates stale vector copies of fast-moving code and Issue statuses.",
            alternative: "Chunk and embed all repository source files alongside docs and metadata in Milvus.",
            decision: "Restrict Milvus + BM25 Hybrid RAG to Issues, PR descriptions, review threads, failed CI logs, and docs; read live code via workspace tools and real-time statuses via PostgreSQL.",
            rationale: "Framing RAG as candidate evidence recall rather than a universal source of truth drastically cuts state hallucinations.",
          },
          {
            index: "DECISION 03",
            title: "ActionDraft Approval Gate & RAGAS Regression Loop",
            tension: "Automation speed conflicts with repo safety, while flaky LLM judges can invalidate whole eval runs.",
            alternative: "Auto-execute high-confidence GitHub writes and rerun full ChatAgent traces on judge errors.",
            decision: "Route every write through ActionDraft + human confirmation + AuditLog; evaluate 5 RAGAS metrics on isolated repo copies with judge-only retries and one-click create_issue drafts for failed cases.",
            rationale: "Closes the loop between offline quality checks and safe human-reviewed remediation.",
          },
        ],
      },
      solution: {
        number: "04",
        heading: "Solution & Boundaries",
        highlightsTitle: "Verified Product Capabilities",
        highlights: [
          "Transparent sync coverage (completed / empty / partial / failed / skipped): Observer blocks go-ahead verdicts when repo data is incomplete or older than 24 hours.",
          "Scoped Skill Runtime: Specialist agents load only task-relevant instructions and log activation reasons and tool checks to trace.",
          "History tool-output micro-compaction: Compresses aged, recoverable long tool outputs while preserving citations and re-read parameters.",
          "Offline & live regression suites covering natural-language planning, fabricated-quote rejection, timeout cancellation, and concurrency locks.",
        ],
        boundariesTitle: "Explicit System Boundaries",
        boundaries: [
          "Background sync and eval tasks run in-process rather than on a distributed durable queue; hard process kills require resubmission.",
          "Verbatim quote verification blocks fabricated excerpts but is not a formal proof of logical correctness.",
          "Fixed regression suites track version-over-version stability rather than guaranteeing zero-shot performance on arbitrary production repos.",
        ],
      },
      reflection: {
        number: "05",
        heading: "Reflection & Next Steps",
        paragraphs: [
          "Building DevFlow AI reinforced a core AI PM principle: in serious engineering workflows, product trust is earned by the floor—how honestly the system handles stale data, timeouts, and conflicting evidence—far more than by cherry-picked peak demos.",
          "To evolve DevFlow toward production team adoption, three priorities stand out:",
        ],
        nextSteps: [
          "Move long-running sync and RAGAS evaluations onto a durable background worker queue decoupled from the API process.",
          "Expand blind multi-repo benchmarks to measure ROI across embedding, reranking, and model tiers.",
          "Extend ActionDraft from Issue/PR comments toward reviewable, scoped patch proposals.",
        ],
      },
    },
    navigation: {
      backToWork: "← Back to Selected Work",
      backToHome: "← Back to Home",
      nextProjectLabel: "Next Case Study",
      nextSlug: "deep-research-agent",
      nextTitle: "Deep Research Agent",
      nextIndex: "02",
    },
  },
};
