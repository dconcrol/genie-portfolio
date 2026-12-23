/**
 * Single source of truth for every piece of personal content on the site.
 * Edit this file to update copy, roles, projects, research or contact details.
 * Personal responsibilities and internal outcomes come from the résumé; public
 * sources are linked only for authorship, team credit or technical context.
 */

export const site = {
  url: "https://dconcrol.github.io/genie-portfolio",
  title: "Chung-Cheng (Chris) Chiu — Principal AI/ML Engineer",
  description:
    "Principal AI/ML Engineer working on foundation models and distributed systems. I build the systems engineers use to train, evaluate and serve foundation models — at Apple, Google DeepMind and Google.",
};

export const person = {
  name: "Chris Chiu",
  fullName: "Chung-Cheng (Chris) Chiu",
  role: "Principal AI/ML Engineer",
  positioning: "Principal AI/ML Engineer · Foundation Models & Distributed Systems",
  credential: "Ph.D. Computer Science",
  location: "Palo Alto, California",
  email: "c.chiuwork555@gmail.com",
  linkedin: "https://www.linkedin.com/in/chung-cheng-chiu-34968a34",
  linkedinLabel: "linkedin.com/in/chung-cheng-chiu",
  resumePdf: "/resume/Chris-Chiu-Resume.pdf",
  availability: "Open to new opportunities",
  intro:
    "I build the systems engineers use to train, evaluate and serve foundation models. At Apple, Google DeepMind and Google, my work has ranged from recovering interrupted training runs to finding where multimodal models lose track of evidence.",
  focus: ["Foundation-model infrastructure", "Distributed training", "Evaluation", "Speech & audio"],
};

export const principles = [
  { title: "Reusable over one-off", body: "Shared components, dataset contracts and checkpoint compatibility so teams stop rebuilding experiment infrastructure." },
  { title: "Measured, not assumed", body: "Versioned evaluation suites, human review, controlled benchmarks and error analysis before anything ships." },
  { title: "Fast where it counts", body: "Inference engineered against real budgets — latency, memory, throughput — from Apple silicon to GPU serving." },
];

export type Source = { label: string; href: string; note?: string };

