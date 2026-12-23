/**
 * Single source of truth for the portfolio. Every page reads from this file.
 * Personal responsibilities and internal outcomes come from the résumé; public
 * links establish authorship, team credit or technical context only.
 */

export const site = {
  url: "https://dconcrol.github.io/genie-portfolio",
  title: "Chung-Cheng (Chris) Chiu — Principal AI/ML Engineer",
  description:
    "Principal AI/ML Engineer working on foundation-model infrastructure, distributed systems and evaluation at Apple, Google DeepMind and Google.",
};

export const person = {
  name: "Chung-Cheng (Chris) Chiu",
  shortName: "Chris Chiu",
  headline: "Principal AI/ML Engineer · Foundation Models & Distributed Systems",
  intro:
    "I build the systems engineers use to train, evaluate and serve foundation models. At Apple, Google DeepMind and Google, my work has ranged from recovering interrupted training runs to finding where multimodal models lose track of evidence.",
  linkedin: "https://www.linkedin.com/in/chung-cheng-chiu-34968a34",
  linkedinLabel: "Connect on LinkedIn",
  /** Set to a file in /public to offer a download. Left empty: no public résumé has been supplied. */
  resume: "",
};

/** Set to false to withhold the Apple workstream metric and keep only the technical contribution. */
export const showWorkstreamMetric = true;

export type Source = { label: string; href: string };
export type Diagram = "training" | "evidence" | "bestrq" | "kvcache";

export type Project = {
  slug: string;
  number: string;
  org: string;
  title: string;
  question: string;
  contribution: string;
  result: { label: string; body: string; metric?: { value: string; scope: string } };
  diagram: Diagram;
  diagramCaption: string;
  deeper: { title: string; paragraphs: string[] };
  sources: Source[];
  sourceNote: string;
};

