export interface PortfolioProject {
  title: string;
  projectHeading: string;
  description: string;
  imageUrl: string;
  features: string[];
  techstack: Record<string, string>;
  projectUrl?: string;
  githubUrl?: string;
  theme: string;
  gradient_from?: string;
  gradient_via?: string;
  gradient_to?: string;
  category?: string;
}

export interface Certification {
  title: string;
  subtitle: string;
  image: string;
  links: { name: string; url: string }[];
}

export const portfolioProfile = {
  name: "Ameer Hamza",
  headline: "AI Engineer",
  summary:
    "I build production-grade AI systems - from RAG pipelines and fine-tuned LLMs to autonomous agents and end-to-end workflow automation. 🚀",
  email: "ameerhmza547@gmail.com",
  phone: "+92-305-5993795",
  location: "Islamabad, Pakistan",
  socialLinks: {
    github: "https://github.com/Ameer-hamza65",
    linkedin: "https://www.linkedin.com/in/ameer-hamza-710183272/",
    leetcode: "",
  },
  education: [
    {
      degree: "Bachelor of Science in Software Engineering",
      institution: "University of Engineering & Technology, Taxila",
      period: "September 2022 – May 2026",
      grade: "CGPA: 3.37",
    }
  ],
  skills: {
    programmingLanguages: ["Python", "JavaScript", "Java"],
    frontend: ["React", "html-5", "css3"],
    backend: ["FastAPI", "sql-database"],
    toolsAndTechnologies: [
      "TensorFlow",
      "PyTorch",
      "AWS",
      "Docker",
      "Git",
      "HuggingFace",
      "LangGraph",
      "Scikit-Learn",
      "LangChain",
      "MCP",
      "n8n",
      "Make.com",
      "Zapier"
    ],
  },
  workExperience: [
    {
      title: "Freelance AI/ML Engineer",
      company: "Fiverr",
      period: "Oct 2023 – Present",
      description:
        "Delivered 50+ AI/automation solutions for global clients using Python, PyTorch, LangChain, and vector databases; improved response accuracy by 30%+ and cut inference latency by 35%.",
      link: "",
    },
    {
      title: "AI Intern",
      company: "Vync AI, Islamabad",
      period: "Jan 2026 – July 2026",
      description:
        "Contributed to ML/LLM systems and AI automation workflows using Python, PyTorch, and Transformers, improving experimentation efficiency by 20%.",
      link: "",
    },
    {
      title: "AI Automation Engineer",
      company: "Droplet Lab (Remote, Canada)",
      period: "June 2025 – Aug 2025",
      description:
        "Developed AI-powered business automation systems integrating 6+ enterprise platforms, including HubSpot, Encharge, Claude AI, Gmail, Google Sheets, and n8n, streamlining CRM synchronization, customer engagement, and internal operations through APIs and webhooks.",
      link: "",
    }
  ],
};