export type Role = {
  company: string;
  /** Shorter name used where space is tight (e.g. the timeline on phones). */
  short?: string;
  title: string;
  start: string;
  end: string;
  startYear: number;
  endYear: number;
  location: string;
  mode: string;
  team?: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: "Apple",
    title: "Principal Research Engineer",
    start: "Mar 2024",
    end: "Present",
    startYear: 2024.2,
    endYear: 2026.95,
    location: "Cupertino, CA",
    mode: "Full time · Onsite",
    summary:
      "Leading foundation-model engineering across training, evaluation and resource-constrained deployment — from distributed JAX workflows on Cloud TPU to streaming speech synthesis on Apple Silicon.",
    highlights: [
      "Led foundation-model engineering, defining reusable Python, JAX and AXLearn components for Transformer development, dataset adapters and checkpoint compatibility to reduce duplicated experimentation infrastructure.",
      "Architected Siri Expressive Voices streaming synthesis in C++ — semantic tokens to RVQ acoustic codebooks through diffusion Transformers, bounded KV caches and Apple Silicon AMX optimisation — for a published 16× real-time generation benchmark.",
      "Designed distributed training workflows with Docker, Kubernetes, GKE and Cloud TPU, using Terraform, JAX/XLA partitioning, mixed precision and sharded checkpoints to improve accelerator utilisation, restartability and reproducibility.",
      "Engineered Apache Beam and Dataflow dataset pipelines with schema validation, deduplication, source-disjoint sampling and synthetic-data quality checks for reproducible multimodal training and evaluation sets.",
      "Prototyped retrieval-augmented engineering assistants with LangChain, Hugging Face embeddings, FAISS and FastAPI, evaluated with RAGAS and grounded in versioned documentation and experiment artifacts.",
      "Designed LangGraph diagnostic agents with MCP tool interfaces, typed state, checkpoint recovery, bounded retries and human approvals to streamline investigation of failed distributed training runs.",
      "Evaluated serving architectures with C++, vLLM, NVIDIA Triton and CUDA — continuous batching, quantisation, KV-cache utilisation and p95 latency — to find configurations meeting throughput and memory constraints.",
      "Established model-release validation through the MLflow registry, CI/CD and versioned evaluation suites with regression tests, human-reviewed examples, performance budgets and rollback criteria.",
    ],
    stack: ["JAX", "AXLearn", "C++", "Cloud TPU", "Kubernetes", "LangGraph", "vLLM", "MLflow"],
  },
  {
    company: "Google DeepMind",
    title: "Senior Staff Software Engineer",
    start: "Jun 2023",
    end: "Mar 2024",
    startYear: 2023.45,
    endYear: 2024.2,
    location: "Mountain View, CA",
    mode: "Full time · Onsite",
    summary:
      "Built the evaluation backbone for Gemini multimodal foundation models — benchmarks, analytics and quality gates that told researchers exactly where models were failing.",
    highlights: [
      "Built Python evaluation infrastructure for Gemini multimodal models, separating input-understanding failures from reasoning and grounding errors so researchers could prioritise targeted improvements.",
      "Designed Gemini 1.5 long-context benchmarks with controlled evidence positions, timestamped media and distractor segments, measuring correctness and grounding across progressively larger contexts.",
      "Profiled distributed JAX/XLA training on TPUs — input stalls, activation memory, checkpoint restoration and evaluation reproducibility — to isolate infrastructure bottlenecks.",
      "Developed SQL, BigQuery and pandas evaluation analytics producing error distributions, subgroup comparisons and reproducible quality reports for model selection.",
      "Designed evaluation services with FastAPI, Docker and Vertex AI, standardising request schemas, model-version selection, timeouts and structured result logging.",
      "Established model quality gates using human-in-the-loop review, LLM-as-judge comparisons, bias assessment and stratified error analysis to support release-readiness decisions.",
    ],
    stack: ["Gemini", "JAX/XLA", "TPU", "BigQuery", "FastAPI", "Vertex AI", "LLM-as-Judge"],
  },
  {
    company: "Google",
    title: "Senior Staff Software Engineer",
    start: "Jun 2014",
    end: "Jun 2023",
    startYear: 2014.45,
    endYear: 2023.45,
    location: "Mountain View, CA",
    mode: "Full time · Onsite",
    team: "Google Brain",
    summary:
      "Nine years on speech, translation and ML infrastructure — from self-supervised pretraining for the Universal Speech Model to streaming, on-device recognition.",
    highlights: [
      "Designed BEST-RQ self-supervised pretraining for the Universal Speech Model — fixed random-projection codebooks, masked prediction and multilingual sampling to scale Conformer training without learned tokenizers.",
      "Developed two-pass on-device ASR with streaming RNN-T beam search, LAS rescoring and C++ inference, tuning for accuracy, latency and mobile memory with TensorFlow Lite.",
      "Developed sequence-to-sequence models for simultaneous machine translation with monotonic attention, balancing quality, latency and compute in streaming inference.",
      "Built feature-engineering and batch ETL workflows with PySpark, Apache Beam, Dataflow and BigQuery — partitioning, deduplication, dataset versioning and quality checks.",
      "Built predictive classification and confidence-estimation baselines with scikit-learn and XGBoost, using calibrated probabilities and temporal holdouts to prioritise data collection.",
      "Implemented reusable ML lifecycle workflows with TFX, TensorBoard, Kubernetes and CI/CD to reduce configuration drift and support reliable regression testing.",
    ],
    stack: ["TensorFlow", "TPU", "Conformer", "RNN-T", "TF Lite", "Apache Beam", "TFX"],
  },
  {
    company: "USC Institute for Creative Technologies",
    short: "USC ICT",
    title: "Graduate Research Assistant",
    start: "Aug 2009",
    end: "Jun 2014",
    startYear: 2009.6,
    endYear: 2014.45,
    location: "Playa Vista, CA",
    mode: "Part time · Hybrid",
    summary:
      "Doctoral research on generative models of human motion and behaviour, so virtual characters could move and gesture with coherent, personalised variation.",
    highlights: [
      "Engineered conditional deep generative models for motion synthesis using temporal deep belief networks, preserving the relationship between movement style and temporal structure.",
      "Developed predictive models of human behaviour using time-series clustering, temporal correlations and statistical feature extraction.",
      "Implemented interactive ML applications on Google App Engine, connecting online preference feedback to generative motion parameters and browser-based animation.",
      "Designed online-learning experiments with pairwise user preferences and held-out evaluation to assess adaptation, stability and perceived realism.",
      "Built Python, NumPy, SciPy and MATLAB motion-capture pipelines and compared low-dimensional representations for gesture generation.",
    ],
    stack: ["Deep Belief Networks", "Time Series", "Python", "MATLAB", "App Engine"],
  },
  {
    company: "Google",
    title: "Software Engineering Intern",
    start: "May 2013",
    end: "Aug 2013",
    startYear: 2013.35,
    endYear: 2013.65,
    location: "Mountain View, CA",
    mode: "Internship · Remote",
    summary:
      "Designed a scalable machine-learning approach for AdSense demographic inference and integrated it into the production pipeline.",
    highlights: [
      "Designed an ML approach for AdSense demographic inference over high-cardinality behavioural signals that improved on existing inference methods.",
      "Implemented distributed MapReduce processing for feature aggregation and user-level inference, integrated into production code.",
      "Extended Google’s ABE machine-learning framework with its infrastructure team, enabling reuse by internal engineering teams.",
    ],
    stack: ["MapReduce", "Distributed ML", "Production integration"],
  },
  {
    company: "Academia Sinica",
    title: "Research Assistant",
    start: "Sep 2008",
    end: "Jun 2009",
    startYear: 2008.7,
    endYear: 2009.45,
    location: "Taipei, Taiwan",
    mode: "Part time · Onsite",
    summary:
      "Early research across predictive modelling, imitation learning, computer vision and reinforcement learning.",
    highlights: [
      "Developed an account-inactivity prediction algorithm from login durations and behavioural sequences, reaching 90% prediction accuracy on a commercial online game.",
      "Engineered autonomous racing agents with sparse Bayesian and locally weighted regression, learning continuous control from demonstrations.",
      "Designed computer-vision and layout-optimisation algorithms that placed speech balloons in automatically generated game comics.",
      "Investigated efficient MDP value-function approximation to make policy evaluation more tractable.",
    ],
    stack: ["Supervised Learning", "Bayesian Regression", "Computer Vision", "RL"],
  },
];

