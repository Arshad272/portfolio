export const profile = {
  name: "Arshad K",
  role: "AI Engineer",
  tagline: "Agentic AI · GenAI Systems · Enterprise Automation",
  email: "arshadkareem272@gmail.com",
  phone: "+91 8637665780",
  linkedin: "https://linkedin.com/in/arshad272",
  github: "https://github.com/arshad272",
  location: "India",
  yearsOfExperience: "2.5+",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#awards", label: "Awards" },
  { href: "#contact", label: "Contact" },
];

export const heroEssence = [
  {
    iconKey: "network",
    title: "Multi-Agent AI Systems Built",
    description: "RAG + execution agents for real-time decision-making",
  },
  {
    iconKey: "rocket",
    title: "Production-Grade Deployments",
    description: "AI systems integrated with enterprise environments",
  },
  {
    iconKey: "workflow",
    title: "End-to-End AI Ownership",
    description: "Architecture → deployment → optimization",
  },
  {
    iconKey: "trophy",
    title: "3× Industry Awards",
    description: "Pinnacle Performer · IntelliOps Winner · HighFlyer",
  },
];

export const skills = [
  {
    category: "AI / GenAI",
    items: [
      "Agentic AI",
      "Generative AI (LLMs)",
      "RAG Architectures",
      "Multi-Agent Systems",
      "Model Context Protocol",
      "Prompt Engineering",
      "NLP",
      "Machine Learning",
    ],
  },
  {
    category: "Frameworks & Tooling",
    items: [
      "LangChain",
      "LangGraph",
      "FAISS",
      "Vector Databases",
      "FastAPI",
      "Pydantic",
      "Gemini API",
      "OpenAI API",
    ],
  },
  {
    category: "Backend & Languages",
    items: [
      "Python",
      "REST APIs",
      "Async Programming",
      "Microservices",
      "SQL",
      "Git / GitHub",
    ],
  },
  {
    category: "Cloud & Enterprise",
    items: [
      "Microsoft Azure",
      "Azure OpenAI",
      "ServiceNow",
      "CI/CD",
      "Production Deployments",
      "Observability",
    ],
  },
];

export const experience = [
  {
    company: "Virtusa Consulting Services Pvt. Ltd.",
    role: "AI Engineer",
    period: "Jan 2024 – Present",
    location: "India",
    blurb:
      "Architecting and shipping production-grade Agentic AI systems for enterprise clients — moving GenAI from prototype to revenue-impacting platform.",
    highlights: [
      {
        title: "GenAI Multi-Agent Automation Platform — Flagship",
        problem:
          "L1/L2 support teams were drowning in 4,000+ daily incidents with high turnaround times and repetitive manual fixes.",
        built:
          "Architected a multi-agent platform combining RAG retrieval with execution agents to autonomously triage, recommend, and resolve incidents end-to-end.",
        impact:
          "~40% of incidents auto-resolved in production, eliminating manual L1/L2 effort and dramatically cutting MTTR.",
        tags: ["LangGraph", "RAG", "FastAPI", "Azure", "ServiceNow"],
      },
      {
        title: "Resolution Recommendation Service (RRS)",
        problem:
          "Engineers were re-discovering the same fixes across thousands of tickets, with KB articles buried and underused.",
        built:
          "Built an LLM-powered service that retrieves the most relevant KB-based fixes, validates them, and executes remediations directly into ServiceNow.",
        impact:
          "Reduced manual intervention in L1/L2 support and turned passive KB content into an active resolution pipeline.",
        tags: ["RAG", "LangChain", "ServiceNow", "Vector DB"],
      },
      {
        title: "Knowledge Generation Service (KGS)",
        problem:
          "Resolved incidents carried valuable institutional knowledge — but it rarely made it back into the KB.",
        built:
          "Engineered an LLM pipeline that auto-generates and updates KB articles from resolved incidents, with quality gates and reviewer-in-the-loop.",
        impact:
          "Knowledge reuse increased measurably and the KB became a living asset that improves with every incident.",
        tags: ["LLM Pipelines", "FastAPI", "Azure OpenAI"],
      },
      {
        title: "Multi-Agentic Chat Systems with Guardrails",
        problem:
          "Teams needed an enterprise chat that could safely reason across multiple environments, KBs, and the open web.",
        built:
          "Implemented a guardrailed multi-agent chat orchestrator integrating RAG databases, environment tools, and web search with strict policy controls.",
        impact:
          "Delivered controlled, production-safe responses while expanding the surface area of what users could ask.",
        tags: ["LangGraph", "Guardrails", "RAG", "Tool-Use"],
      },
    ],
  },
  {
    company: "Virtusa Consulting Services Pvt. Ltd.",
    role: "AI Intern",
    period: "May 2023 – Aug 2023",
    location: "India",
    blurb:
      "Prototyped a personalized GenAI learning platform that adapted to how each employee actually learns.",
    highlights: [
      {
        title: "GenAI Learning Companion",
        problem:
          "Generic learning content wasn't sticking — employees had different domains, prior knowledge, and learning styles.",
        built:
          "Built a personalized learning content pipeline using Gemini + FastAPI that analyzed employee performance history and learning patterns to dynamically adapt content.",
        impact:
          "Piloted across 400+ employees with manager-side dashboards to review feedback and scores in their domain.",
        tags: ["Gemini", "FastAPI", "Personalization", "LLM"],
      },
    ],
  },
];

