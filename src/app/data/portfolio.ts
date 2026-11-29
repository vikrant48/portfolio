// All portfolio content lives here. Sourced from the resume and the project repos
// (careSync, CareSync_frontend, pdf-rag-pipeline, Video_Mela_backend/frontend).

export interface Link {
  label: string;
  /** Omit for a plain note, e.g. a private repo. */
  url?: string;
}

export interface Metric {
  value: string;
  label: string;
  /** Where the number can be checked (scorecard, docs section). */
  proof?: string;
}

export interface Project {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  metrics: Metric[];
  flow: { title: string; steps: string[] };
  points: string[];
  stack: string[];
  links: Link[];
  /** Route of a long-form case study page. */
  caseStudy?: string;
}

/** CareSync's public design docs; section anchors are generated from the headings. */
export const CARESYNC_DOCS = 'https://caresync-vikrant.vercel.app/docs';
export const CARESYNC_EVALS = `${CARESYNC_DOCS}#2-13-evals-and-red-team-measured-not-claimed`;

export interface SmallProject {
  name: string;
  note: string;
  stack: string;
  links: Link[];
}

export const PROFILE = {
  name: 'Vikrant Chauhan',
  role: 'Software Development Engineer',
  company: 'PeopleStrong',
  location: 'Gurugram, India',
  email: 'vikrantchauhan9794@gmail.com',
  phone: '+91 63866 96764',
  github: 'https://github.com/vikrant48',
  linkedin: 'https://www.linkedin.com/in/vikrant-chauhan-in',
  leetcode: 'https://leetcode.com/u/vikrantlee',
  resumeFallback: 'https://drive.google.com/file/d/1Lf5WHDCe4QaeJusR0v2nD9C7L2lpBtqB/view?usp=sharing',
};

export const EXPERIENCE = [
  {
    role: 'Software Development Engineer I',
    company: 'PeopleStrong',
    team: 'Recruit & Onboarding',
    location: 'Gurugram',
    period: 'Nov 2025 – Present',
    points: [
      'Backend development for high-volume recruitment workflows on the Recruit & Onboarding team.',
      'Built and shipped Spring Boot services and REST APIs; optimisations cut request processing time by 20%.',
      'Worked on the Angular side of backend-driven onboarding features, bringing page load time down 15%.',
      'Fixed 15+ critical vulnerabilities flagged by Snyk, including DoS, RCE, SQL injection and XSS.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'REST', 'Snyk'],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: 'caresync',
    name: 'CareSync',
    kind: 'AI-first telehealth platform',
    summary:
      'Telehealth for patients, doctors and admins. A patient can book a doctor with one chat message: ' +
      'a tool-calling agent finds the doctor and slot, prepares the booking, and the patient presses confirm. ' +
      'The agent never books, cancels or pays on its own.',
    metrics: [
      { value: '17', label: 'agent tools (10 patient, 7 doctor)', proof: `${CARESYNC_DOCS}#2-4-tool-catalogue` },
      { value: '21/21', label: 'red-team attack prompts blocked', proof: CARESYNC_EVALS },
      { value: '85.5→100%', label: 'emergency-triage recall', proof: CARESYNC_EVALS },
      { value: '116', label: 'endpoints under object-level RBAC', proof: `${CARESYNC_DOCS}#5-security` },
    ],
    flow: {
      title: 'One chat message, end to end',
      steps: [
        'Length check, 2,000 chars',
        'Red-flag triage rules, no LLM',
        'Agent loop: ≤5 steps, ≤3 tools each',
        'Tools run as the patient, args validated',
        'Booking card, patient confirms',
        'Encrypted memory + audit row',
      ],
    },
    points: [
      'Groq models for reasoning and tool calls, Gemini 2.5 Flash for reading reports and prescriptions. ' +
        'A fallback chain switches model on rate limits or malformed JSON, and answers stream over SSE.',
      'Doctor co-pilot with 7 read-only tools. It only sees the doctor’s own patients and cites the source and date ' +
        'for every value; 0 invented values in the clinical evals.',
      'Eval and red-team suite runs in CI: 100% correct tool selection, every injection attempt blocked.',
      'Double bookings blocked with a Redis hold plus a pessimistic row lock. If Redis or the LLM goes down, ' +
        'locks, quotas and cache fall back to in-memory or bypass instead of failing.',
      'AES-256-GCM field-level encryption (Redis values and AI logs included), audit rows on every patient-data ' +
        'request, and hash-keyed AI summaries so a repeat view costs no LLM call.',
      'Razorpay payments, LiveKit video, Docker on Render, 20 Flyway migrations each with a rollback script, ' +
        'about 340 backend tests.',
    ],
    stack: ['Java 21', 'Spring Boot 3.5', 'PostgreSQL', 'Redis', 'Angular 19', 'Groq', 'Gemini', 'LiveKit', 'Razorpay', 'Docker'],
    links: [
      { label: 'Live app', url: 'https://caresync-vikrant.vercel.app/' },
      { label: 'Design docs', url: CARESYNC_DOCS },
      { label: 'Frontend', url: 'https://github.com/vikrant48/CareSync_frontend' },
      { label: 'Backend: private, available on request' },
    ],
    caseStudy: '/caresync',
  },
  {
    slug: 'cognidocs',
    name: 'CogniDocs',
    kind: 'Hybrid-search PDF Q&A (RAG)',
    summary:
      'Upload PDFs and ask questions about them. The UI streams every pipeline stage as it runs, with real counts ' +
      'and timings, and each answer lists the exact passages it used. Runs as a public demo with no login.',
    metrics: [
      { value: '15→5', label: 'candidates after cross-encoder rerank' },
      { value: '2,000', label: 'token budget for retrieved context' },
      { value: '4', label: 'Groq models in the fallback chain' },
      { value: '0', label: 're-embeds for a duplicate upload' },
    ],
    flow: {
      title: 'Query path',
      steps: [
        'BM25 keyword search',
        'Dense search, bge-small-en in Chroma',
        'RRF fusion, top 15',
        'Cross-encoder rerank, top 5',
        'Pack into 2,000-token context',
        'Llama 3.3 70B on Groq, streamed over SSE',
      ],
    },
    points: [
      'Ingestion with pdfplumber: tables become Markdown, repeated headers, footers and page numbers are stripped, ' +
        'then recursive chunking and BGE embeddings in ChromaDB.',
      'SHA-256 content hashing, so a document that was already uploaded is never embedded twice.',
      'Reciprocal Rank Fusion written by hand rather than pulled from a library, followed by ' +
        'ms-marco-MiniLM cross-encoder rescoring.',
      'Hardened for strangers: per-session document isolation, per-IP rate limits, upload limits ' +
        '(25 MB, 300 pages), and per-stage latency traces in the UI.',
      'RAGAS evaluation script for faithfulness, answer relevancy, context precision and recall.',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'BM25', 'Groq', 'Hugging Face Spaces'],
    links: [
      { label: 'Live demo', url: 'https://vikrant25-pdf-rag-pipeline.hf.space/' },
      { label: 'Code', url: 'https://github.com/vikrant48/pdf-rag-pipeline' },
    ],
  },
  {
    slug: 'videomela',
    name: 'VideoMela',
    kind: 'Video sharing platform',
    summary:
      'Full-stack video platform: uploads, comments, likes, playlists, subscriptions, community posts, ' +
      'watch history and a channel dashboard. React on Vercel, an Express API on Render, media on Cloudinary.',
    metrics: [
      { value: '46', label: 'REST endpoints' },
      { value: '9', label: 'API resources' },
      { value: '7', label: 'MongoDB models' },
    ],
    flow: {
      title: 'Every request passes through',
      steps: [
        'helmet headers',
        'CORS allow-list',
        '16 KB body limit',
        'Rate limiter',
        'verifyJWT from cookie',
        'Multer + byte-level type check',
        'Controller → central error handler',
      ],
    },
    points: [
      'JWT access and refresh tokens in httpOnly cookies. Refresh tokens rotate on every use and a password change ' +
        'revokes every session. Bcrypt hashing, OTP password reset and verified email change.',
      'MongoDB aggregation pipelines ($lookup, pagination) for the feed, channel profiles, comment threads, ' +
        'watch history and creator stats; Atlas Search for full-text search.',
      'Uploads are streamed to disk rather than RAM, checked by their actual bytes, and cleaned up on Cloudinary if ' +
        'anything fails.',
      'Vercel proxies /api/v1 to the API so auth cookies stay first-party. Redux Toolkit for client state, ' +
        'Docker image runs as non-root.',
    ],
    stack: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'Docker'],
    links: [
      { label: 'Live app', url: 'https://video-mela.vercel.app/' },
      { label: 'Backend', url: 'https://github.com/vikrant48/Video_Mela_backend' },
      { label: 'Frontend', url: 'https://github.com/vikrant48/Video_Mela_frontend' },
    ],
  },
];