export type SkillStage = {
  stage: string;
  verb: string;
  title: string;
  items: string[];
};

export const skills: SkillStage[] = [
  {
    stage: "01",
    verb: "Collect",
    title: "Data engineering & distributed systems",
    items: ["Apache Beam", "Dataflow", "BigQuery", "Apache Spark", "PySpark", "MapReduce", "TFRecord", "tf.data", "SQL", "ETL"],
  },
  {
    stage: "02",
    verb: "Curate",
    title: "ML data, evaluation & responsible AI",
    items: ["Synthetic Data", "Dataset Curation", "Pseudo-Labeling", "Human-in-the-Loop", "LLM-as-Judge", "RAGAS", "Model Evaluation", "Bias Assessment", "Experiment Design", "Error Analysis"],
  },
  {
    stage: "03",
    verb: "Model",
    title: "Programming & machine learning",
    items: ["Python", "C++", "SQL", "PyTorch", "TensorFlow", "JAX", "Hugging Face Transformers", "scikit-learn", "XGBoost", "NumPy", "pandas", "SciPy", "MATLAB", "Predictive Modeling", "Statistical Learning"],
  },
  {
    stage: "04",
    verb: "Scale",
    title: "Model serving & distributed AI",
    items: ["AXLearn", "XLA", "Cloud TPU", "CUDA", "vLLM", "NVIDIA Triton", "Mixed Precision", "Quantization", "KV Caching", "Apple AMX", "TensorFlow Lite"],
  },
  {
    stage: "05",
    verb: "Reason",
    title: "Generative AI, agents & retrieval",
    items: ["LLMs", "Gemini", "Apple Foundation Models", "RAG", "LangChain", "LangGraph", "MCP", "FAISS", "Embeddings", "Semantic Search", "Vector Search", "Transformers", "Speech and Audio AI"],
  },
  {
    stage: "06",
    verb: "Ship",
    title: "MLOps & cloud engineering",
    items: ["MLflow", "TensorBoard", "TFX", "Docker", "Kubernetes", "GKE", "Terraform", "CI/CD", "Model Registry", "Experiment Tracking"],
  },
  {
    stage: "07",
    verb: "Architect",
    title: "Cloud, APIs & software architecture",
    items: ["GCP", "Vertex AI", "Cloud Storage", "App Engine", "FastAPI", "REST APIs", "Distributed Systems", "System Design", "Technical Direction"],
  },
];