export const projects = [
  {
    flagship: true,
    title: "GenAI Incident Automation Platform",
    subtitle: "Multi-agent autonomous resolution at enterprise scale",
    description:
      "A production-grade Agentic AI platform that triages, recommends, and resolves IT incidents end-to-end. Combines a RAG retrieval layer over institutional knowledge with execution agents that act on enterprise systems — turning a noisy 4,000+ daily incident queue into an auto-handled pipeline.",
    impact: [
      { metric: "~40%", label: "Auto-resolution rate in production" },
      { metric: "4,000+", label: "Daily incidents processed" },
      { metric: "L1/L2", label: "Manual effort eliminated" },
    ],
    stack: [
      "LangGraph",
      "LangChain",
      "FastAPI",
      "FAISS",
      "Azure OpenAI",
      "ServiceNow",
      "Python",
    ],
    architecture: [
      "Ingestion & Classification Agent",
      "RAG Retrieval over KB + Runbooks",
      "Resolution Recommendation Service (RRS)",
      "Execution Agent with ServiceNow tools",
      "Knowledge Generation Service (KGS) feedback loop",
      "Guardrails & Human-in-the-loop fallbacks",
    ],
  },
  {
    flagship: false,
    title: "GenAI Learning Companion",
    subtitle: "Personalized learning that adapts to the learner",
    description:
      "Personalized learning pipeline built on Gemini + FastAPI. Analyzes each employee's performance history, prior domain knowledge, and learning style to dynamically generate content in the format that actually lands. Includes a manager-side review surface for feedback and scoring.",
    impact: [
      { metric: "400+", label: "Employees in pilot" },
      { metric: "Adaptive", label: "Content style per learner" },
      { metric: "Manager", label: "Feedback dashboard" },
    ],
    stack: ["Gemini", "FastAPI", "Python", "LLM Personalization"],
    architecture: [
      "Learner profile analyzer",
      "Domain & performance signal pipeline",
      "Content style generator (Gemini)",
      "Manager review & scoring layer",
    ],
  },
  {
    flagship: false,
    title: "Multi-Agent Chat with Guardrails",
    subtitle: "Safe, tool-using enterprise assistant",
    description:
      "Multi-agent chat orchestrator integrating multiple environments, RAG databases, and web search behind strict guardrails. Designed for enterprise contexts where answers must be useful and provably controlled — not just plausible.",
    impact: [
      { metric: "Multi-env", label: "Tool-use across systems" },
      { metric: "RAG + Web", label: "Hybrid grounding" },
      { metric: "Guardrailed", label: "Policy-controlled responses" },
    ],
    stack: ["LangGraph", "LangChain", "Vector DB", "Guardrails", "FastAPI"],
    architecture: [
      "Router agent for intent + scope",
      "RAG agent over enterprise KBs",
      "Web search agent with citation",
      "Tool/execution agent per environment",
      "Policy guardrails on inputs and outputs",
    ],
  },
];

export const awards = [
  {
    title: "Pinnacle Performer",
    org: "Virtusa Managed Services Day · Jul 2025",
    badge: "Certificate of Excellence",
    detail:
      "Recognized by AIMS Practice leadership for consistently exceeding expectations and setting new benchmarks in performance and innovation.",
  },
  {
    title: "IntelliOps Hackathon Winner",
    org: "Virtusa · 2024",
    badge: "Best Innovation Implementation",
    detail:
      "Won the Domain-Specific category against 40+ teams with a production-aimed GenAI solution that shipped to enterprise clients.",
  },
  {
    title: "HighFlyer Award",
    org: "Virtusa India R&R · Q2 FY26",
    badge: "Top Performer",
    detail:
      "Awarded to the highest-impact engineers across Virtusa's India delivery teams for sustained, measurable business outcomes.",
  },
];

export const aboutNarrative = {
  intro:
    "I build AI systems that have to work on Monday morning — not just demo well on a Friday afternoon.",
  paragraphs: [
    "My focus is Agentic AI and GenAI for the enterprise: multi-agent architectures, RAG, and LLM orchestration deployed into real production environments where they're measured against real SLAs.",
    "On my flagship platform, that meant taking a noisy queue of 4,000+ daily incidents and turning ~40% of them into autonomous, hands-off resolutions — eliminating L1/L2 toil instead of just visualizing it.",
    "I care about the unglamorous parts: guardrails, evaluation, knowledge feedback loops, and the boring infrastructure that turns a clever prototype into a system an enterprise actually trusts.",
  ],
  pillars: [
    {
      title: "Production-first AI",
      copy: "Every architectural choice is anchored to uptime, latency, and human trust — not benchmark vanity.",
    },
    {
      title: "Multi-agent thinking",
      copy: "Decomposing problems into specialized agents with clear contracts, then orchestrating them with LangGraph.",
    },
    {
      title: "Knowledge as an asset",
      copy: "Closing the loop with auto-generated KB so the system gets smarter with every incident it handles.",
    },
  ],
};
