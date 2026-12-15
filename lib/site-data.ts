export const intro = {
  name: "Lucas Pires Simão",
  title: "Senior DevOps Engineer & Cloud Architect",
  location: "Based in Brazil",
  summary:
    "I build and operate AWS and Microsoft Azure platforms, with a focus on reliable application delivery, infrastructure automation and production visibility.",
  detail:
    "My work combines Kubernetes on EKS and AKS, Terraform, CI/CD and observability. Across hospitality, payments and digital services, I have rebuilt cloud environments, improved delivery workflows and supported PCI compliance.",
};

export const quickFacts = [
  "10+ years in infrastructure and cloud operations",
  "AWS and Microsoft Azure · Kubernetes on EKS and AKS",
  "Experience in critical environments, compliance-heavy contexts and global infrastructure",
  "Strong builder profile across internal tooling, AI automation and technical platforms",
];

export const heroStats = [
  { value: "10+", label: "Years in infrastructure and cloud operations" },
  { value: "2", label: "Clouds run in production: AWS and Microsoft Azure" },
  { value: "4", label: "Senior roles across hospitality, payments and digital services" },
  { value: "PCI", label: "ISA and PCIP certified, compliance-heavy delivery" },
];

export const principles = [
  {
    title: "I prefer systems over isolated fixes",
    text:
      "I am usually less interested in solving one incident than in removing the class of failure behind it. That means better delivery primitives, clearer observability, stronger defaults and less hidden operational knowledge.",
  },
  {
    title: "Reliability is an engineering choice",
    text:
      "Availability, rollback quality, incident recovery and performance behavior are all design decisions. The goal is not only uptime, but operational confidence.",
  },
  {
    title: "Automation should reduce cognitive load",
    text:
      "Good automation is not there just to save minutes. It reduces ambiguity, sharp edges and the amount of context a team needs to operate safely.",
  },
  {
    title: "Security needs runtime realism",
    text:
      "I have worked in PCI-oriented and security-sensitive environments, so I tend to think about controls in terms of how they behave in real delivery and runtime conditions, not only in policy documents.",
  },
];

export const openSourceProjects = [
  {
    name: "HARM",
    fullName: "Home Assistant Remote Media",
    description:
      "An open-source, local-first Android app that turns older tablets into focused camera and media displays controlled by Home Assistant automations.",
    tags: ["Home Assistant", "Android", "RTSP", "Local-first"],
    url: "https://harm-app.github.io/",
    icon: "/images/harm-icon-192.png",
  },
  {
    name: "notefor.one",
    fullName: "Encrypted one-time note sharing",
    description:
      "An open-source, self-hostable application for sharing end-to-end encrypted notes that disappear after one explicit reveal.",
    tags: ["AES-256-GCM", "Node.js", "Privacy", "Self-hosted"],
    url: "https://notefor-one.github.io/",
    icon: "/images/notefor-one.svg",
  },
];

export const experience = [
  {
    "company": "QikServe",
    "role": "Senior DevOps Engineer",
    "period": "Dec 2023 – Present",
    "overview": "Digital ordering and payment solutions for the hospitality industry.",
    "points": [
      "Automate AWS and Microsoft Azure infrastructure with Terraform, Shell scripting and PowerShell.",
      "Deploy applications on EKS and AKS, and maintain AWS architectures using ECS, IAM, Auto Scaling, Lambda, S3, RDS and Control Tower.",
      "Build CI/CD pipelines with Jenkins and Azure DevOps; monitor applications and infrastructure with Datadog and CloudWatch."
    ],
    "stack": [
      "AWS",
      "Microsoft Azure",
      "EKS / AKS",
      "Terraform",
      "Azure DevOps",
      "Datadog"
    ],
    "achievement": "Introduced AI-assisted integration testing and took responsibility for PCI certification activities."
  },
  {
    "company": "Hyperlocal",
    "role": "Senior DevOps Engineer",
    "period": "Jan 2023 – Dec 2023",
    "overview": "Integrated platforms for payments, order management, and health and wellness services.",
    "points": [
      "Automated AWS and Microsoft Azure infrastructure with Terraform, Ansible, Python and Shell scripting.",
      "Managed containerized applications on ECS, EKS and AKS to support scalability and availability.",
      "Built CI/CD pipelines with Azure DevOps, GitHub and Jenkins, with monitoring through Grafana, CloudWatch and ELK."
    ],
    "stack": [
      "AWS",
      "Microsoft Azure",
      "EKS / AKS",
      "Terraform",
      "Ansible",
      "Azure DevOps"
    ],
    "achievement": "Rebuilt company deployment environments with a focus on FinOps, performance and infrastructure architecture."
  },
  {
    "company": "Worc",
    "role": "Senior DevOps Engineer",
    "period": "Nov 2021 – Jan 2023",
    "overview": "A social impact company connecting people with jobs in bars and restaurants.",
    "points": [
      "Built CI/CD pipelines with GitLab and AWS CodePipeline, and managed ECS clusters and Docker images.",
      "Implemented DNS routing with Cloudflare and Route 53, managed RDS databases and maintained pfSense VPN services.",
      "Applied Auto Scaling and CloudWatch monitoring to support availability and incident response."
    ],
    "stack": [
      "AWS",
      "ECS",
      "GitLab",
      "CodePipeline",
      "Terraform",
      "CloudWatch"
    ],
    "achievement": "Built the company’s AWS account and cloud infrastructure from the ground up."
  },
  {
    "company": "Quero 2 Pay",
    "role": "DevOps Engineer",
    "period": "Jul 2020 – Dec 2021",
    "overview": "Nationwide payment technology company that evolved into a holding company.",
    "points": [
      "Built automated application delivery with GitLab, AWS CodePipeline, ECS and Docker.",
      "Implemented WAF protection and managed RDS, pfSense VPN, HashiCorp Vault and monitoring services.",
      "Migrated Google Cloud services to AWS and supported PCI DSS, PCI PIN and payment network approval activities."
    ],
    "stack": [
      "AWS",
      "ECS",
      "Terraform",
      "Vault",
      "WAF",
      "PCI DSS"
    ],
    "achievement": "Built the deployment architecture from scratch and helped achieve PCI DSS compliance."
  }
];