export type Diagram = "training" | "evidence" | "bestrq" | "kvcache";

export type Featured = {
  id: string;
  org: string;
  title: string;
  question: string;
  contribution: string;
  result: { label: string; value?: string; text: string; note?: string };
  details: string[];
  diagram: Diagram;
  diagramNote: string;
  sources: Source[];
  stack: string[];
};

/** The four featured projects, in display order. */
export const featured: Featured[] = [
  {
    id: "restartable-training",
    org: "Apple",
    title: "Making training experiments easier to restart",
    question: "What should remain compatible when a model or dataset changes?",
    contribution:
      "I worked with research and infrastructure engineers to standardize Python, JAX and AXLearn interfaces for Apple’s 3B on-device model. I defined dataset contracts and checkpoint compatibility rules so engineers could reuse training components across experiments.",
    result: {
      label: "Result",
      value: "47%",
      text: "Experiment setup time fell by 47% within the workstream.",
      note: "Measured on setup time within this workstream. Recovery time is a separate measure.",
    },
    details: [
      "The shared layer covered reusable Python, JAX and AXLearn components for Transformer development, dataset adapters and checkpoint compatibility, so experiments stopped duplicating their own infrastructure.",
      "Around it, I designed distributed training workflows with Docker, Kubernetes, GKE and Cloud TPU, using Terraform, JAX/XLA partitioning, mixed precision and sharded checkpoints to improve accelerator utilisation, restartability and reproducibility.",
    ],
    diagram: "training",
    diagramNote: "Conceptual illustration. The AXLearn paper gives framework context; it does not report the internal metric above.",
    sources: [{ label: "AXLearn: modular large-model training — Apple Machine Learning Research", href: "https://machinelearning.apple.com/research/axlearn", note: "Framework context" }],
    stack: ["Python", "JAX", "AXLearn", "Cloud TPU", "Kubernetes", "Terraform"],
  },
  {
    id: "gemini-evidence",
    org: "Google DeepMind",
    title: "Finding where Gemini loses evidence",
    question: "Did the model miss the evidence or misinterpret it?",
    contribution:
      "I built a Python evaluation harness that paired media with reference transcripts and versioned model outputs. For Gemini 1.5, I moved timestamped evidence through long inputs and added distractors to pinpoint where retrieval and grounding broke down.",
    result: {
      label: "Outcome",
      text: "Comparing media and transcript runs helped separate perception errors from reasoning failures.",
    },
    details: [
      "The benchmarks controlled evidence position, timestamped media and distractor segments, and measured answer correctness and grounding across progressively larger contexts.",
      "SQL, BigQuery and pandas analytics turned runs into error distributions, subgroup comparisons and reproducible quality reports. Quality gates combined human-in-the-loop review, LLM-as-judge comparisons, bias assessment and stratified error analysis to support release-readiness decisions.",
    ],
    diagram: "evidence",
    diagramNote: "Illustrative example only. It shows the method, not real results or scores.",
    sources: [
      { label: "Gemini technical report — contributor list", href: "https://deepmind.google/gemini/gemini_1_report.pdf#page=63", note: "Team credit" },
      { label: "Gemini 1.5 technical report (arXiv)", href: "https://arxiv.org/abs/2403.05530", note: "Context" },
    ],
    stack: ["Python", "Gemini", "BigQuery", "pandas", "FastAPI", "Vertex AI"],
  },
  {
    id: "best-rq",
    org: "Google",
    title: "Simplifying multilingual pretraining with BEST-RQ",
    question: "Can a model learn useful speech representations without training a separate quantizer?",
    contribution:
      "I implemented target generation and masked prediction for BEST-RQ using TensorFlow, tf.data and TPUs. Fixed random projections assigned targets without a learned quantizer, simplifying pretraining for multilingual Conformer models.",
    result: {
      label: "Scale",
      value: "2B · 12M h",
      text: "Google’s Universal Speech Model had 2 billion parameters and trained on 12 million hours of speech.",
      note: "Both figures describe the Universal Speech Model program, not my individual contribution.",
    },
    details: [
      "Targets come from a frozen random projection and a fixed random codebook: each speech frame is projected and assigned the nearest codebook entry. Nothing in that branch is trained.",
      "The encoder sees masked inputs and learns to predict those target IDs at the masked frames. Combined with multilingual sampling, this scaled Conformer pretraining without depending on a learned tokenizer.",
    ],
    diagram: "bestrq",
    diagramNote: "Conceptual illustration of the two branches.",
    sources: [
      { label: "BEST-RQ: self-supervised learning with random-projection quantizer (arXiv)", href: "https://arxiv.org/abs/2202.01855" },
      { label: "Google USM: Universal Speech Model (arXiv)", href: "https://arxiv.org/abs/2303.01037" },
      { label: "Universal Speech Model project site", href: "https://sites.research.google/usm/" },
    ],
    stack: ["TensorFlow", "tf.data", "TPU", "Conformer"],
  },
  {
    id: "streaming-synthesis",
    org: "Apple",
    title: "Streaming audio under a memory budget",
    question: "How do you keep memory bounded as the generated audio gets longer?",
    contribution:
      "I designed temporal and depth decoding components and optimized fixed-window KV caching in C++ for streaming synthesis. The decoder used diffusion Transformers and residual vector quantization to reconstruct audio from semantic tokens.",
    result: {
      label: "Team benchmark",
      value: "≈16×",
      text: "The system generated audio at approximately 16× real time with 21 MB of peak runtime memory on Apple silicon using AMX.",
      note: "This measures generation speed. It does not measure the delay before playback starts.",
    },
    details: [
      "A fixed attention window means the KV cache holds a bounded number of recent steps: as new audio is generated, the oldest entries leave the window, so memory stays flat however long the output runs.",
      "Semantic tokens are mapped to residual-vector-quantized acoustic codebooks through diffusion Transformers, with execution optimised for Apple silicon AMX.",
    ],
    diagram: "kvcache",
    diagramNote: "Conceptual illustration of a fixed-window cache.",
    sources: [{ label: "Memory-efficient audio synthesis with diffusion Transformers — Apple Machine Learning Research", href: "https://machinelearning.apple.com/research/audio-synthesis-diffusion-transformers" }],
    stack: ["C++", "Diffusion Transformers", "RVQ", "KV caching", "Apple AMX"],
  },
];