export const projects: Project[] = [
  {
    slug: "restartable-training",
    number: "01",
    org: "Apple",
    title: "Making training experiments easier to restart",
    question: "What should remain compatible when a model or dataset changes?",
    contribution:
      "I worked with research and infrastructure engineers to standardize Python, JAX and AXLearn interfaces for Apple’s 3B on-device model. I defined dataset contracts and checkpoint compatibility rules so engineers could reuse training components across experiments.",
    result: {
      label: "Result from my résumé",
      body: "Experiment setup time fell within the workstream. This measures how long it took to set up an experiment; it is not a measure of recovery time after an interruption.",
      metric: { value: "47%", scope: "less experiment setup time, within the workstream" },
    },
    diagram: "training",
    diagramCaption:
      "Conceptual illustration. Dataset adapters feed one shared training interface; a checkpoint restore path loops back into training.",
    deeper: {
      title: "Why contracts and compatibility rules",
      paragraphs: [
        "When every experiment wires its own data loading and checkpoint handling, a change to the model or the dataset tends to break something downstream, and each team pays the setup cost again.",
        "A dataset contract fixes what an adapter must hand to training, so a new dataset only needs a new adapter. A checkpoint compatibility rule states which changes can restore from an existing checkpoint, so a run can resume without guesswork.",
        "Together they let engineers reuse training components across experiments instead of rebuilding them.",
      ],
    },
    sources: [{ label: "AXLearn: modular large model training on heterogeneous infrastructure (Apple ML Research)", href: "https://machinelearning.apple.com/research/axlearn" }],
    sourceNote: "The AXLearn paper gives framework context. It does not establish the internal metric.",
  },
  {
    slug: "gemini-evidence",
    number: "02",
    org: "Google DeepMind",
    title: "Finding where Gemini loses evidence",
    question: "Did the model miss the evidence or misinterpret it?",
    contribution:
      "I built a Python evaluation harness that paired media with reference transcripts and versioned model outputs. For Gemini 1.5, I moved timestamped evidence through long inputs and added distractors to pinpoint where retrieval and grounding broke down.",
    result: {
      label: "Outcome",
      body: "Comparing media and transcript runs helped separate perception errors from reasoning failures.",
    },
    diagram: "evidence",
    diagramCaption:
      "Illustrative example only, not real results. Move the evidence through a long input and see how the two runs are compared.",
    deeper: {
      title: "How the comparison separates the failures",
      paragraphs: [
        "Each item is run twice: once on the original media and once on a reference transcript of the same content. The question and the evidence are the same in both runs.",
        "If the transcript run succeeds and the media run fails, the model most likely did not perceive the evidence. If both runs fail, the evidence was available in text form, so the failure points to retrieval, grounding or reasoning.",
        "Moving the timestamped evidence to different positions in progressively longer inputs, and adding distractors that look similar, shows where along the input that behaviour starts to break down. Versioned outputs make runs comparable across model versions.",
      ],
    },
    sources: [
      { label: "Gemini: a family of highly capable multimodal models — contributor list (Google DeepMind)", href: "https://deepmind.google/gemini/gemini_1_report.pdf#page=63" },
      { label: "Gemini 1.5: unlocking multimodal understanding across millions of tokens of context (arXiv)", href: "https://arxiv.org/abs/2403.05530" },
    ],
    sourceNote: "The Gemini report establishes team credit. The Gemini 1.5 report provides context only. The implementation description is from my résumé.",
  },
  {
    slug: "best-rq",
    number: "03",
    org: "Google",
    title: "Simplifying multilingual pretraining with BEST-RQ",
    question: "Can a model learn useful speech representations without training a separate quantizer?",
    contribution:
      "I implemented target generation and masked prediction for BEST-RQ using TensorFlow, tf.data and TPUs. Fixed random projections assigned targets without a learned quantizer, simplifying pretraining for multilingual Conformer models.",
    result: {
      label: "Scale",
      body: "Google’s Universal Speech Model, which used this approach, had 2 billion parameters and trained on 12 million hours of speech. Both figures describe the model program, not my individual work.",
    },
    diagram: "bestrq",
    diagramCaption:
      "Two branches: fixed targets are generated from the unmasked features, and the encoder predicts them from masked inputs.",
    deeper: {
      title: "How a random-projection quantizer works",
      paragraphs: [
        "Self-supervised speech models learn by predicting something about audio they cannot see. Many approaches first train a quantizer to turn speech into discrete targets, which adds a second model to train and tune.",
        "BEST-RQ replaces it with a fixed random projection and a fixed random codebook. Each frame of speech features is projected and matched to its nearest codebook entry; that index becomes the target. Neither the projection nor the codebook is ever trained.",
        "The Conformer encoder sees the same features with spans masked out and learns to predict the targets for the masked frames. Because target generation is fixed and cheap, it scales simply across languages and accelerators.",
      ],
    },
    sources: [
      { label: "Self-supervised learning with random-projection quantizer for speech recognition (BEST-RQ, arXiv)", href: "https://arxiv.org/abs/2202.01855" },
      { label: "Google USM: scaling automatic speech recognition beyond 100 languages (arXiv)", href: "https://arxiv.org/abs/2303.01037" },
      { label: "Universal Speech Model project site (Google Research)", href: "https://sites.research.google/usm/" },
    ],
    sourceNote: "",
  },
  {
    slug: "streaming-audio",
    number: "04",
    org: "Apple",
    title: "Streaming audio under a memory budget",
    question: "How do you keep memory bounded as the generated audio gets longer?",
    contribution:
      "I designed temporal and depth decoding components and optimized fixed-window KV caching in C++ for streaming synthesis. The decoder used diffusion Transformers and residual vector quantization to reconstruct audio from semantic tokens.",
    result: {
      label: "Team benchmark",
      body: "The system generated audio at approximately 16× real time with 21 MB of peak runtime memory on Apple silicon using AMX. This measures generation speed: about sixteen seconds of audio per second of compute. It does not measure the delay before playback starts.",
      metric: { value: "≈16×", scope: "real-time generation, 21 MB peak memory (team benchmark)" },
    },
    diagram: "kvcache",
    diagramCaption:
      "A fixed-size cache window slides along the generated sequence, so memory stays flat however long the audio runs.",
    deeper: {
      title: "Why a fixed window bounds memory",
      paragraphs: [
        "A Transformer decoder normally keeps keys and values for every earlier step, so its cache grows with the length of the output. For long-form streaming audio, that growth is the memory problem.",
        "A fixed-window cache keeps only the most recent steps. Older entries are dropped as new ones arrive, so peak memory depends on the window size rather than the length of the audio. The trade-off is that attention can only look back as far as the window.",
        "Generation speed and start-up delay are different measures. A system can generate many times faster than real time and still need time to produce its first audio, so the two should be reported separately.",
      ],
    },
    sources: [{ label: "Memory-efficient audio synthesis with decoupled temporal-depth diffusion Transformers (Apple ML Research)", href: "https://machinelearning.apple.com/research/audio-synthesis-diffusion-transformers" }],
    sourceNote: "",
  },
];

