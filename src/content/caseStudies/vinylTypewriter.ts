import type { LocalizedCaseStudy } from "./types";

export const vinylTypewriterCaseStudy: LocalizedCaseStudy = {
  zh: {
    slug: "vinyl-typewriter",
    index: "03",
    pageTitle: "Vinyl Typewriter — 情绪黑胶打字机",
    title: "Vinyl Typewriter",
    subtitle: "面向桌面端的双模式 AI 视听交互应用（写字压黑胶 × 3D 夜谷琴房）",
    summary:
      "通过「纯前端零延迟热路径 + 服务端按需 AI 冷路径」分层架构，将原生 Web Audio 实时合成、Three.js 3D 琴房与 DeepSeek / Tavily 智能压盘编曲融为一体，在治愈不断流的心流体验、可控 Token 成本与上线级网安护栏之间取得平衡。",
    meta: {
      roleLabel: "角色 Role",
      role: "独立产品设计与全栈 Vibe Coding 作者",
      timelineLabel: "周期 Timeline",
      timeline: "2026（已上线）",
      stackLabel: "核心栈 Stack",
      stack: "Next.js · Web Audio API · Three.js · DeepSeek · Tavily · Canvas",
      repoLabel: "开源仓库",
      repoPath: "/Colofuluang/vinyl-typewriter",
      demoLabel: "在线体验",
      demoHost: "vinyl-typewriter.netlify.app",
    },
    sections: {
      context: {
        number: "01",
        heading: "背景与痛点",
        paragraphs: [
          "桌面端写作与情绪记录工具往往只停留在纯文本输入，缺乏即时的听觉与触觉情绪回馈；而市面上常见的 AI 音乐或创意交互网站，动辄把每次交互都塞进大模型或云端生成接口，不仅延迟高、打断心流，还会带来失控的 API 成本与滥用风险。",
          "另一方面，非专业乐手在网页上弹奏钢琴时，常常因为错键、漏拍或复杂的键位映射而频繁卡壳；如果还要支持用户导入本地 MIDI 曲谱或联网找谱，又会立刻面临文件安全、版权合规与间接 Prompt Injection 等真实上线难题。",
        ],
        painPoints: [
          "成本与延迟冲突：高频敲击与视听反馈无法容忍任何网络等待或按次计费的 Token 消耗。",
          "交互容易断流：中文输入法（IME）冲突、钢琴弹错中断或海报导出发白都会瞬间破坏沉浸感。",
          "公网安全与版权风险：开放公网 Demo 必须直面单 IP 刷接口、恶意 MIDI 畸形包以及外部检索注入。",
        ],
      },
      architecture: {
        number: "02",
        heading: "冷热分层架构（Hot / Cold Split）",
        paragraphs: [
          "产品架构的核心原则是「高频体验留在本地，低频语义交给云端」。所有实时听觉与视觉反馈全部跑在浏览器热路径：原生 Web Audio API 合成五声音阶、底鼓与黑胶搓盘声，并用 DynamicsCompressorNode 防止多音叠加爆音；通过 FNV-1a 与 Mulberry32 确定性算法为每段文字生成千人千曲的 Lo-Fi 和弦；Three.js 3D 夜谷舞台采用 next/dynamic 懒加载，本地二进制 .mid 解析与自由简谱解析均在前端完成，文件零上传。",
          "仅当用户主动点击「压制黑胶」或「AI 搜谱/编曲」时，才触发服务端冷路径（/api/press-vinyl 与 /api/compose-score），依次经过单 IP 限流、18 秒总超时控制、输入清洗与 XML 标签隔离、DeepSeek + 可选 Tavily 调用，以及 JSON / MIDI 音域 / 复古色值白名单校验，失败时平滑降级至本地慢板兜底。",
        ],
        figureCaption: "FIG 03 — VINYL TYPEWRITER 纯前端热路径与服务端 AI 冷路径分层架构",
      },
      decisions: {
        number: "03",
        heading: "关键产品决策与权衡",
        intro:
          "作为面向真实公网访问的独立 AI 视听作品，所有取舍都围绕三个指标展开：零延迟心流手感、可预测的云端成本，以及经得起公网检验的安全护栏。",
        tableHeaders: ["产品维度", "常规做法（痛点）", "Vinyl Typewriter 最终取舍", "核心收益"],
        comparisonRows: [
          {
            dimension: "冷热分层架构",
            naiveApproach: "把音效生成、配乐与解析全部放在云端 API 处理",
            chosenDesign: "Web Audio / Three.js / FNV-1a+Mulberry32 / 本地 .mid 解析全走前端热路径；仅压盘与搜谱触发服务端 AI 冷路径",
            productImpact: "高频交互 0 Token、0 网络延迟、文件零上传；云端调用精准收敛",
          },
          {
            dimension: "不断流心流体验",
            naiveApproach: "按真实钢琴键位严格判错，漏拍即卡住；直接截图导出易发白",
            chosenDesign: "写字兼容中文 IME + html-to-image 2x 导出规避 backdrop-filter 发白；3D 琴房解耦物理键与音高，±220ms 宽容窗口 + 0.45 轻柔代奏",
            productImpact: "零乐理基础也能顺畅演奏十二平均律与左手和弦，全程不打断沉浸感",
          },
          {
            dimension: "网安与版权护栏",
            naiveApproach: "上传 .mid 到服务器解析；直接把用户输入和网页摘要拼进 Prompt",
            chosenDesign: "前端限制 ≤1 MB 并校验 MThd 魔数与 VLQ 边界；服务端单 IP 10 次/日限流 + 18s 超时 + XML 隔离 + 白名单校验",
            productImpact: "零文件上传规避版权风险，防御直接与间接 Prompt Injection 与接口刷量",
          },
          {
            dimension: "AI 来源诚实告知",
            naiveApproach: "联网失败或降级时静默伪装成 AI 搜谱成功",
            chosenDesign: "前端清晰标识当前曲谱来源：已联网搜谱 / AI 编曲 / 兜底慢板",
            productImpact: "让用户准确理解每次生成结果的真实来源与能力边界",
          },
        ],
        tradeoffs: [
          {
            index: "DECISION 01",
            title: "冷热分层：把 95% 的视听魅力留在 0 Token 前端热路径",
            tension: "大模型适合理解情绪与编排主题，但绝不适合放在毫秒级按键音效或长时背景乐循环里。",
            alternative: "调用云端音频生成模型为每段文字实时生成 MP3，并在服务端托管曲谱解析。",
            decision: "用 Web Audio API + DynamicsCompressorNode 实时合成五声音阶、底鼓与搓盘声，配合 FNV-1a + Mulberry32 生成确定性千人千曲 Lo-Fi 和弦；3D 夜谷舞台按需 dynamic 加载；仅在压制黑胶封套文案或 AI 搜谱/编曲时才请求 DeepSeek / Tavily。",
            rationale: "既保证了敲下键盘瞬间出声的触觉爽感，又把公网部署的 Token 消耗与服务器压力压到极低水平。",
          },
          {
            index: "DECISION 02",
            title: "治愈不断流：解耦物理键位，用宽容窗口守护音乐心流",
            tension: "传统网页钢琴或音游强调精准判定，稍一走神就会弹错刺耳或被迫停顿，与情绪治愈定位背道而驰。",
            alternative: "强制用户按固定键盘映射对照乐谱按键，漏拍记 Miss 并暂停曲目。",
            decision: "3D 夜谷琴房将物理按键与真实音高完全解耦——用户只需按节奏敲击任意键即可奏响十二平均律（含黑键与左手和弦），设置 ±220ms 宽松判定窗口，漏拍时以 0.45 音量轻柔代奏；写字模式完整兼容中文 IME，并规避 backdrop-filter 导致的 html-to-image 2x 海报导出发白。",
            rationale: "把演奏门槛降为零，让产品重心回归情绪表达与听觉陪伴本身。",
          },
          {
            index: "DECISION 03",
            title: "上线级网安与版权护栏：从本地二进制校验到 XML 防注入",
            tension: "公网开放 AI 接口与外部搜索摘要会同时面临恶意文件解析、API 额度被刷及间接 Prompt Injection。",
            alternative: "省略限流与输入隔离，将 .mid 上传后端解析并直接拼接 Tavily 摘要喂给模型。",
            decision: "本地 .mid 解析严限 ≤ 1 MB 并校验 MThd 魔数与 VLQ 边界（文件绝不离机，零版权存储风险）；服务端 /api/press-vinyl 与 /api/compose-score 实施单 IP 每日 10 次限流与 18 秒总超时自动兜底；用户输入与外部摘要经清洗、截断与 XML 标签隔离，返回结果经 JSON、MIDI 音域与复古色值白名单校验。",
            rationale: "即使面对公网真实流量与边界输入，也能稳定守住安全底线并诚实区分已联网搜谱、AI 编曲与兜底慢板。",
          },
        ],
      },
      solution: {
        number: "04",
        heading: "方案展示与边界说明",
        demoImage: {
          src: "/photos/vinyl-typewriter-demo.webp",
          alt: "Vinyl Typewriter 3D 夜谷琴房实机演示截图（本地 MIDI 导入与节奏飞行）",
          caption: "FIG 04 — 3D 夜谷琴房实机演示（本地 MIDI 导入与任意键节奏飞行）",
        },
        highlightsTitle: "已上线验证的核心能力",
        highlights: [
          "双模式无缝切换：支持「写字压黑胶」（三套复古主题、中文 IME 兼容、黑胶搓盘交互与 2x 高清黑胶海报导出）与「3D 夜谷琴房」（Three.js 沉浸舞台、任意键踩拍、本地 .mid 与自由简谱导入）。",
          "零爆音实时音频引擎：基于原生 Web Audio API 合成多轨音色并经 DynamicsCompressorNode 动态压限，无需加载庞大外部采样包即可在桌面浏览器流畅运行。",
          "全链路降级与来源透明：单 IP 限流、18 秒超时或外部检索不可用时自动切换至兜底慢板，并向用户明确标注「已联网搜谱 / AI 编曲 / 兜底慢板」。",
        ],
        boundariesTitle: "明确的能力边界与取舍",
        boundaries: [
          "产品优先面向桌面端实体键盘与大屏视听体验设计，移动端触屏暂非核心打字与弹奏场景。",
          "本地 .mid 解析仅支持标准 SMF 结构且单文件上限 1 MB，超规格或非标编码文件会被前端主动拦截提示。",
          "AI 搜谱依赖实时检索质量与 18 秒超时预算，冷门曲目在无法检索到可靠旋律时将诚实回退至 AI 编曲或兜底慢板。",
        ],
      },
      reflection: {
        number: "05",
        heading: "复盘与演进方向",
        paragraphs: [
          "Vinyl Typewriter 是一次把「产品审美、交互心流与安全工程」同时拉满的 0-to-1 独立实践。它验证了一个对 AI 产品经理尤为重要的判断：真正高级的 AI 应用并不靠处处显摆大模型，而是把确定性体验做到极致丝滑，只在最能创造情绪价值与语义惊喜的节点精准引入 AI。",
          "如果继续迭代，我会重点推进三个方向：",
        ],
        nextSteps: [
          "扩展可分享的黑胶唱片短链卡片，让压制出的文字、配色与确定性种子旋律可跨设备还原试听。",
          "在 3D 夜谷琴房中增加更多环境声层（如雨声、壁炉底噪）与柔和视觉节拍引导。",
          "引入结构化匿名埋点，量化双模式停留时长、海报导出率与冷路径兜底触发比例以持续调优体验。",
        ],
      },
    },
    navigation: {
      backToWork: "← 返回精选项目",
      backToHome: "← 返回首页",
      nextProjectLabel: "下一个案例",
      nextSlug: "devflow-ai",
      nextTitle: "DevFlow AI",
      nextIndex: "01",
    },
  },
  en: {
    slug: "vinyl-typewriter",
    index: "03",
    pageTitle: "Vinyl Typewriter — Dual-Mode AI Audio-Visual App",
    title: "Vinyl Typewriter",
    subtitle: "Desktop Dual-Mode AI Audio-Visual App (Vinyl Typewriter × 3D Piano Room)",
    summary:
      "Pairs a tactile vinyl-pressing writing studio with a 3D night-valley piano room using a strict client-hot / server-cold architecture—balancing zero-latency feel, predictable token spend, and production-grade security guardrails.",
    meta: {
      roleLabel: "Role",
      role: "Independent Product Designer & Full-Stack Vibe Coder",
      timelineLabel: "Timeline",
      timeline: "2026 (Live)",
      stackLabel: "Stack",
      stack: "Next.js · Web Audio API · Three.js · DeepSeek · Tavily · Canvas",
      repoLabel: "GitHub",
      repoPath: "/Colofuluang/vinyl-typewriter",
      demoLabel: "Live Demo",
      demoHost: "vinyl-typewriter.netlify.app",
    },
    sections: {
      context: {
        number: "01",
        heading: "Context & Problem",
        paragraphs: [
          "Desktop journaling tools rarely offer immediate sonic and tactile emotional feedback, while many AI creative web apps route every interaction through cloud endpoints—introducing latency spikes, broken flow, and runaway token costs.",
          "Meanwhile, casual users trying web pianos stumble over strict key-to-pitch mappings and missed beats, and supporting local MIDI files or web score lookup immediately surfaces real production concerns around binary safety, copyright exposure, and indirect prompt injection.",
        ],
        painPoints: [
          "Latency vs. cost tension: keystroke audio and ambient music cannot tolerate cloud round-trips or per-keystroke token billing.",
          "Fragile immersion: Chinese IME conflicts, jarring wrong-note stops, or washed-out poster exports instantly break creative flow.",
          "Public demo security: open endpoints must defend against IP abuse, malformed MIDI uploads, and prompt injection via web snippets.",
        ],
      },
      architecture: {
        number: "02",
        heading: "Hot / Cold Split Architecture",
        paragraphs: [
          "The architecture keeps high-frequency sensory feedback 100% local on the client hot path: native Web Audio API synthesizes pentatonic notes, kick drums, and vinyl scratches through a DynamicsCompressorNode to prevent clipping; FNV-1a + Mulberry32 deterministically generates unique Lo-Fi chord progressions per text; Three.js loads lazily via next/dynamic; and both binary .mid parsing and freeform numbered-notation parsing run locally with zero file uploads.",
          "Only explicit user actions—pressing a vinyl sleeve or requesting AI score search/composition—invoke the server cold path (/api/press-vinyl and /api/compose-score), guarded by per-IP rate limiting, an 18s total timeout with automatic fallback, input sanitization with XML tag isolation, DeepSeek + optional Tavily, and strict JSON / MIDI range / vintage palette whitelists.",
        ],
        figureCaption: "FIG 03 — VINYL TYPEWRITER CLIENT HOT PATH & SERVER AI COLD PATH ARCHITECTURE",
      },
      decisions: {
        number: "03",
        heading: "Key Decisions & Trade-offs",
        intro:
          "Shipping a public audio-visual AI demo required balancing three pillars simultaneously: uninterrupted musical flow, bounded API economics, and real-world security hygiene.",
        tableHeaders: ["Dimension", "Naive Pattern", "Chosen Design", "Product Impact"],
        comparisonRows: [
          {
            dimension: "Hot / Cold Split",
            naiveApproach: "Route audio generation and score parsing through cloud APIs",
            chosenDesign: "Web Audio, Three.js, FNV-1a+Mulberry32 & local .mid parsing on client hot path; DeepSeek/Tavily strictly on server cold path",
            productImpact: "0 tokens, 0ms latency, zero file uploads on high-frequency play; tight API spend",
          },
          {
            dimension: "Unbroken Flow UX",
            naiveApproach: "Strict piano key-to-pitch grading that halts on missed notes; naive DOM capture",
            chosenDesign: "IME-safe writing + 2x html-to-image export avoiding backdrop-filter washout; decoupled keys, ±220ms window & 0.45 gentle auto-assist",
            productImpact: "Anyone plays full 12-TET melodies & left-hand chords smoothly without breaking immersion",
          },
          {
            dimension: "Security & Copyright",
            naiveApproach: "Upload .mid to backend; concatenate user text and web snippets directly into prompts",
            chosenDesign: "Client-side .mid <=1 MB with MThd & VLQ checks; 10/day/IP rate limit, 18s timeout, XML isolation & output whitelists",
            productImpact: "Zero copyright storage risk; mitigates direct/indirect prompt injection and endpoint abuse",
          },
          {
            dimension: "Honest Source Labeling",
            naiveApproach: "Silently mask search failures or fallbacks as live AI search results",
            chosenDesign: "Explicitly distinguishes Web-Searched Score / AI Composed / Fallback Adagio in UI",
            productImpact: "Builds user trust through transparent provenance on every generated score",
          },
        ],
        tradeoffs: [
          {
            index: "DECISION 01",
            title: "Hot / Cold Split: Keeping 95% of the Magic on a 0-Token Hot Path",
            tension: "LLMs excel at mood synthesis and score curation, not millisecond keystroke audio or continuous ambient loops.",
            alternative: "Call cloud audio generation APIs for every journal entry and parse uploaded MIDI files server-side.",
            decision: "Synthesize pentatonic tones, kicks, and vinyl scratches locally via Web Audio API + DynamicsCompressorNode, derive deterministic Lo-Fi chords with FNV-1a + Mulberry32, lazy-load Three.js via next/dynamic, and reserve DeepSeek/Tavily strictly for on-demand vinyl pressing and score lookup.",
            rationale: "Delivers instantaneous tactile feedback while keeping public demo hosting costs predictable and low.",
          },
          {
            index: "DECISION 02",
            title: "Unbroken Musical Flow: Decoupling Physical Keys from Pitch",
            tension: "Traditional web pianos punish beginners with dissonant wrong notes or rhythm-game stops, undermining a calming experience.",
            alternative: "Enforce rigid keyboard-to-note mappings and pause playback whenever a beat is missed.",
            decision: "Decouple physical keys from true pitch in the 3D piano room—any key tapped in rhythm triggers accurate 12-TET notes (including accidentals and left-hand chords) within a forgiving ±220ms window, with 0.45-volume gentle auto-assist on missed beats; keep writing mode IME-safe and avoid backdrop-filter washout during 2x html-to-image poster export.",
            rationale: "Removes music-theory friction so users stay immersed in mood and rhythm.",
          },
          {
            index: "DECISION 03",
            title: "Production Guardrails: Local Binary Validation to XML Isolation",
            tension: "Public AI endpoints combined with external web retrieval invite quota exhaustion, malformed files, and indirect prompt injection.",
            alternative: "Ship an unthrottled demo API and splice raw Tavily snippets directly into system prompts.",
            decision: "Keep .mid parsing strictly client-side (<= 1 MB, verifying MThd magic bytes and VLQ bounds for zero server storage/copyright risk); enforce 10/day/IP rate limits and an 18s total timeout with automatic fallback on both API routes; sanitize, truncate, and wrap user text and web snippets in XML tags; validate JSON, MIDI pitch bounds, and vintage color whitelists server-side.",
            rationale: "Protects public availability while honestly labeling Web-Searched, AI Composed, and Fallback Adagio results.",
          },
        ],
      },
      solution: {
        number: "04",
        heading: "Solution & Boundaries",
        demoImage: {
          src: "/photos/vinyl-typewriter-demo.webp",
          alt: "Vinyl Typewriter 3D night-valley piano room live demo screenshot",
          caption: "FIG 04 — 3D NIGHT-VALLEY PIANO ROOM LIVE DEMO (LOCAL MIDI IMPORT & RHYTHM FLIGHT)",
        },
        highlightsTitle: "Live Verified Capabilities",
        highlights: [
          "Seamless dual modes: Writing-to-Vinyl (3 vintage themes, Chinese IME support, vinyl scratch interaction, 2x poster export) and 3D Night-Valley Piano Room (lazy-loaded Three.js stage, any-key rhythm play, local .mid and numbered-notation import).",
          "Clip-free native audio engine: Multi-layer Web Audio synthesis leveled by DynamicsCompressorNode without bulky external soundfont downloads.",
          "Transparent degradation: Rate limits, 18s timeouts, or search misses fall back gracefully to a gentle adagio with explicit provenance tags.",
        ],
        boundariesTitle: "Explicit System Boundaries",
        boundaries: [
          "Designed primarily for desktop physical keyboards and widescreen audio-visual immersion rather than mobile touch typing.",
          "Local .mid parser accepts standard SMF files up to 1 MB and rejects oversized or malformed binaries client-side.",
          "Live score lookup is bounded by web retrieval quality and the 18s timeout budget, honestly falling back to AI composition or fallback adagio for obscure titles.",
        ],
      },
      reflection: {
        number: "05",
        heading: "Reflection & Next Steps",
        paragraphs: [
          "Vinyl Typewriter proved that tasteful AI products rarely put LLMs everywhere—instead, they engineer deterministic local craft to perfection and invoke AI selectively where semantic surprise adds genuine emotional value.",
          "Next roadmap directions:",
        ],
        nextSteps: [
          "Add shareable vinyl permalink cards that deterministically reconstruct the text, vintage palette, and seeded Lo-Fi chord loop across devices.",
          "Layer optional ambient textures (rain, vinyl crackle presets) and subtle visual beat cues in the 3D piano room.",
          "Instrument privacy-safe telemetry to track mode retention, poster export rates, and cold-path fallback frequency.",
        ],
      },
    },
    navigation: {
      backToWork: "← Back to Selected Work",
      backToHome: "← Back to Home",
      nextProjectLabel: "Next Case Study",
      nextSlug: "devflow-ai",
      nextTitle: "DevFlow AI",
      nextIndex: "01",
    },
  },
};