/** Short engineering notes: first-person résumé accounts, internal systems kept schematic. */
export const notes = [
  {
    title: "GPU serving",
    body: "I compared batching, quantization and KV-cache behavior across PyTorch workloads served with vLLM and NVIDIA Triton. I used p95 latency to reveal trade-offs that average throughput could hide.",
  },
  {
    title: "Engineering search",
    body: "I built retrieval and evaluation components for an engineering assistant using LangChain, FAISS, FastAPI and RAGAS. Linking answers to versioned experiment artifacts gave engineers a way to check troubleshooting advice against the underlying run.",
  },
];

export type Research = {
  title: string;
  href: string;
  kind: "Paper" | "Patent" | "Patent application" | "Thesis" | "Talk" | "Research blog";
  where: string;
  /** Chapter slug the item belongs to. */
  era: string;
};

/** Selected research, patents and talks. Featured-project sources are not repeated here. */
export const research: Research[] = [
  { kind: "Thesis", title: "Problem Decomposition and State Abstraction in Hierarchical Problem Solving", where: "M.S. thesis · National Tsing Hua University", href: "https://scholars.nthu.edu.tw/esploro/outputs/graduate/Problem-Decomposition-and-State-Abstraction-in/9957797986906774", era: "origins" },
  { kind: "Paper", title: "How to Train Your Avatar", where: "USC Institute for Creative Technologies", href: "https://www.khoury.northeastern.edu/~marsella/publications/pdf/ChengIVA11.pdf", era: "motion" },
  { kind: "Paper", title: "Gesture Generation with Low-Dimensional Embeddings", where: "USC Institute for Creative Technologies", href: "https://www.khoury.northeastern.edu/home/marsella/publications/pdf/Chiu_AAMAS14.pdf", era: "motion" },
  { kind: "Paper", title: "Acting the Part", where: "USC Institute for Creative Technologies", href: "https://ict.usc.edu/research/publications/?auth=&limit=2&tgid=8&tsr=&type=&usr=&yr=", era: "motion" },
  { kind: "Paper", title: "State-of-the-art Speech Recognition with Sequence-to-Sequence Models", where: "Google Research", href: "https://research.google/pubs/state-of-the-art-speech-recognition-with-sequence-to-sequence-models/", era: "listening" },
  { kind: "Paper", title: "Monotonic Chunkwise Attention", where: "Google Research", href: "https://research.google/pubs/monotonic-chunkwise-attention/", era: "listening" },
  { kind: "Paper", title: "Learning Hard Alignments with Variational Inference", where: "Google Research", href: "https://research.google/pubs/learning-hard-alignments-with-variational-inference/", era: "listening" },
  { kind: "Paper", title: "Improving the Performance of Online Neural Transducer Models", where: "Google Research", href: "https://research.google/pubs/improving-the-performance-of-online-neural-transducer-models/", era: "listening" },
  { kind: "Paper", title: "Bridging the Gap Between Streaming and Non-Streaming ASR Systems through Distillation of an Ensemble of Models", where: "Google Research", href: "https://research.google/pubs/bridging-the-gap-between-streaming-and-non-streaming-automatic-speechrecognition-systems-through-distillation-of-an-ensemble-of-models/", era: "listening" },
  { kind: "Paper", title: "Dual-mode ASR: Unify and Improve Streaming ASR with Full-context Modeling", where: "Google Research", href: "https://research.google/pubs/dual-mode-asr-unify-and-improve-streaming-asr-with-full-context-modeling/", era: "listening" },
  { kind: "Research blog", title: "Understanding Medical Conversations", where: "Google Research blog", href: "https://www.research.google/blog/understanding-medical-conversations/", era: "listening" },
  { kind: "Patent", title: "Enhanced attention mechanisms", where: "US11210475B2", href: "https://patents.google.com/patent/US11210475B2", era: "listening" },
  { kind: "Patent application", title: "Online sequence generation", where: "US20200151544A1", href: "https://patents.google.com/patent/US20200151544A1/en", era: "listening" },
  { kind: "Patent", title: "Two-pass end-to-end speech recognition", where: "AU2020288565B2", href: "https://patents.google.com/patent/AU2020288565B2/en", era: "listening" },
  { kind: "Talk", title: "Google-scale Deep Learning", where: "Seminar · Institute of Information Science, Academia Sinica (2015)", href: "https://www.iis.sinica.edu.tw/en/page/Events/data/DJ150075.html", era: "listening" },
  { kind: "Paper", title: "Streaming encoder compression via latent-space distillation", where: "Apple Machine Learning Research", href: "https://machinelearning.apple.com/research/latent-space-distillation", era: "scale" },
  { kind: "Paper", title: "Talking Turns — evaluating turn-taking", where: "Apple Machine Learning Research", href: "https://machinelearning.apple.com/research/talking-turns", era: "scale" },
  { kind: "Paper", title: "SpeLangy — data-centric speech-language pretraining", where: "Apple Machine Learning Research", href: "https://machinelearning.apple.com/research/data-centric-lessons", era: "scale" },
];

