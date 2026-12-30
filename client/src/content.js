// Single source for the site text and the search metadata. Facts follow the
// resume in public/, so update both together.

export const SITE_URL = "https://jayeed.me";
export const RESUME_PDF = "/Jayed-Bin-Jahangir-Resume.pdf";

export const person = {
  name: "Jayed Bin Jahangir",
  role: "Senior Software Engineer",
  employer: "ACI PLC",
  city: "Dhaka",
  country: "Bangladesh",
  email: "jayedbinjahangir@gmail.com",
  github: "https://github.com/jayeeed",
  linkedin: "https://www.linkedin.com/in/jayeed/",
  headline: "I build the backends that make AI products work.",
  summary:
    "I am a senior software engineer at ACI PLC in Dhaka, where I own the company's LLM gateway. I build AI agents, RAG pipelines and model serving in Python and FastAPI, from architecture to production.",
};

export const seo = {
  title: "Jayed Bin Jahangir | Senior AI & Backend Software Engineer",
  description:
    "Jayed Bin Jahangir is a senior software engineer in Dhaka building LLM gateways, AI agents and RAG systems with Python and FastAPI. See work and resume.",
};

// Results as stated in the current resume
export const facts = [
  {
    value: "~40%",
    label: "higher throughput from fine-tuned, quantized open-source LLMs",
  },
  { value: "~30%", label: "fewer failed agent runs on multi-step tasks" },
  { value: "~25%", label: "lower LLM API costs through semantic caching" },
];

