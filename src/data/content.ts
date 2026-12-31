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
    "name": "RAG / LangChain",
    "icon": "/images/home/education-skill/skill-3.svg",
    "rating": 5
  },
  {
    "name": "PostgreSQL",
    "icon": "/images/home/education-skill/skill-4.svg",
    "rating": 5
  },
  {
    "name": "Kafka / Redis",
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
    { title: "Direct CV (PDF)", href: "/Bar_Binyamin_CV_Python.pdf" },
  ],
  contactInfo: [
    { type: "email", label: "bar.benjamin123@gmail.com", link: "mailto:bar.benjamin123@gmail.com" },
    { type: "phone", label: "+972 55 970 0592", link: "tel:+972559700592" },
  ],
};

export const workData = [
  {
    "image": "/images/work/work-img-2.jpg",
    "title": "01 / Motion Clip Discovery",
    "client": "Data & Analytics · GitHub",
    "description": "Python/NumPy ETL turns dense vehicle-location point clouds into a DuckDB SQL catalog with a Streamlit and Plotly dashboard. The default run processes 1 billion synthetic points across 1,000 frame records, with automated tests run by GitHub Actions.",
    "tags": [
      "Python",
      "NumPy",
      "SQL",
      "DuckDB",
      "Streamlit",
      "Plotly",
      "pytest"
    ],
    "slug": "motion-clip-discovery",
    "link": "https://github.com/bar-benjamin/motion_clip_discovery"
  },
  {
    "image": "/images/work/work-img-6.jpg",
    "title": "02 / Image Matching Challenge",
    "client": "Computer Vision · GitHub",
    "description": "Matches photos of one scene from different viewpoints by combining three pretrained deep learning models (LoFTR, SuperGlue, QuadTree Attention). Filters false matches with MAGSAC and scores camera pose against ground truth with mean average accuracy.",
    "tags": [
      "Python",
      "PyTorch",
      "OpenCV",
      "NumPy",
      "pandas",
      "Jupyter"
    ],
    "slug": "image-matching-challenge",
    "link": "https://github.com/bar-benjamin/Image-Matching-Challenge"
  },
  {
    "image": "/images/work/work-img-4.jpg",
    "title": "03 / IoT Infrastructure",
    "client": "Backend Infrastructure · GitHub",
    "description": "Companies register products and IoT devices in MySQL, and devices send time-stamped updates to MongoDB. Includes a RabbitMQ notification service, database health checks, and a Python watchdog that restarts the server.",
    "tags": [
      "Java",
      "Dropwizard",
      "MySQL",
      "MongoDB",
      "RabbitMQ",
      "Docker",
      "GitHub Actions",
      "Python"
    ],
    "slug": "iot-infrastructure",
    "link": "https://github.com/bar-benjamin/IoT-Infrastructure-Backend"
  }
];
