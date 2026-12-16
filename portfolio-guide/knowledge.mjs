export const passages = [
  {
    id: 'profile-about',
    title: 'About Mohamed Ilzam & Contact',
    tags: ['about', 'who', 'bio', 'contact', 'email', 'linkedin', 'github', 'intern', 'internship', 'sri lanka', 'resume'],
    text: 'Mohamed Ilzam is a BSc (Hons) Computer Science undergraduate at SLIIT in Sri Lanka (Oct 2024 – Jul 2028, CGPA 3.3/4.0) targeting Software Engineering, Backend, Full-Stack, Applied AI, or QA/DevOps internships. He can be reached via email at mohammedilzam0@gmail.com, on LinkedIn (ilzam-ibrahim), or on GitHub (MohamedIlzam). For specific internship start dates, duration, or compensation details, recruiters can email him directly.',
    source: { label: 'About & Contact', url: '#about' }
  },
  {
    id: 'profile-education',
    title: 'Education, Leadership & Certifications',
    tags: ['education', 'sliit', 'university', 'degree', 'gpa', 'cgpa', 'school', 'alevel', 'edexcel', 'certifications', 'certs', 'ibm', 'edureka', 'deeplearning', 'prefect', 'leadership'],
    text: 'Education: BSc (Hons) in Computer Science at SLIIT (Oct 2024 – Jul 2028, CGPA 3.3/4.0; coursework in Systems Design, OOP, Distributed Systems, Parallel Computing, Intelligent Systems, Compilers, and Software Quality). Edexcel International A/Ls (2022–2024, Private Candidate): Mathematics, IT & Physics (BBC). Greenwood College Matale (2020–2022): School Prefect, Public Speaking, Football. Certifications: Python for Data Science & AI: Hands-On Development (IBM, Nov 2026), ASP.NET Core Web Development (Edureka, Aug 2026), and Generative AI for Everyone (DeepLearning.AI, Aug 2026).',
    source: { label: 'Education & Certifications', url: '#about' }
  },
  {
    id: 'profile-motivations',
    title: 'Why I Build Projects & Entrepreneurship',
    tags: ['why', 'motivation', 'passion', 'entrepreneurship', 'shopify', 'dropshipping', 'print on demand', 'pod', 'automation', 'mindset', 'hobbies'],
    text: 'I build projects to solve real problems rather than class toy apps—like CalTrack for Sri Lankan diets and POD Phrase Risk Checker for e-commerce sellers—and to learn real production failure modes such as distributed consensus, cryptographic audit verification, JVM memory tuning in 512MB containers, and grounding AI so it does not hallucinate math. Outside core engineering, I also explore entrepreneurship and digital commerce (Print-on-Demand, Shopify stores, dropshipping, and content automation) to understand how products reach real customers.',
    source: { label: 'About Mohamed', url: '#about' }
  },
  {
    id: 'profile-skills',
    title: 'Core Technical Stack & Tools',
    tags: ['skills', 'stack', 'tech', 'languages', 'frameworks', 'java', 'csharp', 'dotnet', 'typescript', 'javascript', 'python', 'c', 'sql', 'react', 'nextjs', 'nestjs', 'spring', 'docker', 'azure', 'aws', 'kafka', 'mysql', 'postgresql', 'redis', 'figma', 'stitch'],
    text: 'Languages: Java (11/17/21), C# (.NET 9), TypeScript, JavaScript, Python, C, SQL, HTML5, CSS3. Frameworks: Spring Boot, ASP.NET Core, React 19, Next.js 16, NestJS 11, Node.js, Hibernate/JPA, Prisma, Blazor, Flask, Streamlit. Data & Messaging: PostgreSQL (pgvector), MySQL, Redis, Apache Kafka, Azure Event Hubs, gRPC, HikariCP. Cloud, DevOps & QA: Docker/Compose, GitHub Actions CI/CD, Azure (App Services, Blob Storage), AWS (EC2), Vercel, Render, Selenium, Cypress, Jest, pytest, Jira. Design: Figma, Figma Make, Google Stitch.',
    source: { label: 'Tech Stack', url: '#tech-stack' }
  },
  {
    id: 'custodian-overview',
    title: 'Custodian — Distributed Client Lifecycle Platform',
    tags: ['custodian', 'microservices', 'dotnet', 'csharp', 'net9', 'kafka', 'azure', 'mysql', 'react', 'team', 'agile'],
    text: 'Custodian is a team-built distributed Client Lifecycle Management platform with 4 independently deployable .NET 9 microservices (Identity, Workflow, Documents, Audit), 4 isolated MySQL 8.0 databases, and a React/TypeScript frontend. Across 4 Agile sprints (91 commits and 21 merged PRs), I developed tenant-scoped engagement and approval workflows, audit flags and archiving, hash-verified PDF reporting, Kafka/Azure Event Hubs integration, and the Selenium E2E CI/CD pipeline.',
    source: { label: 'Custodian on Portfolio', url: '#custodian' }
  },
  {
    id: 'custodian-audit-events',
    title: 'Custodian — SHA-256 Audit Chain & Kafka/Azure Event Hubs',
    tags: ['custodian', 'audit', 'hash', 'sha256', 'pdf', 'proof', 'delivery', 'kafka', 'event', 'hubs', 'kraft', 'security'],
    text: 'In Custodian, I implemented Proof-of-Delivery PDF reporting with SHA-256 hash-chain verification so reviewers can detect any tampering across tenant-scoped approval and archive entries. I also integrated Kafka-compatible messaging with Azure Event Hubs using runtime-configurable authentication while retaining local Apache Kafka (KRaft mode) compatibility via Docker Compose.',
    source: { label: 'Custodian Repository', url: 'https://github.com/Shajeeve567/Custodian---Client-Life-Cycle-Management-Platform' }
  },
  {
    id: 'custodian-testing-ci',
    title: 'Custodian — Selenium E2E Suite & GitHub Actions CI/CD',
    tags: ['custodian', 'selenium', 'e2e', 'testing', 'qa', 'ci', 'cd', 'github', 'actions', 'staging', 'deployment'],
    text: 'I built an 11-test Selenium WebDriver E2E regression suite for Custodian covering authentication, RBAC, document workflows, approvals, and audit integrity. I also contributed to GitHub Actions CI/CD pipelines across QA, staging, and production with GitHub Secrets and deployment validation.',
    source: { label: 'Custodian Live Demo', url: 'https://custodian-client-life-cycle-managem.vercel.app/' }
  },
  {
    id: 'caltrack-overview',
    title: 'CalTrack — AI-Enabled Sri Lankan Nutrition Tracker',
    tags: ['caltrack', 'nutrition', 'calorie', 'sri lankan', 'nextjs', 'nestjs', 'react', 'typescript', 'postgresql', 'redis', 'prisma', 'vercel', 'render', 'neon', 'upstash'],
    text: 'CalTrack is my solo-owned, mobile-first Sri Lankan calorie and weight tracking app (144 commits, 33 merged PRs). It supports Sinhala, Tamil, and English food aliases, local portion units (like plates and hoppers), and WHO South Asian BMI targets. The cloud stack runs Next.js 16 on Vercel, NestJS 11 on Render, Neon PostgreSQL with pgvector, and Upstash Redis with JWT authentication and Redis rate limiting.',
    source: { label: 'CalTrack Live Staging', url: 'https://caltrack-staging-web.vercel.app/' }
  },
  {
    id: 'caltrack-ai-rag',
    title: 'CalTrack — Grounded Gemini RAG & Deterministic Math',
    tags: ['caltrack', 'ai', 'gemini', 'rag', 'pgvector', 'minilm', 'embeddings', 'hallucination', 'tool', 'function', 'calling', 'privacy', 'testing', 'jest'],
    text: 'To prevent LLM math hallucinations in CalTrack, I kept all calorie and macro calculations deterministic on the server using PostgreSQL food records and gram-based serving conversions. The CalTrack Intelligence Engine (CIE) uses Gemini function-calling with authenticated read-only backend tools, local 384-dim all-MiniLM-L6-v2 ONNX embeddings, pgvector cosine retrieval, explicit user consent/privacy gates, response provenance, and 37+ backend Jest/Supertest and frontend regression check files.',
    source: { label: 'CalTrack Repository', url: 'https://github.com/MohamedIlzam/CalTrack' }
  },
  {
    id: 'ds-messaging-overview',
    title: 'Distributed Messaging System — 3-Node Java/gRPC Cluster',
    tags: ['distributed', 'messaging', 'ds', 'java', 'grpc', 'protobuf', 'raft', 'hlc', 'cluster', 'fault', 'tolerant', 'render'],
    text: 'Distributed Messaging System is a fault-tolerant 3-node Java 11 / gRPC messaging cluster featuring Raft-based leader election, Hybrid Logical Clocks (HLC), quorum replication, and an interactive web dashboard deployed on Render. As a core contributor (13 commits, 2 merged PRs), I owned the data replication, tunable consistency, async read repair, durable MySQL persistence, caching, and integration verification layer.',
    source: { label: 'DS Messaging Live Demo', url: 'https://ds-messaging-system.onrender.com/' }
  },
  {
    id: 'ds-messaging-replication',
    title: 'Distributed Messaging — Quorums, Read Repair, MySQL & LRU Cache',
    tags: ['quorum', 'consistency', 'one', 'all', 'read', 'repair', 'mysql', 'hikaricp', 'lru', 'cache', 'idempotency', 'integration', 'test'],
    text: 'In Distributed Messaging (PRs #6 and #7), I implemented per-request write consistency levels (ONE, QUORUM, ALL), asynchronous read repair comparing replica commit versions with session-version checks, HikariCP-pooled MySQL persistence for messages and idempotency records, a bounded in-memory LRU recent-message cache, and a 10-scenario integration test harness with metrics collection.',
    source: { label: 'DS Messaging Repository', url: 'https://github.com/aruns-ue25/DS-Messaging-System' }
  },
  {
    id: 'override-overview',
    title: 'OVERRIDE — Unity 6 URP 3D FPS & Expectimax AI',
    tags: ['override', 'game', 'unity', 'urp', 'csharp', 'expectimax', 'ai', 'laplace', 'blender', '3d', 'sensor', 'vision', 'hearing', 'warden'],
    text: 'OVERRIDE is a team-built 3D sci-fi FPS in Unity 6.3 LTS (URP) where rogue AI units adapt using distinct algorithms (43 commits, 2 PRs by me). I implemented the Warden enemy’s pure C# Depth-2 Expectimax decision tree (scoring Hold, Peek & Fire, Advance, Flank, Retreat against Peek, Push, Hide responses) with online Laplace-smoothed player modeling, built reusable 3D VisionSensor and HearingSensor components (39+ Edit Mode tests), and modeled/textured 5 Blender PBR assets (Refined Warden at 5,064 tris, Wisp, Rifle, Terminal, Seeker) with 2x weak-point colliders.',
    source: { label: 'OVERRIDE Repository', url: 'https://github.com/Shajeeve567/OVERRIDE' }
  },
  {
    id: 'kodikara-bakery',
    title: 'Kodikara Bake House — Full-Stack Bakery ERP',
    tags: ['kodikara', 'bakery', 'spring', 'boot', 'java', 'react', 'typescript', 'mysql', 'aiven', 'docker', 'jvm', 'cypress', 'render', 'vercel'],
    text: 'Kodikara Bake House is a full-stack bakery operations and sales distribution platform (39 commits, 11 merged PRs) built with Java 17 Spring Boot 3.5.6, Spring Security (BCrypt, owner approval, email password recovery), React/TypeScript, and MySQL on Aiven. I built the Product, Shop, Vehicle, and Driver REST modules, redesigned driver–vehicle assignments per delivery, wrote Cypress E2E tests, and containerized the backend with JVM memory tuning (-XX:+UseSerialGC -XX:MaxRAM=350m) to run reliably inside Render’s 512MB tier.',
    source: { label: 'Kodikara Live Demo', url: 'https://bakery-management-system-project.vercel.app' }
  },
  {
    id: 'brandforge-skillshare',
    title: 'BrandForge 2.0 & SkillShare',
    tags: ['brandforge', 'skillshare', 'react', 'typescript', 'vite', 'split', 'pane', 'spring', 'jpa', 'specifications', 'thymeleaf', 'cypress'],
    text: 'BrandForge 2.0 (44 commits, live on Vercel) is a Swiss Modernist 2-pane brand strategy workspace in TypeScript, React 18, and Vite 5 with a draggable horizontal split-pane resizer and Context API state. SkillShare (54 team / 87 personal commits) is a Java 17 Spring Boot & Thymeleaf peer-to-peer skill exchange where I built multi-criteria search using composable Spring Data JPA Specifications, responsive/Service Worker fixes, and stabilized Cypress E2E suites.',
    source: { label: 'BrandForge Live Demo', url: 'https://brand-forge-app.vercel.app' }
  },
  {
    id: 'tasklang-systems',
    title: 'TaskLang++, Parallel Computing (OpenMP/MPI/CUDA) & Python Tools',
    tags: ['tasklang', 'compiler', 'dsl', 'c', 'lex', 'flex', 'yacc', 'bison', 'parallel', 'openmp', 'mpi', 'cuda', 'dna', 'knapsack', 'genetic', 'deap', 'phone', 'transfer', 'flask', 'pod', 'streamlit'],
    text: 'Systems & experiments: TaskLang++ (19 commits, 7 PRs)—a custom task-scheduling DSL compiler in C, Flex, and Bison with an automated Bash test runner; Pairwise DNA Sequence Distance Matrix parallelized in Serial C, OpenMP 4.5, Open MPI, and CUDA 12; Genetic Algorithms for 0/1 Knapsack in Python/DEAP; Phone Transfer (Python/Flask QR-code LAN file sharing); and POD Phrase Risk Checker (Streamlit, OpenAI API, rapidfuzz rules engine).',
    source: { label: 'All Projects on GitHub', url: 'https://github.com/MohamedIlzam' }
  },
  {
    id: 'oss-opencourtv-wso2',
    title: 'Open Source — OpenCourtVision (Merged) & WSO2 Carbon Identity (Open)',
    tags: ['open', 'source', 'oss', 'pr', 'pull', 'request', 'opencourtvision', 'merged', 'mutation', 'wso2', 'carbon', 'identity', 'api', 'manager', 'soap', 'audit'],
    text: 'Open-source contributions: 1) OpenCourtVision PR #96 (Merged)—implemented regression tests protecting human-corrected scores during AI rescoring, validating input immutability and model-write restrictions through mutation testing. 2) WSO2 Carbon Identity Framework PR #8480 (Open)—fixed role-membership audit logging in API Manager 4.6.0 with username masking, validated via 8 regression tests and live SOAP requests.',
    source: { label: 'OpenCourtVision PR #96', url: 'https://github.com/voantony/OpenCourtVision/pull/96' }
  },
  {
    id: 'oss-pylint-cognee',
    title: 'Open Source — Pylint & Cognee Community',
    tags: ['open', 'source', 'oss', 'pr', 'pylint', 'pyreverse', 'python', 'ast', 'cognee', 'nuclino', 'dlt', 'connector', 'rag'],
    text: 'Additional upstream Python PRs: 1) pylint-dev/pylint PR #11834 (Open on 5.7k-star repo)—added the --all-derived (-D) flag to Pyreverse class diagrams using reverse-inheritance indexing for cross-module and diamond inheritance, verified with 205 passing Pyreverse tests and new regression tests. 2) topoteretes/cognee-community PR #196 (Open)—built a Nuclino data-source connector with incremental sync via lastUpdatedAt and DLT hard-delete tombstones.',
    source: { label: 'Pylint PR #11834', url: 'https://github.com/pylint-dev/pylint/pull/11834' }
  },
  {
    id: 'recruiter-hiring-fit',
    title: 'Why Hire Mohamed — Role Fit & Engineering Differentiators',
    tags: ['hire', 'why', 'fit', 'strengths', 'standout', 'recruiter', 'hr', 'interview', 'backend', 'fullstack', 'ai', 'devops', 'qa', 'best', 'projects'],
    text: 'What sets me apart as an intern candidate is shipping production-deployed systems beyond basic CRUD: a 4-microservice .NET 9 platform with SHA-256 audit chains and 11 Selenium E2E CI tests (Custodian), a pgvector RAG + Gemini tool-calling app with deterministic server math (CalTrack), a 3-node Java/gRPC Raft cluster with async read repair (DS Messaging), and real upstream open-source PRs including a merged mutation-testing PR in OpenCourtVision plus PRs to WSO2, Pylint, and Cognee. I onboard quickly into large existing codebases and write automated tests from day one.',
    source: { label: 'GitHub Profile', url: 'https://github.com/MohamedIlzam' }
  }
]