export const focusAreas = [
  "AWS",
  "Microsoft Azure",
  "Kubernetes / EKS / AKS",
  "ECS",
  "Terraform",
  "CI/CD",
  "Jenkins",
  "Azure DevOps",
  "Cloudflare",
  "Datadog",
  "Docker",
  "Linux",
  "Python",
  "Bash",
  "PostgreSQL / MySQL",
  "WAF",
  "PCI DSS",
  "Observability",
  "Incident Response",
  "Platform Engineering",
  "AI Automation",
];

export const selectedWork = [
  {
    title: "Infrastructure documentation systems",
    kind: "Internal tooling",
    text:
      "I build systems that turn cloud and platform sprawl into usable operational documentation. The goal is not static documentation, but faster diagnosis, clearer ownership and more reliable change management.",
    stack: ["Python", "Cloud APIs", "Automation", "Documentation"],
    link: "https://github.com/lucaspiressimao",
  },
  {
    title: "AI-powered infrastructure assistants",
    kind: "AI + operations",
    text:
      "I am interested in assistants that work with real infrastructure context and useful execution boundaries, especially for diagnosis, operational workflows and internal engineering support.",
    stack: ["AI", "Infrastructure context", "Tooling", "Automation"],
    link: "https://github.com/lucaspiressimao",
  },
  {
    title: "Audio transcription platform",
    kind: "Product + infrastructure",
    text:
      "A builder-style project that combines application delivery, backend operations and practical product thinking. It reflects how I like to work when product and infrastructure are tightly connected.",
    stack: ["FastAPI", "Docker", "PostgreSQL", "OpenAI"],
    link: "https://github.com/lucaspiressimao/transcriber-web",
  },
  {
    title: "Secure one-time sharing tooling",
    kind: "Security utility",
    text:
      "A small but useful example of applying infrastructure and security thinking to a focused product problem, with attention to minimal operational surface area and safe default behavior.",
    stack: ["Docker", "Security", "Deployment", "Cloud hosting"],
    link: "https://notefor-one.github.io/",
  },
];

export const writingTopics = [
  "What high-availability infrastructure work actually looks like in practice",
  "Kubernetes operations after provisioning: where complexity really starts",
  "Observability as an operational decision system, not a dashboard collection",
  "Cloudflare, edge protection and runtime security tradeoffs",
  "Platform engineering for teams that need less friction, not more abstraction",
  "Using AI where it genuinely helps infrastructure work",
];

export const learning = {
  certifications: [
    "PCI Internal Security Assessor (ISA)",
    "Payment Card Industry Professional (PCIP)",
    "AWS Monitoring and Reporting",
    "DevOps & Agile Culture",
    "Professional DevOps · IGTI · 2021",
    "Scrum Fundamentals · 2017",
    "CPRE Foundation Level · IREB · 2016",
  ],
  education: [
    "MBA in Cybersecurity · FIAP · 2023",
    "Degree in Systems Analysis · FATEC · 2015",
    "Degree in Marketing and Advertising · FACEF · 2006",
  ],
};

export const contact = {
  email: "lucaspiressimao@gmail.com",
  github: "https://github.com/lucaspiressimao",
  linkedin: "https://www.linkedin.com/in/lucaspiressimao/",
  cv: "/docs/CurriculumLucasPiresSimao.pdf",
};
