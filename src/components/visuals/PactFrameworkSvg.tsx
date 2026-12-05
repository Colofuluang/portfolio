"use client";

interface PactFrameworkSvgProps {
  stageOneLabel: string;
  stageTwoLabel: string;
  caption: string;
  /** Optional future high-res dark-adapted figure path (e.g. "/images/pact-framework.png") */
  imageSrc?: string;
}

export function PactFrameworkSvg({
  stageOneLabel,
  stageTwoLabel,
  caption,
  imageSrc,
}: PactFrameworkSvgProps) {
  return (
    <figure className="space-y-4">
      <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:p-10">
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={caption}
            className="h-auto w-full object-contain"
          />
        ) : (
          <svg
            viewBox="0 0 1120 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="PACT two-stage contrastive graph learning and zero-overhead inference architecture"
            className="h-auto w-full"
          >
            <rect width="1120" height="420" fill="#121212" />

            {/* Subtle Background Hairline Grid */}
            <g stroke="#FFFFFF" strokeOpacity="0.035" strokeWidth="1">
              <line x1="0" y1="105" x2="1120" y2="105" />
              <line x1="0" y1="210" x2="1120" y2="210" />
              <line x1="0" y1="315" x2="1120" y2="315" />
              <line x1="280" y1="0" x2="280" y2="420" />
              <line x1="560" y1="0" x2="560" y2="420" />
              <line x1="840" y1="0" x2="840" y2="420" />
            </g>

            {/* Stage 1 Frame: Training */}
            <rect x="20" y="24" width="676" height="372" fill="#0E0E0E" stroke="#FFFFFF" strokeOpacity="0.14" />
            <text x="40" y="54" fill="#9A9A9E" fontSize="10.5" fontFamily="var(--font-mono), monospace" letterSpacing="1">
              {stageOneLabel}
            </text>

            {/* Input Split: Fixed Attack Graph (Labeled + Unlabeled) */}
            <rect x="44" y="92" width="164" height="92" fill="#141414" stroke="#F4F4F2" strokeOpacity="0.4" />
            <text x="58" y="118" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
              FIXED ATTACK GRAPH
            </text>
            <text x="58" y="142" fill="#F4F4F2" fontSize="12.5" fontFamily="var(--font-mono), monospace">
              1%–20% Labeled
            </text>
            <text x="58" y="164" fill="#9A9A9E" fontSize="9.5" fontFamily="var(--font-mono), monospace">
              Aligned Privilege Nodes
            </text>

            <rect x="44" y="220" width="164" height="92" fill="#141414" stroke="#FFFFFF" strokeOpacity="0.2" strokeDasharray="4 3" />
            <text x="58" y="246" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
              UNLABELED GRAPHS
            </text>
            <text x="58" y="270" fill="#F4F4F2" fontSize="12.5" fontFamily="var(--font-mono), monospace">
              Feature Masking
            </text>
            <text x="58" y="292" fill="#9A9A9E" fontSize="9.5" fontFamily="var(--font-mono), monospace">
              Topology-Preserving Views
            </text>

            {/* Encoder Block */}
            <rect x="252" y="126" width="184" height="152" fill="#161616" stroke="#F4F4F2" strokeOpacity="0.35" />
            <text x="270" y="158" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
              SHARED BACKBONE
            </text>
            <text x="270" y="186" fill="#F4F4F2" fontSize="13" fontFamily="var(--font-mono), monospace">
              PACT-GAT Encoder
            </text>
            <line x1="270" y1="202" x2="418" y2="202" stroke="#FFFFFF" strokeOpacity="0.1" />
            <text x="270" y="226" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
              Classification Head
            </text>
            <text x="270" y="248" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
              + Contrastive Projection
            </text>

            {/* Joint Contrastive Optimization */}
            <rect x="480" y="108" width="192" height="188" fill="#181818" stroke="#F4F4F2" strokeOpacity="0.5" />
            <text x="498" y="138" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
              JOINT OBJECTIVES
            </text>
            <text x="498" y="166" fill="#F4F4F2" fontSize="12" fontFamily="var(--font-mono), monospace">
              L_cls + L_SupCon
            </text>
            <text x="498" y="190" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
              Primary Driver (Ablated)
            </text>
            <line x1="498" y1="208" x2="654" y2="208" stroke="#FFFFFF" strokeOpacity="0.12" />
            <text x="498" y="232" fill="#F4F4F2" fontSize="12" fontFamily="var(--font-mono), monospace">
              + L_NT-Xent
            </text>
            <text x="498" y="256" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
              Unsupervised Contrastive
            </text>

            {/* Stage 2 Frame: Inference */}
            <rect x="728" y="24" width="372" height="372" fill="#0E0E0E" stroke="#F4F4F2" strokeOpacity="0.28" />
            <text x="748" y="54" fill="#F4F4F2" fontSize="10.5" fontFamily="var(--font-mono), monospace" letterSpacing="1">
              {stageTwoLabel}
            </text>

            {/* Inference Module */}
            <rect x="752" y="108" width="324" height="96" fill="#161616" stroke="#FFFFFF" strokeOpacity="0.24" />
            <text x="772" y="138" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
              ZERO-OVERHEAD DEPLOYMENT
            </text>
            <text x="772" y="164" fill="#F4F4F2" fontSize="12.5" fontFamily="var(--font-mono), monospace">
              Contrastive Branch Removed
            </text>
            <text x="772" y="186" fill="#9A9A9E" fontSize="10" fontFamily="var(--font-mono), monospace">
              Encoder + Classifier Only · Same Latency
            </text>

            {/* Outcome Metrics Box */}
            <rect x="752" y="238" width="324" height="122" fill="#1A1A1A" stroke="#F4F4F2" strokeOpacity="0.5" />
            <text x="772" y="266" fill="#66666B" fontSize="9.5" fontFamily="var(--font-mono), monospace">
              SYNTHETIC-AG (1% LABELS)
            </text>
            <text x="772" y="294" fill="#F4F4F2" fontSize="12" fontFamily="var(--font-mono), monospace">
              Macro-F1 : 0.528 → 0.605
            </text>
            <text x="772" y="318" fill="#F4F4F2" fontSize="12" fontFamily="var(--font-mono), monospace">
              ROC-AUC  : 0.657 → 0.849
            </text>
            <text x="772" y="342" fill="#F4F4F2" fontSize="12" fontFamily="var(--font-mono), monospace">
              FNR      : 0.497 → 0.204
            </text>

            {/* Arrows & Connectors */}
            <g stroke="#F4F4F2" strokeOpacity="0.4" strokeWidth="1.2">
              <line x1="208" y1="138" x2="252" y2="176" />
              <line x1="208" y1="266" x2="252" y2="226" />
              <line x1="436" y1="202" x2="480" y2="202" />
              <line x1="672" y1="156" x2="752" y2="156" />
              <line x1="914" y1="204" x2="914" y2="238" />
            </g>
          </svg>
        )}
      </div>

      <figcaption className="font-mono text-xs tracking-[0.06em] text-[var(--text-muted)]">
        {caption}
      </figcaption>
    </figure>
  );
}
