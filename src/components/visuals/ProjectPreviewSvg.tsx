"use client";

interface ProjectPreviewSvgProps {
  slug: "devflow-ai" | "deep-research-agent";
}

export function ProjectPreviewSvg({ slug }: ProjectPreviewSvgProps) {
  if (slug === "devflow-ai") {
    return (
      <svg
        viewBox="0 0 640 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="DevFlow AI multi-agent architecture schematic"
        className="h-full w-full"
      >
        <rect width="640" height="400" fill="#121212" />

        {/* Subtle Architectural Grid */}
        <g stroke="#FFFFFF" strokeOpacity="0.04" strokeWidth="1">
          <line x1="0" y1="80" x2="640" y2="80" />
          <line x1="0" y1="160" x2="640" y2="160" />
          <line x1="0" y1="240" x2="640" y2="240" />
          <line x1="0" y1="320" x2="640" y2="320" />
          <line x1="160" y1="0" x2="160" y2="400" />
          <line x1="320" y1="0" x2="320" y2="400" />
          <line x1="480" y1="0" x2="480" y2="400" />
        </g>

        {/* Header Meta */}
        <text x="28" y="34" fill="#66666B" fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="1.8">
          DEVFLOW AI / MULTI-AGENT COLLABORATION
        </text>

        {/* Left Input Node: GitHub Events */}
        <rect x="28" y="148" width="116" height="96" fill="#0A0A0A" stroke="#FFFFFF" strokeOpacity="0.2" />
        <text x="42" y="176" fill="#66666B" fontSize="9" fontFamily="var(--font-mono), monospace">
          INPUTS
        </text>
        <text x="42" y="198" fill="#F4F4F2" fontSize="11" fontFamily="var(--font-mono), monospace">
          Issue / PR
        </text>
        <text x="42" y="216" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
          CI Logs · Docs
        </text>

        {/* Planner & Orchestrator */}
        <rect x="184" y="148" width="124" height="96" fill="#161616" stroke="#F4F4F2" strokeOpacity="0.45" />
        <text x="198" y="176" fill="#66666B" fontSize="9" fontFamily="var(--font-mono), monospace">
          CONTROL PLANE
        </text>
        <text x="198" y="198" fill="#F4F4F2" fontSize="11" fontFamily="var(--font-mono), monospace">
          Planner &amp;
        </text>
        <text x="198" y="216" fill="#F4F4F2" fontSize="11" fontFamily="var(--font-mono), monospace">
          Orchestrator
        </text>

        {/* Parallel Specialist Agents */}
        <rect x="348" y="84" width="120" height="44" fill="#0A0A0A" stroke="#FFFFFF" strokeOpacity="0.22" />
        <text x="364" y="110" fill="#F4F4F2" fontSize="10" fontFamily="var(--font-mono), monospace">
          Issue Agent
        </text>

        <rect x="348" y="144" width="120" height="44" fill="#0A0A0A" stroke="#FFFFFF" strokeOpacity="0.22" />
        <text x="364" y="170" fill="#F4F4F2" fontSize="10" fontFamily="var(--font-mono), monospace">
          PR Review Agent
        </text>

        <rect x="348" y="204" width="120" height="44" fill="#0A0A0A" stroke="#FFFFFF" strokeOpacity="0.22" />
        <text x="364" y="230" fill="#F4F4F2" fontSize="10" fontFamily="var(--font-mono), monospace">
          CI Debug Agent
        </text>

        {/* Hybrid RAG Bottom Strip */}
        <rect x="184" y="286" width="284" height="58" fill="#0E0E0E" stroke="#FFFFFF" strokeOpacity="0.14" strokeDasharray="3 3" />
        <text x="200" y="310" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
          HYBRID RAG: Milvus Vector + BM25
        </text>
        <text x="200" y="328" fill="#66666B" fontSize="9" fontFamily="var(--font-mono), monospace">
          Observer Evidence Verification · RAGAS Eval
        </text>

        {/* Right Output Gate: ActionDraft + AuditLog */}
        <rect x="504" y="128" width="108" height="136" fill="#181818" stroke="#F4F4F2" strokeOpacity="0.5" />
        <text x="518" y="156" fill="#66666B" fontSize="9" fontFamily="var(--font-mono), monospace">
          HUMAN GATE
        </text>
        <text x="518" y="182" fill="#F4F4F2" fontSize="11" fontFamily="var(--font-mono), monospace">
          ActionDraft
        </text>
        <line x1="518" y1="196" x2="598" y2="196" stroke="#FFFFFF" strokeOpacity="0.12" />
        <text x="518" y="218" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
          Approve →
        </text>
        <text x="518" y="238" fill="#F4F4F2" fontSize="10" fontFamily="var(--font-mono), monospace">
          AuditLog
        </text>

        {/* Connectors */}
        <g stroke="#F4F4F2" strokeOpacity="0.35" strokeWidth="1">
          <line x1="144" y1="196" x2="184" y2="196" />
          <line x1="308" y1="166" x2="348" y2="106" />
          <line x1="308" y1="196" x2="348" y2="166" />
          <line x1="308" y1="226" x2="348" y2="226" />
          <line x1="468" y1="106" x2="504" y2="176" />
          <line x1="468" y1="166" x2="504" y2="196" />
          <line x1="468" y1="226" x2="504" y2="216" />
          <line x1="326" y1="248" x2="326" y2="286" strokeDasharray="2 2" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Deep Research Agent LangGraph state machine schematic"
      className="h-full w-full"
    >
      <rect width="640" height="400" fill="#121212" />

      {/* Subtle Architectural Grid */}
      <g stroke="#FFFFFF" strokeOpacity="0.04" strokeWidth="1">
        <line x1="0" y1="80" x2="640" y2="80" />
        <line x1="0" y1="160" x2="640" y2="160" />
        <line x1="0" y1="240" x2="640" y2="240" />
        <line x1="0" y1="320" x2="640" y2="320" />
        <line x1="160" y1="0" x2="160" y2="400" />
        <line x1="320" y1="0" x2="320" y2="400" />
        <line x1="480" y1="0" x2="480" y2="400" />
      </g>

      <text x="28" y="34" fill="#66666B" fontSize="10" fontFamily="var(--font-mono), monospace" letterSpacing="1.8">
        DEEP RESEARCH AGENT / RESUMABLE LANGGRAPH WORKFLOW
      </text>

      {/* Node 1: Planner */}
      <rect x="28" y="102" width="136" height="84" fill="#0A0A0A" stroke="#FFFFFF" strokeOpacity="0.22" />
      <text x="42" y="128" fill="#66666B" fontSize="9" fontFamily="var(--font-mono), monospace">
        01 / PLAN
      </text>
      <text x="42" y="150" fill="#F4F4F2" fontSize="11" fontFamily="var(--font-mono), monospace">
        DeepSeek Planner
      </text>
      <text x="42" y="168" fill="#9A9A9E" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        3–5 Tasks · Pydantic
      </text>

      {/* Node 2: LangGraph Router */}
      <rect x="204" y="102" width="160" height="84" fill="#161616" stroke="#F4F4F2" strokeOpacity="0.45" />
      <text x="218" y="128" fill="#66666B" fontSize="9" fontFamily="var(--font-mono), monospace">
        02 / EXECUTE LOOP
      </text>
      <text x="218" y="150" fill="#F4F4F2" fontSize="11" fontFamily="var(--font-mono), monospace">
        LangGraph State
      </text>
      <text x="218" y="168" fill="#9A9A9E" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        Tavily · Dedupe · Retry
      </text>

      {/* Node 3: Report + Citation Eval */}
      <rect x="404" y="102" width="208" height="84" fill="#181818" stroke="#F4F4F2" strokeOpacity="0.5" />
      <text x="418" y="128" fill="#66666B" fontSize="9" fontFamily="var(--font-mono), monospace">
        03 / SYNTHESIZE &amp; VERIFY
      </text>
      <text x="418" y="150" fill="#F4F4F2" fontSize="11" fontFamily="var(--font-mono), monospace">
        Report + Citation Eval
      </text>
      <text x="418" y="168" fill="#9A9A9E" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        Quote-to-Source Grounding
      </text>

      {/* Bottom Persistence & Streaming Strip */}
      <rect x="28" y="252" width="276" height="86" fill="#0E0E0E" stroke="#FFFFFF" strokeOpacity="0.16" strokeDasharray="3 3" />
      <text x="44" y="278" fill="#66666B" fontSize="9" fontFamily="var(--font-mono), monospace">
        FAULT RECOVERY
      </text>
      <text x="44" y="300" fill="#F4F4F2" fontSize="11" fontFamily="var(--font-mono), monospace">
        SQLite Checkpoints
      </text>
      <text x="44" y="318" fill="#9A9A9E" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        Resume by Run ID · JSON Artifacts
      </text>

      <rect x="336" y="252" width="276" height="86" fill="#0E0E0E" stroke="#FFFFFF" strokeOpacity="0.16" />
      <text x="352" y="278" fill="#66666B" fontSize="9" fontFamily="var(--font-mono), monospace">
        CLIENT STREAMING
      </text>
      <text x="352" y="300" fill="#F4F4F2" fontSize="11" fontFamily="var(--font-mono), monospace">
        FastAPI SSE → Vue 3 UI
      </text>
      <text x="352" y="318" fill="#9A9A9E" fontSize="9.5" fontFamily="var(--font-mono), monospace">
        Progress · Done · Error Events
      </text>

      {/* Connectors */}
      <g stroke="#F4F4F2" strokeOpacity="0.35" strokeWidth="1">
        <line x1="164" y1="144" x2="204" y2="144" />
        <line x1="364" y1="144" x2="404" y2="144" />
        <line x1="252" y1="186" x2="252" y2="252" strokeDasharray="2 2" />
        <line x1="484" y1="186" x2="484" y2="252" strokeDasharray="2 2" />
      </g>
    </svg>
  );
}