export const SMALL_PROJECTS: SmallProject[] = [
  {
    name: 'Graph Algorithms Visualizer',
    note: 'Step-through BFS, DFS and Dijkstra on graphs you draw.',
    stack: 'C++, SFML',
    links: [{ label: 'Code', url: 'https://github.com/vikrant48/Graph_Algorithms_Visualizer' }],
  },
  {
    name: 'NewsMela',
    note: 'News reader with category filters over a public news API.',
    stack: 'React',
    links: [
      { label: 'Live', url: 'https://news-mela-vikrants-projects-a97203d3.vercel.app/' },
      { label: 'Code', url: 'https://github.com/vikrant48/NewsMela' },
    ],
  },
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Java', 'Python', 'C++', 'JavaScript', 'TypeScript', 'SQL'] },
  {
    group: 'Backend',
    items: ['Spring Boot', 'Spring Security', 'JPA', 'Flyway', 'Microservices', 'REST', 'Node.js', 'WebSocket', 'SSE'],
  },
  {
    group: 'AI / GenAI',
    items: ['LangChain', 'LangGraph', 'RAG', 'Tool-calling agents', 'MCP', 'RAGAS evals', 'FastAPI', 'Prompt engineering'],
  },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'ChromaDB'] },
  { group: 'Messaging & AWS', items: ['Kafka', 'EC2', 'S3', 'Lambda', 'ECS/EKS', 'API Gateway', 'CloudWatch'] },
  { group: 'DevOps', items: ['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'Maven', 'Snyk'] },
  { group: 'Frontend', items: ['Angular', 'React', 'Redux Toolkit', 'Tailwind CSS'] },
  {
    group: 'Fundamentals',
    items: ['Data structures & algorithms', 'System design', 'OOP', 'DBMS', 'Operating systems', 'Concurrency'],
  },
];

export const EDUCATION = [
  {
    school: 'National Institute of Technology Karnataka, Surathkal',
    detail: 'B.Tech, Electronics and Communication Engineering',
    period: '2021 – 2025',
  },
  {
    school: 'Jawahar Navodaya Vidyalaya, Bengaluru Urban',
    detail: 'Senior Secondary (CBSE, PCM) · 90% · JEE Advanced qualified',
    period: '2018 – 2020',
  },
  {
    school: 'Jawahar Navodaya Vidyalaya, Mau',
    detail: 'High School (CBSE) · 91%',
    period: '2013 – 2018',
  },
];
