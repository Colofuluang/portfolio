"use client";

import type { CaseStudySlug } from "@/content/caseStudies";
import type { Locale } from "@/content/types";

interface CaseStudyArchitectureSvgProps {
  slug: CaseStudySlug;
  locale: Locale;
}

export function CaseStudyArchitectureSvg({
  slug,
  locale,
}: CaseStudyArchitectureSvgProps) {
  const isZh = locale === "zh";

  if (slug === "devflow-ai") {
    return (
      <svg
        viewBox="0 0 1120 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={
          isZh
            ? "DevFlow AI 多 Agent 编排、混合检索与人工审批架构图"
            : "DevFlow AI multi-agent orchestration, hybrid RAG, and human approval architecture diagram"
        }
        className="h-auto w-full"
      >
        <rect width="1120" height="500" fill="#121212" />

        {/* Architectural Background Hairlines */}
        <g stroke="#FFFFFF" strokeOpacity="0.035" strokeWidth="1">
          <line x1="0" y1="100" x2="1120" y2="100" />
          <line x1="0" y1="200" x2="1120" y2="200" />
          <line x1="0" y1="300" x2="1120" y2="300" />
          <line x1="0" y1="400" x2="1120" y2="400" />
          <line x1="224" y1="0" x2="224" y2="500" />
          <line x1="448" y1="0" x2="448" y2="500" />
          <line x1="672" y1="0" x2="672" y2="500" />
          <line x1="896" y1="0" x2="896" y2="500" />
        </g>

        {/* Top Header */}
        <text x="28" y="34" fill="#66666B" fontSize="10.5" fontFamily="var(--font-mono), monospace" letterSpacing="1.6">
          {isZh
            ? "DEVFLOW AI · 多 AGENT 编排闭环（模型语义层 / 程序规则层 / 人工审批门禁）"
            : "DEVFLOW AI · MULTI-AGENT LOOP (LLM SEMANTICS / RULE ENGINE / HUMAN GATE)"}
        </text>

        {/* Layer 1: Repo Inputs */}
        <rect x="28" y="76" width="156" height="196" fill="#0A0A0A" stroke="#FFFFFF" strokeOpacity="0.2" />
        <text x="44" y="104" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "01 / 数据输入" : "01 / INPUTS"}
        </text>
        <text x="44" y="132" fill="#F4F4F2" fontSize="12" fontFamily="var(--font-mono), monospace">
          GitHub Repo
        </text>
        <line x1="44" y1="146" x2="168" y2="146" stroke="#FFFFFF" strokeOpacity="0.1" />
        <text x="44" y="170" fill="#9A9A9E" fontSize="10.5" fontFamily="var(--font-mono), monospace">
          Issues / PR Diff
        </text>
        <text x="44" y="192" fill="#9A9A9E" fontSize="10.5" fontFamily="var(--font-mono), monospace">
          CI Logs / Reviews
        </text>
        <text x="44" y="214" fill="#9A9A9E" fontSize="10.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "本地代码与文档" : "Local Code & Docs"}
        </text>
        <text x="44" y="246" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "同步状态可追溯" : "Sync Coverage Tracked"}
        </text>

        {/* Layer 2: Planner & Orchestrator */}
        <rect x="224" y="76" width="184" height="88" fill="#161616" stroke="#F4F4F2" strokeOpacity="0.42" />
        <text x="240" y="102" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "LLM 语义层" : "LLM SEMANTIC"}
        </text>
        <text x="240" y="126" fill="#F4F4F2" fontSize="12.5" fontFamily="var(--font-mono), monospace">
          Planner Agent
        </text>
        <text x="240" y="146" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
          {isZh ? "目标拆解 · 依赖校验" : "Goal Plan · Graph Check"}
        </text>

        <rect x="224" y="184" width="184" height="88" fill="#161616" stroke="#FFFFFF" strokeOpacity="0.28" />
        <text x="240" y="210" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "确定性程序层" : "DETERMINISTIC CODE"}
        </text>
        <text x="240" y="234" fill="#F4F4F2" fontSize="12.5" fontFamily="var(--font-mono), monospace">
          Orchestrator
        </text>
        <text x="240" y="254" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
          {isZh ? "并发调度 · 超时与重规划" : "Concurrency · Timeouts"}
        </text>

        {/* Layer 3: Parallel Specialist Agents */}
        <rect x="448" y="64" width="196" height="58" fill="#0E0E0E" stroke="#FFFFFF" strokeOpacity="0.22" />
        <text x="464" y="88" fill="#F4F4F2" fontSize="11.5" fontFamily="var(--font-mono), monospace">
          Issue Triage Agent
        </text>
        <text x="464" y="108" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "分类 · 优先级 · 重复候选" : "Priority · Duplicate Check"}
        </text>

        <rect x="448" y="136" width="196" height="58" fill="#0E0E0E" stroke="#FFFFFF" strokeOpacity="0.22" />
        <text x="464" y="160" fill="#F4F4F2" fontSize="11.5" fontFamily="var(--font-mono), monospace">
          PR Review Agent
        </text>
        <text x="464" y="180" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "变更风险 · 审查清单" : "Diff Risk · Test Checklist"}
        </text>

        <rect x="448" y="208" width="196" height="58" fill="#0E0E0E" stroke="#FFFFFF" strokeOpacity="0.22" />
        <text x="464" y="232" fill="#F4F4F2" fontSize="11.5" fontFamily="var(--font-mono), monospace">
          CI Debug Agent
        </text>
        <text x="464" y="252" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "失败定位 · Skill Runtime" : "Failure Trace · Skill Runtime"}
        </text>

        {/* Layer 4: Observer & Synthesis */}
        <rect x="684" y="76" width="184" height="92" fill="#161616" stroke="#F4F4F2" strokeOpacity="0.38" />
        <text x="700" y="102" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "规则优先 + 语义复核" : "RULES + SEMANTIC"}
        </text>
        <text x="700" y="126" fill="#F4F4F2" fontSize="12.5" fontFamily="var(--font-mono), monospace">
          Observer Gate
        </text>
        <text x="700" y="148" fill="#9A9A9E" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "硬门禁 · 原文逐字核验" : "Hard Gate · Verbatim Quotes"}
        </text>

        <rect x="684" y="186" width="184" height="86" fill="#141414" stroke="#FFFFFF" strokeOpacity="0.24" />
        <text x="700" y="212" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "默认规则综合" : "RULES SYNTHESIS"}
        </text>
        <text x="700" y="236" fill="#F4F4F2" fontSize="12.5" fontFamily="var(--font-mono), monospace">
          Synthesis
        </text>
        <text x="700" y="256" fill="#9A9A9E" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          llm / rules / rules_fallback
        </text>

        {/* Layer 5: Human Approval Gate & AuditLog */}
        <rect x="904" y="76" width="188" height="196" fill="#1A1A1A" stroke="#F4F4F2" strokeOpacity="0.55" />
        <text x="920" y="104" fill="#9A9A9E" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "05 / 人工审批门禁" : "05 / HUMAN GATE"}
        </text>
        <text x="920" y="132" fill="#F4F4F2" fontSize="13" fontFamily="var(--font-mono), monospace">
          ActionDraft
        </text>
        <text x="920" y="154" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
          {isZh ? "权限校验 + 人工确认" : "Permission + Confirm"}
        </text>
        <line x1="920" y1="176" x2="1076" y2="176" stroke="#FFFFFF" strokeOpacity="0.14" />
        <text x="920" y="204" fill="#F4F4F2" fontSize="12.5" fontFamily="var(--font-mono), monospace">
          AuditLog
        </text>
        <text x="920" y="226" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
          {isZh ? "全量留痕 · 禁止黑盒写入" : "Full Trace · No Silent Writes"}
        </text>

        {/* Bottom Data Authority & Evaluation Plane */}
        <rect x="28" y="332" width="332" height="128" fill="#0E0E0E" stroke="#FFFFFF" strokeOpacity="0.18" strokeDasharray="4 3" />
        <text x="46" y="360" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "权威数据分流 · RAG 边界" : "DATA AUTHORITY · RAG BOUNDARY"}
        </text>
        <text x="46" y="388" fill="#F4F4F2" fontSize="11.5" fontFamily="var(--font-mono), monospace">
          Milvus + BM25 Hybrid RAG
        </text>
        <text x="46" y="410" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
          {isZh ? "仅召回非结构化知识（Issue/PR/日志/文档）" : "Unstructured Docs, Issues & CI Logs Only"}
        </text>
        <text x="46" y="434" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "源码走 Workspace · 状态直查 PostgreSQL" : "Live Code -> Workspace · Status -> SQL"}
        </text>

        <rect x="394" y="332" width="332" height="128" fill="#0E0E0E" stroke="#FFFFFF" strokeOpacity="0.18" />
        <text x="412" y="360" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "上下文治理" : "CONTEXT GOVERNANCE"}
        </text>
        <text x="412" y="388" fill="#F4F4F2" fontSize="11.5" fontFamily="var(--font-mono), monospace">
          ContextAssembler + Microcompact
        </text>
        <text x="412" y="410" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
          {isZh ? "历史长工具结果可恢复微压缩" : "Recoverable Tool-Output Compression"}
        </text>
        <text x="412" y="434" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "不删原始消息 · 保留回读参数" : "Raw Logs Preserved · Re-Read Ready"}
        </text>

        <rect x="760" y="332" width="332" height="128" fill="#141414" stroke="#F4F4F2" strokeOpacity="0.32" />
        <text x="778" y="360" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "离线质量闭环" : "OFFLINE QUALITY LOOP"}
        </text>
        <text x="778" y="388" fill="#F4F4F2" fontSize="11.5" fontFamily="var(--font-mono), monospace">
          RAGAS 5-Metric Evaluation
        </text>
        <text x="778" y="410" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
          {isZh ? "执行状态与质量状态分离 · 仅重试异常 Judge" : "Exec vs. Quality Split · Judge-Only Retry"}
        </text>
        <text x="778" y="434" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
          {isZh ? "失败 Case 一键转 create_issue 草稿" : "Failed Cases -> ActionDraft Issue"}
        </text>

        {/* Flow Connectors */}
        <g stroke="#F4F4F2" strokeOpacity="0.38" strokeWidth="1.2">
          <line x1="184" y1="120" x2="224" y2="120" />
          <line x1="316" y1="164" x2="316" y2="184" />
          <line x1="408" y1="208" x2="448" y2="93" />
          <line x1="408" y1="224" x2="448" y2="165" />
          <line x1="408" y1="240" x2="448" y2="237" />
          <line x1="644" y1="93" x2="684" y2="114" />
          <line x1="644" y1="165" x2="684" y2="128" />
          <line x1="644" y1="237" x2="684" y2="144" />
          <line x1="776" y1="168" x2="776" y2="186" />
          <line x1="868" y1="228" x2="904" y2="174" />
          <line x1="546" y1="266" x2="546" y2="332" strokeDasharray="3 3" />
          <line x1="200" y1="272" x2="200" y2="332" strokeDasharray="3 3" />
          <line x1="998" y1="272" x2="998" y2="332" strokeDasharray="3 3" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1120 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={
        isZh
          ? "Deep Research Agent 双模式路由、LangGraph 并发子图与 SQLite 检查点恢复架构图"
          : "Deep Research Agent dual-mode routing, LangGraph parallel subgraphs, and SQLite checkpoint recovery architecture diagram"
      }
      className="h-auto w-full"
    >
      <rect width="1120" height="500" fill="#121212" />

      {/* Architectural Background Hairlines */}
      <g stroke="#FFFFFF" strokeOpacity="0.035" strokeWidth="1">
        <line x1="0" y1="100" x2="1120" y2="100" />
        <line x1="0" y1="200" x2="1120" y2="200" />
        <line x1="0" y1="300" x2="1120" y2="300" />
        <line x1="0" y1="400" x2="1120" y2="400" />
        <line x1="224" y1="0" x2="224" y2="500" />
        <line x1="448" y1="0" x2="448" y2="500" />
        <line x1="672" y1="0" x2="672" y2="500" />
        <line x1="896" y1="0" x2="896" y2="500" />
      </g>

      {/* Header */}
      <text x="28" y="34" fill="#66666B" fontSize="10.5" fontFamily="var(--font-mono), monospace" letterSpacing="1.6">
        {isZh
          ? "DEEP RESEARCH AGENT · 双模式路由 / LANGGRAPH 并发子图 / SQLITE 断点恢复"
          : "DEEP RESEARCH AGENT · DUAL-MODE ROUTER / LANGGRAPH SUBGRAPHS / SQLITE CHECKPOINTS"}
      </text>

      {/* Node 1: Dual-Mode Router */}
      <rect x="28" y="72" width="184" height="196" fill="#0A0A0A" stroke="#F4F4F2" strokeOpacity="0.4" />
      <text x="44" y="100" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        {isZh ? "01 / 意图分流" : "01 / DUAL-MODE"}
      </text>
      <text x="44" y="126" fill="#F4F4F2" fontSize="12.5" fontFamily="var(--font-mono), monospace">
        Conversation Router
      </text>
      <line x1="44" y1="142" x2="196" y2="142" stroke="#FFFFFF" strokeOpacity="0.12" />
      <text x="44" y="168" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
        {isZh ? "普通追问 → 直接流式对话" : "Chat -> Direct SSE Stream"}
      </text>
      <text x="44" y="196" fill="#F4F4F2" fontSize="10" fontFamily="var(--font-mono), monospace">
        {isZh ? "明确调研 → 独立后台任务" : "Research -> Worker Job"}
      </text>
      <text x="44" y="236" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        {isZh ? "最多 2 项并发 · 断开不取消" : "Max 2 Jobs · Detach Safe"}
      </text>

      {/* Node 2: DeepSeek Planner */}
      <rect x="248" y="72" width="168" height="196" fill="#161616" stroke="#FFFFFF" strokeOpacity="0.28" />
      <text x="264" y="100" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        {isZh ? "02 / 规划拆解" : "02 / PLAN"}
      </text>
      <text x="264" y="126" fill="#F4F4F2" fontSize="12.5" fontFamily="var(--font-mono), monospace">
        DeepSeek Planner
      </text>
      <line x1="264" y1="142" x2="400" y2="142" stroke="#FFFFFF" strokeOpacity="0.12" />
      <text x="264" y="168" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
        {isZh ? "生成 1–5 个子任务" : "1–5 Subtasks"}
      </text>
      <text x="264" y="192" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
        {isZh ? "Pydantic 强契约校验" : "Pydantic Schema"}
      </text>
      <text x="264" y="228" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        LangGraph Send()
      </text>

      {/* Node 3: Parallel Subgraphs Container */}
      <rect x="452" y="64" width="292" height="212" fill="#0E0E0E" stroke="#F4F4F2" strokeOpacity="0.34" />
      <text x="468" y="90" fill="#9A9A9E" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        {isZh ? "03 / 并行研究子图（受限预算循环）" : "03 / PARALLEL SUBGRAPHS (BOUNDED)"}
      </text>

      <rect x="468" y="106" width="260" height="44" fill="#161616" stroke="#FFFFFF" strokeOpacity="0.2" />
      <text x="482" y="132" fill="#F4F4F2" fontSize="11" fontFamily="var(--font-mono), monospace">
        {isZh ? "decide ↔ Tavily / 网页抓取（≤4轮×2）" : "decide <-> Tavily / Fetch (max 4x2)"}
      </text>

      <rect x="468" y="162" width="260" height="44" fill="#161616" stroke="#FFFFFF" strokeOpacity="0.2" />
      <text x="482" y="188" fill="#9A9A9E" fontSize="10.5" fontFamily="var(--font-mono), monospace">
        {isZh ? "URL 去重 · 失败降级摘要 · 精选 Top-5" : "URL Dedupe · Snippet Fallback · Top-5"}
      </text>

      <rect x="468" y="218" width="260" height="42" fill="#141414" stroke="#FFFFFF" strokeOpacity="0.16" />
      <text x="482" y="243" fill="#9A9A9E" fontSize="10.5" fontFamily="var(--font-mono), monospace">
        {isZh ? "重编号总结 → tasks/{id}.json" : "Re-Index Summary -> tasks/{id}.json"}
      </text>

      {/* Node 4: Synthesis + Verbatim Citation Eval */}
      <rect x="780" y="72" width="312" height="196" fill="#181818" stroke="#F4F4F2" strokeOpacity="0.52" />
      <text x="798" y="100" fill="#9A9A9E" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        {isZh ? "04 / 报告生成与原文核验" : "04 / REPORT & CITATION EVAL"}
      </text>
      <text x="798" y="128" fill="#F4F4F2" fontSize="12.5" fontFamily="var(--font-mono), monospace">
        Collect → report.md (32K)
      </text>
      <line x1="798" y1="144" x2="1074" y2="144" stroke="#FFFFFF" strokeOpacity="0.14" />
      <text x="798" y="170" fill="#F4F4F2" fontSize="11" fontFamily="var(--font-mono), monospace">
        {isZh ? "逐字抽取 ≤3 条结论 → 映射原来源" : "Verbatim Extract (<=3) -> Source Map"}
      </text>
      <text x="798" y="194" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
        {isZh ? "支持 / 部分支持 / 不支持 → evaluation.json" : "Supported / Partial / Unsupported -> JSON"}
      </text>
      <text x="798" y="232" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        {isZh ? "凝练首页结论 → summary.md（失败不阻断报告）" : "Distill summary.md (Non-Blocking)"}
      </text>

      {/* Bottom Persistence & Streaming Plane */}
      <rect x="28" y="332" width="516" height="128" fill="#0E0E0E" stroke="#F4F4F2" strokeOpacity="0.3" strokeDasharray="4 3" />
      <text x="48" y="360" fill="#9A9A9E" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        {isZh ? "故障恢复与双职责持久化" : "FAULT RECOVERY & DUAL PERSISTENCE"}
      </text>
      <text x="48" y="388" fill="#F4F4F2" fontSize="12" fontFamily="var(--font-mono), monospace">
        checkpoints.sqlite + run.lock
      </text>
      <text x="48" y="412" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
        {isZh
          ? "按 run_id 在新进程从中断节点续跑 · 不拼接半截生成文本"
          : "Resume unfinished nodes by run_id across restarts · No half-text splicing"}
      </text>
      <text x="48" y="436" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        research.json · report_materials.json · report.md · evaluation.json
      </text>

      <rect x="576" y="332" width="516" height="128" fill="#0E0E0E" stroke="#FFFFFF" strokeOpacity="0.2" />
      <text x="596" y="360" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        {isZh ? "实时事件流与工作台" : "OBSERVABLE STREAMING WORKBENCH"}
      </text>
      <text x="596" y="388" fill="#F4F4F2" fontSize="12" fontFamily="var(--font-mono), monospace">
        jobs.sqlite → FastAPI SSE → Vue 3
      </text>
      <text x="596" y="412" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
        {isZh
          ? "事件序号可重放 · stream_seq 去重 · 支持整项停止与按编号恢复"
          : "Replayable SSE events · stream_seq dedupe · Stop & Resume controls"}
      </text>
      <text x="596" y="436" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        started · progress · text_delta · completed · error · job_status
      </text>

      {/* Connectors */}
      <g stroke="#F4F4F2" strokeOpacity="0.4" strokeWidth="1.2">
        <line x1="212" y1="170" x2="248" y2="170" />
        <line x1="416" y1="170" x2="452" y2="170" />
        <line x1="744" y1="170" x2="780" y2="170" />
        <line x1="332" y1="268" x2="332" y2="332" strokeDasharray="3 3" />
        <line x1="598" y1="276" x2="598" y2="332" strokeDasharray="3 3" />
        <line x1="936" y1="268" x2="936" y2="332" strokeDasharray="3 3" />
      </g>
    </svg>
  );
}