export const education = [
  {
    degree: "Ph.D.",
    field: "Computer Science",
    school: "University of Southern California",
    place: "Los Angeles, California",
    years: "2009 – 2013",
    detail: "Research with Stacy Marsella on machine learning for nonverbal behavior and gesture generation.",
    links: [
      { label: "USC ICT publications", href: "https://ict.usc.edu/research/publications/?auth=&limit=25&tgid=5&tsr=&type=&usr=&yr=" },
      { label: "Gesture generation with low-dimensional embeddings (PDF)", href: "https://www.khoury.northeastern.edu/home/marsella/publications/pdf/Chiu_AAMAS14.pdf" },
    ],
  },
  {
    degree: "M.S.",
    field: "Computer Science",
    school: "National Tsing Hua University",
    place: "Hsinchu, Taiwan",
    years: "2005 – 2007",
    detail: "Thesis on hierarchical reinforcement learning: problem decomposition and state abstraction.",
    links: [
      { label: "Thesis record", href: "https://scholars.nthu.edu.tw/esploro/outputs/graduate/Problem-Decomposition-and-State-Abstraction-in/9957797986906774" },
    ],
  },
  {
    degree: "B.S.",
    field: "Computer Science & Information Engineering",
    school: "National Cheng Kung University",
    place: "Tainan, Taiwan",
    years: "2001 – 2005",
    detail: "",
    links: [{ label: "NCKU CSIE department", href: "https://www.csie.ncku.edu.tw/en/info/" }],
  },
];

