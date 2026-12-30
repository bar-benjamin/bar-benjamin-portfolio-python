export const resumePdf = {
  path: "/Bar_Binyamin_CV_Python.pdf",
  filename: "Bar_Binyamin_CV_Python.pdf",
};

export const contactBar = {
  contactItems: [
    {
      type: "email",
      label: "bar.benjamin123@gmail.com",
      icon: "/images/icon/mail-icon.svg",
      link: "mailto:bar.benjamin123@gmail.com",
    },
    {
      type: "phone",
      label: "+972 55 970 0592",
      icon: "/images/icon/call-icon.svg",
      link: "tel:+972559700592",
    },
    {
      type: "resume",
      label: "Download CV PDF",
      icon: "/images/icon/cv-icon.svg",
      link: "/Bar_Binyamin_CV_Python.pdf",
    },
  ],
  socialItems: [
    {
      platform: "github",
      icon: "/images/icon/github-icon.svg",
      link: "https://github.com/bar-benjamin",
    },
  ],
};

export const educationData = {
  education: [
    {
      title: "The Open University of Israel — 2023–2026",
      description:
        "B.Sc. in Computer Science with a focus on distributed systems, algorithms, databases, and software engineering.",
    },
    {
      title: "The Open University ICPC — 3rd Place",
      description:
        "Placed 3rd out of 30 teams in a competitive programming contest, solving algorithmic challenges under strict time limits.",
    },
  ],
  skills: [
  {
    "name": "Python",
    "icon": "/images/home/education-skill/skill-1.svg",
    "rating": 5
  },
  {
    "name": "FastAPI",
    "icon": "/images/home/education-skill/skill-2.svg",
    "rating": 5
  },
  {
    "name": "LangGraph / RAG",
    "icon": "/images/home/education-skill/skill-3.svg",
    "rating": 5
  },
  {
    "name": "MongoDB",
    "icon": "/images/home/education-skill/skill-4.svg",
    "rating": 5
  },
  {
    "name": "RabbitMQ / Redis",
    "icon": "/images/home/education-skill/skill-5.svg",
    "rating": 4
  },
  {
    "name": "AWS / Docker",
    "icon": "/images/home/education-skill/skill-6.svg",
    "rating": 5
  }
],
};

export const contactLinks = {
  socialLinks: [
    { title: "GitHub Profile", href: "https://github.com/bar-benjamin" },
    { title: "Featured E-Commerce Repo", href: "https://github.com/bar-benjamin/agentic-ecommerce-python" },
    { title: "Direct CV (PDF)", href: "/Bar_Binyamin_CV_Python.pdf" },
  ],
  contactInfo: [
    { type: "email", label: "bar.benjamin123@gmail.com", link: "mailto:bar.benjamin123@gmail.com" },
    { type: "phone", label: "+972 55 970 0592", link: "tel:+972559700592" },
  ],
};

export const workData = [
  {
    "image": "/images/work/work-img-1.jpg",
    "title": "01 / Agentic E-Commerce Microservices Platform",
    "client": "Featured Architecture \u00b7 GitHub",
    "description": "Built eight FastAPI microservices using async HTTPX and RabbitMQ (aio-pika) for event-driven order/payment workflows, MongoDB (Motor) persistence, Redis caching, JWT API Gateway with rate limiting, and a LangGraph + LangChain shopping agent with agentic RAG. The agent searches products, reviews, and store policies by meaning in Qdrant, cites its sources, manages carts, and places orders only after the shopper confirms. Search puts the right item in the top 5 for 93% of 54 test questions written for the project.",
    "tags": [
      "LLMs",
      "GenAI",
      "AI Agents",
      "RAG",
      "Prompt Engineering",
      "Embeddings",
      "Vector DBs (Qdrant)",
      "Python",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "MongoDB",
      "RabbitMQ",
      "Redis",
      "Docker Compose"
    ],
    "slug": "agentic-ecommerce-platform",
    "link": "https://github.com/bar-benjamin/agentic-ecommerce-python"
  },
  {
    "image": "/images/work/work-img-2.jpg",
    "title": "02 / Motion Clip Discovery",
    "client": "Data & Analytics \u00b7 GitHub",
    "description": "Finds recorded-drive clips by ego motion. Python/NumPy ETL turns 1B vehicle-location point clouds into a DuckDB SQL catalog with a Streamlit + Plotly dashboard.",
    "tags": [
      "Python",
      "NumPy",
      "DuckDB",
      "Streamlit",
      "Plotly"
    ],
    "slug": "motion-clip-discovery",
    "link": "https://github.com/bar-benjamin/motion_clip_discovery"
  },
  {
    "image": "/images/work/work-img-3.jpg",
    "title": "03 / Minimax Game",
    "client": "Systems & Algorithms \u00b7 GitHub",
    "description": "Multiplayer turn-based strategy game implemented in C/C++ and Python with TCP networking and multithreading.",
    "tags": [
      "C/C++",
      "Python",
      "TCP",
      "Multithreading"
    ],
    "slug": "minimax-game",
    "link": "https://github.com/bar-benjamin/minimax-game"
  },
  {
    "image": "/images/work/work-img-4.jpg",
    "title": "04 / IoT Infrastructure",
    "client": "Backend Infrastructure \u00b7 GitHub",
    "description": "Multithreaded backend infrastructure system for companies to monitor and manage connected IoT devices and product telemetry.",
    "tags": [
      "Java",
      "Dropwizard",
      "Multithreading",
      "Backend"
    ],
    "slug": "iot-infrastructure",
    "link": "https://github.com/bar-benjamin/IoT-Infrastructure-Backend"
  },
  {
    "image": "/images/work/work-img-5.jpg",
    "title": "05 / YouTube Clone",
    "client": "Full-Stack Platform \u00b7 GitHub",
    "description": "Full-stack video-sharing platform modeled on YouTube's architecture with media uploads, feeds, and user channels.",
    "tags": [
      "React",
      "Node.js",
      "MongoDB"
    ],
    "slug": "youtube-clone",
    "link": "https://github.com/bar-benjamin/youtube-clone"
  }
];
