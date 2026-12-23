/**
 * Single source of truth for every piece of personal content on the site.
 * Edit this file to update copy, roles, projects, skills or contact details.
 * Everything here is taken from the résumé — keep it that way.
 */

export const site = {
  url: "https://dconcrol.github.io/genie-portfolio",
  title: "Chris Chiu — Principal AI/ML Engineer",
  description:
    "Chris Chiu is a Principal AI/ML Engineer and Ph.D. computer scientist with 17+ years across Apple, Google DeepMind and Google, specialising in foundation models, speech and audio intelligence, and the infrastructure that ships them.",
};

export const person = {
  name: "Chris Chiu",
  fullName: "Chung-Cheng (Chris) Chiu",
  role: "Principal AI/ML Engineer",
  credential: "Ph.D. Computer Science",
  location: "Palo Alto, California",
  email: "c.chiuwork555@gmail.com",
  phone: "(774) 702-8433",
  phoneHref: "+17747028433",
  linkedin: "https://www.linkedin.com/in/chung-cheng-chiu-34968a34/",
  linkedinLabel: "linkedin.com/in/chung-cheng-chiu",
  resumePdf: "/resume/Chris-Chiu-Resume.pdf",
  resumeDocx: "/resume/Chris-Chiu-Resume.docx",
  availability: "Open to new opportunities",
  employers: ["Apple", "Google DeepMind", "Google"],
  headline: "I build machines that listen, speak and reason — and the systems that make them reliable at scale.",
  focus: ["Foundation models", "Speech & audio AI", "ML infrastructure", "Evaluation"],
  summary:
    "Principal AI/ML Engineer and Ph.D. computer scientist with 17+ years across Apple, Google DeepMind, Google and applied research, combining software engineering, foundation models, predictive ML, data engineering and distributed computing.",
};

export const about = {
  statement:
    "For seventeen years I’ve worked where raw signal becomes meaning — speech into text, tokens into voice, behaviour into prediction — and on the training, data and evaluation systems that let that work scale.",
  paragraphs: [
    "Today I’m a Principal Research Engineer at Apple, leading foundation-model engineering: reusable JAX and AXLearn components, distributed training on Cloud TPU, and the C++ streaming synthesis behind Siri Expressive Voices.",
    "Before Apple I built evaluation infrastructure and long-context benchmarks for Gemini at Google DeepMind, and spent nine years at Google — much of it with Google Brain — on self-supervised speech pretraining, on-device recognition and simultaneous translation.",
    "My path started in research: a Ph.D. at USC, where I built generative models of human motion for virtual characters at the Institute for Creative Technologies, and earlier work on predictive modelling and learning agents at Academia Sinica in Taipei.",
  ],
  principles: [
    { title: "Reusable over one-off", body: "Shared components, dataset adapters and checkpoint compatibility so teams stop rebuilding experiment infrastructure." },
    { title: "Measured, not assumed", body: "Versioned evaluation suites, human review, controlled benchmarks and error analysis before anything ships." },
    { title: "Fast where it counts", body: "Inference engineered against real budgets — latency, memory, throughput — from Apple Silicon to GPU serving." },
  ],
};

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

export type Signature =
  | "codebook"
  | "mesh"
  | "graph"
  | "context"
  | "gate"
  | "quantizer"
  | "beam"
  | "monotonic"
  | "motion";

export type Project = {
  id: string;
  title: string;
  org: string;
  period: string;
  kind: string;
  areas: string[];
  summary: string;
  challenge: string;
  metric?: { value: string; label: string };
  tags: string[];
  signature: Signature;
};