export const notes = [
  {
    title: "GPU serving",
    body: "I compared batching, quantization and KV-cache behavior across PyTorch workloads served with vLLM and NVIDIA Triton. I used p95 latency to reveal trade-offs that average throughput could hide.",
    tags: ["PyTorch", "vLLM", "NVIDIA Triton", "p95 latency"],
  },
  {
    title: "Engineering search",
    body: "I built retrieval and evaluation components for an engineering assistant using LangChain, FAISS, FastAPI and RAGAS. Linking answers to versioned experiment artifacts gave engineers a way to check troubleshooting advice against the underlying run.",
    tags: ["LangChain", "FAISS", "FastAPI", "RAGAS"],
  },
];

export type Role = { org: string; short?: string; title: string; dates: string; start: number; end: number; nested?: boolean };

/** `start`/`end` are fractional years for the timeline only. */
export const roles: Role[] = [
  { org: "Apple", title: "Principal Research Engineer", dates: "Joined March 2024", start: 2024.17, end: 2026.9 },
  { org: "Google DeepMind", short: "DeepMind", title: "Senior Staff Software Engineer", dates: "June 2023 – March 2024", start: 2023.42, end: 2024.17 },
  { org: "Google · Google Brain", short: "Google", title: "Senior Staff Software Engineer", dates: "June 2014 – June 2023", start: 2014.42, end: 2023.42 },
  { org: "USC Institute for Creative Technologies", short: "USC ICT", title: "Graduate Research Assistant", dates: "August 2009 – June 2014", start: 2009.58, end: 2014.42 },
  { org: "Google", title: "Software Engineering Intern", dates: "May – August 2013", start: 2013.33, end: 2013.58, nested: true },
  { org: "Academia Sinica", title: "Research Assistant", dates: "September 2008 – June 2009", start: 2008.67, end: 2009.42 },
];

export type ResearchItem = { title: string; href: string; group: string; about: string; venue: string };

export const research: ResearchItem[] = [
  { group: "Streaming speech recognition", title: "Monotonic Chunkwise Attention", href: "https://research.google/pubs/monotonic-chunkwise-attention/", about: "Attention that can run online, for streaming sequence-to-sequence models.", venue: "ICLR 2018" },
  { group: "Streaming speech recognition", title: "State-of-the-art speech recognition with sequence-to-sequence models", href: "https://research.google/pubs/state-of-the-art-speech-recognition-with-sequence-to-sequence-models/", about: "Improvements that brought attention-based models to production-level recognition quality.", venue: "ICASSP 2018" },
  { group: "Streaming speech recognition", title: "Learning hard alignments with variational inference", href: "https://research.google/pubs/learning-hard-alignments-with-variational-inference/", about: "Training discrete, hard attention alignments with variational methods.", venue: "ICASSP 2017" },
  { group: "Streaming speech recognition", title: "Improving the performance of online neural transducer models", href: "https://research.google/pubs/improving-the-performance-of-online-neural-transducer-models/", about: "Closing the gap between online and full-sequence models.", venue: "ICASSP 2018" },
  { group: "Streaming speech recognition", title: "Bridging the gap between streaming and non-streaming ASR through distillation of an ensemble", href: "https://research.google/pubs/bridging-the-gap-between-streaming-and-non-streaming-automatic-speechrecognition-systems-through-distillation-of-an-ensemble-of-models/", about: "Distilling non-streaming teachers into a streaming student.", venue: "Interspeech 2021" },
  { group: "Streaming speech recognition", title: "Dual-mode ASR: unify and improve streaming ASR with full-context modeling", href: "https://research.google/pubs/dual-mode-asr-unify-and-improve-streaming-asr-with-full-context-modeling/", about: "One model that serves both streaming and full-context recognition.", venue: "ICLR 2021" },
  { group: "Applied speech", title: "Understanding medical conversations", href: "https://www.research.google/blog/understanding-medical-conversations/", about: "Speech recognition for doctor–patient conversations.", venue: "Google Research blog, 2017" },
  { group: "Speech and audio at Apple", title: "Compressing streaming neural audio encoders via latent-space distillation", href: "https://machinelearning.apple.com/research/latent-space-distillation", about: "Making streaming audio encoders smaller by distilling in latent space.", venue: "Apple ML Research, 2026" },
  { group: "Speech and audio at Apple", title: "Talking Turns: benchmarking audio foundation models on turn-taking dynamics", href: "https://machinelearning.apple.com/research/talking-turns", about: "A benchmark for how audio foundation models handle turn-taking in conversation.", venue: "ICLR 2025" },
  { group: "Speech and audio at Apple", title: "Data-centric lessons to improve speech-language pretraining", href: "https://machinelearning.apple.com/research/data-centric-lessons", about: "How data choices shape speech-language pretraining (SpeLangy).", venue: "Apple ML Research, 2025" },
  { group: "Virtual humans", title: "How to Train Your Avatar: a data-driven approach to gesture generation", href: "https://www.khoury.northeastern.edu/~marsella/publications/pdf/ChengIVA11.pdf", about: "Learning gesture generation for virtual characters from data (PDF).", venue: "IVA 2011" },
];