// Each claim points at the job, product or repository that backs it up.
export const roles = [
  {
    id: "ai",
    label: "AI / LLM engineer",
    pitch:
      "I take LLM systems past the demo: agents that recover, answers you can measure, and costs you can control.",
    proof: [
      {
        claim: "Agents that finish the job",
        evidence:
          "Built multi-agent systems with custom tool orchestration, memory and state recovery, cutting failed runs by about 30%.",
        source: "GoAgents",
        href: "#work",
      },
      {
        claim: "Your own models, not only APIs",
        evidence:
          "Fine-tuned open-source LLMs on 50k+ samples with LoRA and QLoRA, and serve custom models on on-premise GPUs.",
        source: "MyAlice, ACI PLC",
        href: "#experience",
      },
      {
        claim: "Retrieval that finds the right context",
        evidence:
          "Built enterprise RAG with hybrid retrieval, document chunking and vector search in Qdrant.",
        source: "MyAlice, GoAgents",
        href: "#experience",
      },
      {
        claim: "Quality you can measure",
        evidence:
          "Set up evaluation of response quality, latency and retrieval accuracy, and published a pipeline that can block a bad release.",
        source: "AI Quality Gateway",
        href: "https://github.com/jayeeed/LLM-eval",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend / platform engineer",
    pitch:
      "I build the platform other teams depend on, and I stay responsible for it after launch.",
    proof: [
      {
        claim: "Owner of a company-wide gateway",
        evidence:
          "Built and own the LLM gateway behind all internal AI applications, across OpenAI, Gemini and on-premise models.",
        source: "ACI PLC",
        href: "#experience",
      },
      {
        claim: "Reliable under failure",
        evidence:
          "Designed routing with fallback and load balancing, so provider outages and rate limits do not reach the user.",
        source: "OmniAI",
        href: "#work",
      },
      {
        claim: "Production operations",
        evidence:
          "Run services on FastAPI, Docker, Redis and Linux with CI/CD, tracing and fast incident response.",
        source: "ACI PLC",
        href: "#experience",
      },
      {
        claim: "APIs other developers use",
        evidence:
          "Published SDKs with sync and async clients, streaming, typed errors and automatic retries.",
        source: "Bangla AI SDK",
        href: "https://github.com/jayeeed/bangla-ai-sdk-python",
      },
    ],
  },
  {
    id: "lead",
    label: "Senior / lead engineer",
    pitch:
      "I set the technical direction for AI systems and help the people around me build them well.",
    proof: [
      {
        claim: "Architecture across an organisation",
        evidence:
          "Lead decisions on AI systems and set the standards for model integration, service design and deployment.",
        source: "ACI PLC",
        href: "#experience",
      },
      {
        claim: "Mentoring",
        evidence:
          "Run architecture reviews and mentor junior developers on LLM integration and backend design.",
        source: "ACI PLC",
        href: "#experience",
      },
      {
        claim: "Whole products, not only parts",
        evidence:
          "Architected a multi-tenant platform where businesses configure, evaluate and deploy their own agents.",
        source: "GoAgents",
        href: "#work",
      },
      {
        claim: "Work you can inspect",
        evidence:
          "Five Python packages on PyPI and one on npm, all with public source code.",
        source: "GitHub",
        href: "https://github.com/jayeeed",
      },
    ],
  },
];

export const platforms = [
  {
    name: "GoAgents",
    kind: "AI agent platform for businesses",
    href: "https://go-agents.app/",
    points: [
      "Multi-tenant: users configure, evaluate and deploy agents with their own tools and long-term memory.",
      "Stateful LangGraph workflows with fallback routing and state recovery cut failed runs by about 30%.",
      "Hybrid search in Qdrant and Redis caching keep responses under a second across multi-turn chats.",
    ],
    stack: ["FastAPI", "LangGraph", "Qdrant", "Redis", "Docker"],
  },
  {
    name: "OmniAI",
    kind: "LLM gateway and observability platform",
    href: "https://omniai.go-agents.app/",
    points: [
      "One API for OpenAI, Gemini and custom models, with fallback and load balancing.",
      "Semantic caching with Redis and Qdrant lowered API costs by about 25%.",
      "Tracks latency, token usage, error rates and traces for every routed model.",
    ],
    stack: ["FastAPI", "LangChain", "PostgreSQL", "Redis", "Qdrant"],
  },
  {
    name: "ShelfViz",
    kind: "Computer vision for shelf restocking",
    points: [
      "Fine-tuned YOLOv8 models detect retail stock from overhead video in real time.",
      "Processes each frame in under 100 ms.",
      "Optimised for edge devices while keeping detection accuracy above 94%.",
    ],
    stack: ["PyTorch", "YOLO", "OpenCV", "FastAPI", "Docker"],
  },
];

export const projects = [
  {
    name: "OmniAI Kit",
    what: "The Python SDK for OmniAI, with streaming, structured outputs and an async client.",
    stack: ["Python", "Pydantic", "SSE"],
    links: [
      ["PyPI", "https://pypi.org/project/omniai-kit/"],
      ["Code", "https://github.com/jayeeed/omniai-sdk"],
    ],
  },
  {
    name: "Bangla AI SDK",
    what: "Official Python SDK for the Bangla AI Gateway, covering Bengali chat, document OCR, speech-to-text and speech synthesis.",
    stack: ["Python", "httpx", "WebSocket"],
    links: [
      ["PyPI", "https://pypi.org/project/bangla-ai-sdk/"],
      ["Code", "https://github.com/jayeeed/bangla-ai-sdk-python"],
    ],
  },
  {
    name: "AI Quality Gateway",
    what: "Scores LLM, RAG and agent output with parallel evaluators, then passes, flags or blocks the release.",
    stack: ["Python", "Ollama", "Gemini"],
    links: [["Code", "https://github.com/jayeeed/LLM-eval"]],
  },
  {
    name: "LangGraph RAG",
    what: "An agent that chooses its own tools, searches a Qdrant knowledge base and traces every step in LangSmith.",
    stack: ["LangGraph", "Qdrant", "FastAPI"],
    links: [["Code", "https://github.com/jayeeed/langgraph-rag"]],
  },
  {
    name: "AI Image Analysis",
    what: "Upload a photo, detect the objects in it, then ask questions about what was found.",
    stack: ["Next.js", "FastAPI", "YOLO", "Gemini"],
    links: [["Code", "https://github.com/jayeeed/image-analysis-yolo"]],
  },
  {
    name: "fb-gapi",
    what: "Sync and async Python SDK for sending text and images through Facebook Messenger.",
    stack: ["Python", "Graph API"],
    links: [
      ["PyPI", "https://pypi.org/project/fb-gapi/"],
      ["Code", "https://github.com/jayeeed/fb-gapi"],
    ],
  },
];

export const experience = [
  {
    title: "Senior Software Engineer",
    company: "ACI PLC",
    place: "Dhaka",
    dates: "January 2026 to present",
    points: [
      "Built and own the company's LLM gateway, which gives all internal AI applications one route to OpenAI, Gemini and custom on-premise models.",
      "Deploy and tune custom LLMs on on-premise GPU infrastructure, including serving and scaling.",
      "Lead architecture decisions for AI systems across the organisation, setting standards for model integration, service design and deployment.",
      "Build AI infrastructure with FastAPI, Docker, Redis, Linux and CI/CD, with a focus on uptime and fast incident response.",
      "Monitor response quality, latency and retrieval accuracy through evaluation and observability workflows.",
      "Run architecture reviews and mentor junior developers.",
    ],
  },
  {
    title: "Software Engineer",
    company: "MyAlice",
    place: "Dhaka",
    dates: "March 2024 to December 2025",
    points: [
      "Architected production multi-agent systems with LangGraph, LangChain and Gemini ADK, including custom tool orchestration, memory and long-running workflows.",
      "Fine-tuned open-source LLMs on 50k+ custom samples with LoRA and QLoRA; 4-bit and 8-bit quantization raised throughput by about 40% and reduced GPU memory use.",
      "Built enterprise RAG pipelines with hybrid retrieval, embeddings, document chunking and vector search.",
      "Added prompt evaluation, retrieval testing and logging that made responses more consistent and debugging simpler.",
      "Built reusable AI SDKs and backend components for faster integration of LLM features.",
    ],
  },
  {
    title: "Software Engineer, Intern",
    company: "TactSoft",
    place: "Dhaka",
    dates: "July 2023 to February 2024",
    points: [
      "Developed backend features in Python and FastAPI for production projects.",
      "Wrote unit tests, took part in code reviews and documented technical processes.",
    ],
  },
];

export const skills = [
  [
    "LLMs and agents",
    "LangGraph, LangChain, LlamaIndex, Gemini ADK, RAG, MCP, prompt and context engineering",
  ],
  ["Model work", "LoRA/QLoRA, Unsloth, vLLM, PyTorch, YOLO, OpenCV"],
  ["Backend", "Python, FastAPI, Django, microservices, system design"],
  ["Data", "Qdrant, PostgreSQL, pgvector, Redis"],
  ["Cloud and delivery", "Docker, CI/CD, GitHub Actions, Linux, AWS, GCP, Cloudflare"],
  ["Web", "TypeScript, JavaScript, React, Next.js"],
];

export const education = {
  degree: "BSc in Computer Science and Engineering",
  school: "Stamford University Bangladesh",
  dates: "Graduated March 2023",
  detail:
    "Research on enhancing computer vision models, and a final-year project in IoT home automation.",
};

export const certifications = [
  ["Prompt Design in Vertex AI", "Google Cloud, May 2024"],
  ["Artificial Intelligence", "EDGE, IIT, August 2023"],
];