export const projects: Project[] = [
  {
    id: "expressive-voices",
    areas: ["Speech & audio", "Inference"],
    title: "Siri Expressive Voices — streaming synthesis",
    org: "Apple",
    period: "2024 – Present",
    kind: "Speech generation · Inference",
    summary:
      "A C++ streaming synthesis engine that maps semantic tokens to RVQ acoustic codebooks through diffusion Transformers, tuned for Apple Silicon.",
    challenge: "Generating expressive speech faster than real time on-device, with bounded memory for KV caches and AMX-optimised execution.",
    metric: { value: "16×", label: "real-time generation (published benchmark)" },
    tags: ["C++", "Diffusion Transformers", "KV Caching", "Apple AMX", "Speech & Audio AI"],
    signature: "codebook",
  },
  {
    id: "fm-infrastructure",
    areas: ["Foundation models", "Infrastructure"],
    title: "Foundation-model training infrastructure",
    org: "Apple",
    period: "2024 – Present",
    kind: "Distributed training",
    summary:
      "Reusable JAX and AXLearn components plus distributed TPU workflows on GKE, provisioned with Terraform and checkpointed to sharded Cloud Storage.",
    challenge: "Keeping large-model research reproducible and restartable while improving accelerator utilisation across teams.",
    tags: ["JAX", "AXLearn", "XLA", "Cloud TPU", "Kubernetes", "Terraform"],
    signature: "mesh",
  },
  {
    id: "diagnostic-agents",
    areas: ["Agents & retrieval", "Infrastructure"],
    title: "Diagnostic agents & grounded assistants",
    org: "Apple",
    period: "2024 – Present",
    kind: "Agents · Retrieval",
    summary:
      "LangGraph agents with MCP tool interfaces that investigate failed training runs, alongside RAG assistants grounded in versioned docs and experiment artifacts.",
    challenge: "Making agents safe to trust: typed state, checkpoint recovery, bounded retries, human approvals and RAGAS-measured grounding.",
    tags: ["LangGraph", "MCP", "LangChain", "FAISS", "FastAPI", "RAGAS", "MLflow"],
    signature: "graph",
  },
  {
    id: "gemini-long-context",
    areas: ["Foundation models", "Evaluation"],
    title: "Gemini 1.5 long-context benchmarks",
    org: "Google DeepMind",
    period: "2023 – 2024",
    kind: "Evaluation · Benchmarks",
    summary:
      "Benchmarks with controlled evidence positions, timestamped media and distractor segments, measuring answer correctness and grounding as context grows.",
    challenge: "Separating retrieval failures from reasoning failures across progressively larger multimodal contexts.",
    tags: ["Gemini", "Model Evaluation", "Experiment Design", "Python"],
    signature: "context",
  },
  {
    id: "gemini-quality-gates",
    areas: ["Evaluation", "Foundation models"],
    title: "Multimodal evaluation & quality gates",
    org: "Google DeepMind",
    period: "2023 – 2024",
    kind: "Evaluation infrastructure",
    summary:
      "Evaluation services and analytics for Gemini — FastAPI on Vertex AI, BigQuery error analysis and quality gates combining human review with LLM-as-judge.",
    challenge: "Turning model comparisons into reproducible release-readiness decisions, with bias assessment and stratified error analysis.",
    tags: ["FastAPI", "Vertex AI", "BigQuery", "LLM-as-Judge", "Human-in-the-Loop"],
    signature: "gate",
  },
  {
    id: "best-rq",
    areas: ["Speech & audio", "Foundation models"],
    title: "BEST-RQ pretraining for the Universal Speech Model",
    org: "Google Brain",
    period: "2014 – 2023",
    kind: "Self-supervised learning",
    summary:
      "Self-supervised speech pretraining using fixed random-projection codebooks and masked prediction, with multilingual sampling on TPUs.",
    challenge: "Scaling Conformer pretraining across languages without depending on a learned tokenizer.",
    tags: ["TensorFlow", "Google TPU", "Conformer", "tf.data", "Speech & Audio AI"],
    signature: "quantizer",
  },
  {
    id: "on-device-asr",
    areas: ["Speech & audio", "Inference"],
    title: "Two-pass on-device speech recognition",
    org: "Google",
    period: "2014 – 2023",
    kind: "Speech recognition · Edge",
    summary:
      "Streaming RNN-T beam search with LAS rescoring and C++ inference, evaluated for TensorFlow Lite deployment.",
    challenge: "Balancing recognition accuracy against response latency and mobile memory through hypothesis pruning.",
    tags: ["C++", "RNN-T", "TensorFlow Lite", "Speech & Audio AI"],
    signature: "beam",
  },
  {
    id: "simultaneous-mt",
    areas: ["Language", "Inference"],
    title: "Simultaneous machine translation",
    org: "Google",
    period: "2014 – 2023",
    kind: "NLP · Streaming",
    summary:
      "Sequence-to-sequence models with monotonic attention that translate incrementally, compared against full-context baselines.",
    challenge: "Trading translation quality against response latency and compute in streaming inference.",
    tags: ["TensorFlow", "Transformers", "Streaming inference"],
    signature: "monotonic",
  },
  {
    id: "motion-synthesis",
    areas: ["Research"],
    title: "Generative motion for virtual characters",
    org: "USC Institute for Creative Technologies",
    period: "2009 – 2014",
    kind: "Doctoral research",
    summary:
      "Conditional deep generative models that let virtual characters gesture with coherent variation, personalised through online preference learning.",
    challenge: "Preserving the link between movement style and temporal structure while adapting to user feedback.",
    tags: ["Deep Belief Networks", "Python", "MATLAB", "App Engine"],
    signature: "motion",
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

export const milestones = [
  { value: "16×", label: "Real-time speech generation", context: "Published benchmark for Siri Expressive Voices streaming synthesis, Apple" },
  { value: "17+", label: "Years in applied ML", context: "Apple · Google DeepMind · Google · USC ICT · Academia Sinica" },
  { value: "Gemini", label: "1.5 long-context benchmarks", context: "Designed grounding benchmarks across progressively larger contexts, Google DeepMind" },
  { value: "USM", label: "BEST-RQ self-supervised pretraining", context: "Designed for the Universal Speech Model, Google Brain" },
  { value: "90%", label: "Prediction accuracy", context: "Account-inactivity prediction on a commercial online game, Academia Sinica" },
];

export const education = [
  { degree: "Doctor of Philosophy", field: "Computer Science", school: "University of Southern California", place: "Los Angeles, California", years: "2009 – 2013" },
  { degree: "Master of Science", field: "Computer Science", school: "National Tsing Hua University", place: "Hsinchu, Taiwan", years: "2005 – 2007" },
  { degree: "Bachelor of Science", field: "Computer Science & Information Engineering", school: "National Cheng Kung University", place: "Tainan, Taiwan", years: "2001 – 2005" },
];

/**
 * The story, told in chapters. Each chapter is its own page at /chapter/<slug>/.
 * `roles` are indices into `experience`, `projects` are project ids and `schools` are indices into `education`.
 */
export type Chapter = {
  slug: string;
  title: string;
  place: string;
  years: string;
  lede: string;
  roles?: number[];
  schools?: number[];
  projects?: string[];
  metric?: { value: string; label: string };
  kind?: "story" | "craft" | "epilogue";
};

export const chapters: Chapter[] = [
  {
    slug: "origins",
    title: "Learning to predict",
    place: "Taiwan",
    years: "2001 – 2009",
    lede: "Computer science at National Cheng Kung University and National Tsing Hua University, then a first research role at Academia Sinica in Taipei — predicting behaviour, imitating drivers and laying out comics.",
    schools: [2, 1],
    roles: [5],
    metric: { value: "90%", label: "accuracy predicting account inactivity on a commercial online game" },
  },
  {
    slug: "motion",
    title: "Teaching characters to move",
    place: "Los Angeles",
    years: "2009 – 2014",
    lede: "A Ph.D. at the University of Southern California, with research at the Institute for Creative Technologies on generative models of human motion — and a summer at Google putting machine learning into production.",
    schools: [0],
    roles: [3, 4],
    projects: ["motion-synthesis"],
  },
  {
    slug: "listening",
    title: "Machines that listen",
    place: "Google · Google Brain",
    years: "2014 – 2023",
    lede: "Nine years at Google, much of it with Google Brain: self-supervised pretraining for the Universal Speech Model, streaming on-device recognition and simultaneous translation.",
    roles: [2],
    projects: ["best-rq", "on-device-asr", "simultaneous-mt"],
    metric: { value: "9 yrs", label: "on speech, translation and ML infrastructure at Google" },
  },
  {
    slug: "measuring",
    title: "Measuring what models understand",
    place: "Google DeepMind",
    years: "2023 – 2024",
    lede: "Evaluation infrastructure and long-context benchmarks for Gemini — separating what a model failed to perceive from what it failed to reason about.",
    roles: [1],
    projects: ["gemini-long-context", "gemini-quality-gates"],
  },
  {
    slug: "speaking",
    title: "Machines that speak",
    place: "Apple",
    years: "2024 – Present",
    lede: "Leading foundation-model engineering at Apple — from distributed JAX training on Cloud TPU to the C++ streaming synthesis behind Siri Expressive Voices.",
    roles: [0],
    projects: ["expressive-voices", "fm-infrastructure", "diagnostic-agents"],
    metric: { value: "16×", label: "real-time speech generation (published benchmark)" },
  },
  {
    slug: "craft",
    title: "The craft",
    place: "Across 17+ years",
    years: "2008 – Present",
    lede: "Every model is a pipeline. These are the principles I work by and the seven stages I work across — from collecting raw data to architecting the systems that serve it.",
    kind: "craft",
  },
  {
    slug: "next",
    title: "What listens next",
    place: "Palo Alto, California",
    years: "Now",
    lede: "I’m open to new opportunities in AI/ML engineering and technical leadership — foundation models, speech and audio, evaluation and ML infrastructure.",
    kind: "epilogue",
  },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "expertise", label: "Expertise" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