export type Invention = { title: string; id: string; kind: "Granted patent" | "Patent application"; href: string; note?: string };

export const inventions: Invention[] = [
  { title: "Enhanced attention mechanisms", id: "US11210475B2", kind: "Granted patent", href: "https://patents.google.com/patent/US11210475B2" },
  { title: "Recurrent neural networks for online sequence generation", id: "US20200151544A1", kind: "Patent application", href: "https://patents.google.com/patent/US20200151544A1/en", note: "Later granted as US11625572B2" },
  { title: "Two-pass end-to-end speech recognition", id: "AU2020288565B2", kind: "Granted patent", href: "https://patents.google.com/patent/AU2020288565B2/en" },
];

export const education = [
  {
    school: "University of Southern California",
    degree: "Ph.D. in Computer Science",
    body: "Research with Stacy Marsella on machine learning for nonverbal behavior and gesture generation.",
    links: [
      { label: "USC Institute for Creative Technologies publications", href: "https://ict.usc.edu/research/publications/?auth=&limit=25&tgid=5&tsr=&type=&usr=&yr=" },
      { label: "Gesture generation with low-dimensional embeddings (AAMAS 2014, PDF)", href: "https://www.khoury.northeastern.edu/home/marsella/publications/pdf/Chiu_AAMAS14.pdf" },
    ],
  },
  {
    school: "National Tsing Hua University",
    degree: "M.S. in Computer Science",
    body: "Thesis on hierarchical reinforcement learning: decomposing problems and abstracting state so agents can learn in smaller, reusable pieces.",
    links: [
      { label: "Thesis: Problem Decomposition and State Abstraction in Hierarchical Problem Solving", href: "https://scholars.nthu.edu.tw/esploro/outputs/graduate/Problem-Decomposition-and-State-Abstraction-in/9957797986906774" },
    ],
  },
  {
    school: "National Cheng Kung University",
    degree: "B.S. in Computer Science and Information Engineering",
    body: "",
    links: [{ label: "NCKU Department of Computer Science and Information Engineering", href: "https://www.csie.ncku.edu.tw/en/info/" }],
  },
];

export type ChapterKind = "project" | "notes" | "career" | "research" | "education" | "contact";

export type Chapter = { slug: string; number: string; kind: ChapterKind; kicker: string; title: string; summary: string };

export const chapters: Chapter[] = [
  ...projects.map((p) => ({
    slug: p.slug,
    number: p.number,
    kind: "project" as const,
    kicker: p.org,
    title: p.title,
    summary: p.question,
  })),
  { slug: "engineering-notes", number: "05", kind: "notes", kicker: "Notes", title: "Two short engineering notes", summary: "GPU serving trade-offs and search that links back to the run." },
  { slug: "career", number: "06", kind: "career", kicker: "Career", title: "Where the work happened", summary: "Apple, Google DeepMind, Google and research in Los Angeles and Taipei." },
  { slug: "research", number: "07", kind: "research", kicker: "Research", title: "Selected research and inventions", summary: "Streaming speech recognition, speech at Apple, virtual humans and patents." },
  { slug: "education", number: "08", kind: "education", kicker: "Education", title: "Trained in computer science", summary: "USC, National Tsing Hua University and National Cheng Kung University." },
  { slug: "contact", number: "09", kind: "contact", kicker: "Epilogue", title: "Let’s talk", summary: "The best way to reach me is LinkedIn." },
];