/**
 * The story, told in chapters. Each chapter is its own page at /chapter/<slug>/.
 * `roles` are indices into `experience`, `featured` are featured-project ids and `schools` are indices into `education`.
 * Research items appear in the chapter whose slug matches their `era`.
 */
export type Chapter = {
  slug: string;
  title: string;
  place: string;
  years: string;
  lede: string;
  roles?: number[];
  schools?: number[];
  featured?: string[];
  kind?: "story" | "craft" | "epilogue";
};

export const chapters: Chapter[] = [
  {
    slug: "origins",
    title: "Learning to predict",
    place: "Taiwan",
    years: "2001 – 2009",
    lede: "Computer science at National Cheng Kung University and National Tsing Hua University — where my thesis was on hierarchical reinforcement learning — then a first research role at Academia Sinica in Taipei.",
    schools: [2, 1],
    roles: [5],
  },
  {
    slug: "motion",
    title: "Teaching characters to move",
    place: "Los Angeles",
    years: "2009 – 2014",
    lede: "A Ph.D. at the University of Southern California, researching machine learning for nonverbal behavior and gesture generation with Stacy Marsella at the Institute for Creative Technologies — with a summer at Google putting machine learning into production.",
    schools: [0],
    roles: [3, 4],
  },
  {
    slug: "listening",
    title: "Machines that listen",
    place: "Google · Google Brain",
    years: "2014 – 2023",
    lede: "Nine years at Google, much of it with Google Brain: self-supervised pretraining for the Universal Speech Model, streaming on-device recognition and simultaneous translation.",
    roles: [2],
    featured: ["best-rq"],
  },
  {
    slug: "measuring",
    title: "Measuring what models understand",
    place: "Google DeepMind",
    years: "2023 – 2024",
    lede: "Evaluation infrastructure and long-context benchmarks for Gemini — separating what a model failed to perceive from what it failed to reason about.",
    roles: [1],
    featured: ["gemini-evidence"],
  },
  {
    slug: "scale",
    title: "Infrastructure for foundation models",
    place: "Apple",
    years: "2024 – Present",
    lede: "At Apple I work on the systems around foundation models: shared training interfaces for a 3B on-device model, distributed workflows on Cloud TPU, and streaming speech synthesis under a strict memory budget.",
    roles: [0],
    featured: ["restartable-training", "streaming-synthesis"],
  },
  {
    slug: "craft",
    title: "The craft",
    place: "Across 17+ years",
    years: "2008 – Present",
    lede: "The principles I work by, two shorter engineering notes, and the tools I use across the pipeline — from collecting raw data to serving models.",
    kind: "craft",
  },
  {
    slug: "next",
    title: "What comes next",
    place: "Palo Alto, California",
    years: "Now",
    lede: "I’m open to Principal AI/ML and software engineering roles — foundation-model infrastructure, distributed systems, evaluation, and speech and audio.",
    kind: "epilogue",
  },
];