export const allProjects: PortfolioProject[] = [
  // AI & ML
  {
    title: "LawLM - Legal Research Assistant",
    projectHeading: "LawLM",
    description: "Legal Research Assistant",
    imageUrl: "projectLawLM.png",
    features: [
        "Python",
        "BERT",
        "BART",
        "NER",
        "FAISS",
        "LangChain",
        "FastAPI",
        "Streamlit"
    ],
    techstack: {
      Python: "",
      LangChain: "langchain.png",
      FastAPI: "Fastapi.png",
    },
    githubUrl: "https://github.com/Ameer-hamza65/LawLM-Legal-Research",
    theme: "#28418f",
    category: "AI & ML"
  },
  {
    title: "Decoding Leadership - LLM Political Speech Analysis",
    projectHeading: "Decoding Leadership",
    description: "LLM-Powered Analysis of Political Speeches",
    imageUrl: "Decoding Leadership - LLM Political Speech Analysis.png",
    features: [
        "PyTorch",
        "Transformers",
        "Qwen-1.5",
        "Gemma",
        "NLP",
        "Sentiment Analysis"
    ],
    techstack: {
      PyTorch: "",
      NLP: "",
    },
    githubUrl: "https://github.com/Ameer-hamza65/Decoding-Leadership-LLM-Powered-Analysis-of-Political-Speeches",
    theme: "#28418f",
    category: "AI & ML"
  },
  {
    title: "Supplier & Product Sourcing Agent",
    projectHeading: "Sourcing Agent",
    description: "Multi-Agent AI for Sourcing",
    imageUrl: "Supplier & Product Sourcing Agent.png",
    features: [
        "Python",
        "LangGraph",
        "LangChain",
        "Multi-Agent AI",
        "PDF/CSV Export"
    ],
    techstack: {
      Python: "",
      LangGraph: "LangGraph.png",
      LangChain: "langchain.png",
    },
    githubUrl: "https://github.com/Ameer-hamza65/Supplier-Product-Sourcing-Agent",
    theme: "#28418f",
    category: "AI & ML"
  },
  {
    title: "Highway-RL - Autonomous Driving with Deep RL",
    projectHeading: "Highway-RL",
    description: "Autonomous Driving with Deep Reinforcement Learning",
    imageUrl: "Highway-RL - Autonomous Driving with Deep RL.png",
    features: [
        "Python",
        "PyTorch",
        "Stable-Baselines3",
        "PPO",
        "Reinforcement Learning"
    ],
    techstack: {
      Python: "",
      PyTorch: "",
    },
    githubUrl: "https://github.com/Ameer-hamza65/-Highway-RL-Autonomous-Driving-with-Deep-Reinforcement-Learning",
    theme: "#28418f",
    category: "AI & ML"
  },
  {
    title: "DD-Agent - Autonomous Due Diligence Analyst",
    projectHeading: "DD-Agent",
    description: "Multi-Agent AI Financial Analysis",
    imageUrl: "DD-Agent - Autonomous Due Diligence Analyst.png",
    features: [
        "Python",
        "LangGraph",
        "LangChain",
        "Multi-Agent AI",
        "Financial Analysis"
    ],
    techstack: {
      Python: "",
      LangGraph: "LangGraph.png",
      LangChain: "langchain.png",
    },
    githubUrl: "https://github.com/Ameer-hamza65/DD-Agent-Autonomous-Due-Diligence-Analyst",
    theme: "#28418f",
    category: "AI & ML"
  },
  // Automation Projects
  {
    title: "Smart Hotel Management & Automation System",
    projectHeading: "Smart Hotel",
    description: "Smart Hotel Management & Automation System",
    imageUrl: "Smart Hotel Management System.png",
    features: [
        "n8n",
        "Google Workspace",
        "Agentic AI",
        "Email Automation",
        "Workflow Automation"
    ],
    techstack: {
      n8n: "n8n.png",
    },
    theme: "#28418f",
    category: "Automation"
  },
  {
    title: "Droplet Lab - Claude-First Automation System",
    projectHeading: "Droplet Lab",
    description: "Claude-First Automation System",
    imageUrl: "Droplet Lab - Claude-First Automation System (1).png",
    features: [
        "n8n",
        "Claude",
        "HubSpot",
        "Gmail",
        "GA4",
        "Encharge",
        "Human-in-the-loop"
    ],
    techstack: {
      n8n: "n8n.png",
    },
    theme: "#28418f",
    category: "Automation"
  },
  {
    title: "n8n Recipe Automation - Afslanking.be",
    projectHeading: "Recipe Automation",
    description: "n8n Recipe Automation",
    imageUrl: "n8n Recipe Automation - Afslankingbe.png",
    features: [
        "n8n",
        "OpenAI",
        "Telegram",
        "WordPress REST API",
        "ACF",
        "Google Sheets"
    ],
    techstack: {
      n8n: "n8n.png",
    },
    theme: "#28418f",
    category: "Automation"
  },
  {
    title: "TAVLI Diamonds — Production Social Video Automation",
    projectHeading: "TAVLI Diamonds",
    description: "Production Social Video Automation",
    imageUrl: "tavlidiamonds.png",
    features: [
        "n8n",
        "Google Gemini",
        "HeyGen API v3",
        "GoHighLevel API v3",
        "Workflow Automation"
    ],
    techstack: {
      n8n: "n8n.png",
    },
    theme: "#28418f",
    category: "Automation"
  }
];

export const featuredProjects: PortfolioProject[] = allProjects.slice(0, 3);

export const certifications: Certification[] = [
  {
    title: "Machine Learning Specialization",
    subtitle: "Stanford University (Coursera)",
    image: "coursera.png",
    links: [
      { name: "Specialization Certificate", url: "https://www.coursera.org/account/accomplishments/specialization/MO3WJ7EPOQPO" }
    ]
  },
  {
    title: "Fundamentals of NLP and Transformers",
    subtitle: "NVIDIA (Coursera)",
    image: "coursera.png",
    links: [
      { name: "Verify Certificate", url: "https://coursera.org/verify/4CPBJ685ZFQI" }
    ]
  },
  {
    title: "Generative AI Engineering with Transformers & LLMs",
    subtitle: "IBM (Credly)",
    image: "coursera.png",
    links: [
      { name: "View on Credly", url: "https://www.credly.com/go/y98CT9Cl" }
    ]
  },
  {
    title: "Building Autonomous AI Agents with LangGraph",
    subtitle: "IBM (Coursera)",
    image: "coursera.png",
    links: [
      { name: "Verify Certificate", url: "https://coursera.org/verify/REBKXGYN34L3" }
    ]
  },
  {
    title: "The Full Stack Data Scientist Bootcamp®",
    subtitle: "DataMentor - December 2023",
    image: "dataMentorLogo.png",
    links: []
  }
];
