import type {
  Education,
  Experience,
  NavLink,
  Project,
  SkillCategory,
} from "./types";

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    icon: "Code2",
    skills: ["Python", "SQL", "Shell Scripting", "Java (basics)"],
  },
  {
    id: "bigdata",
    title: "Big Data",
    icon: "Database",
    skills: ["PySpark", "Hadoop", "Apache Kafka", "HDFS"],
  },
  {
    id: "dataeng",
    title: "Data Engineering",
    icon: "GitBranch",
    skills: [
      "Apache Airflow",
      "ETL Pipelines",
      "Data Warehousing",
      "Data Modeling",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Storage",
    icon: "Cloud",
    skills: ["AWS S3", "AWS Glue", "IAM", "EC2"],
  },
  {
    id: "visualization",
    title: "Visualization",
    icon: "BarChart3",
    skills: ["Power BI", "DAX", "Data Studio", "Matplotlib"],
  },
  {
    id: "tools",
    title: "Tools & Ops",
    icon: "Wrench",
    skills: ["Git", "Linux", "Docker", "Jenkins"],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "infosys",
    company: "Infosys",
    role: "Systems Engineer — Data Engineering",
    period: "Jul 2023 – Present",
    location: "Bangalore, India",
    bullets: [
      "Built and orchestrated production-grade ETL pipelines using Apache Airflow and PySpark, processing 50M+ daily records with 30% efficiency gain.",
      "Led data migration and IAM compliance analytics project, ensuring regulatory adherence and reducing compliance audit time by 40%.",
      "Designed distributed data processing workflows using Hadoop and Kafka for real-time event streaming at sub-second latency.",
      "Developed Star Schema data warehouse models on AWS S3, enabling self-service analytics via Power BI dashboards.",
      "Collaborated across Agile squads, delivering scalable microservice-aligned data solutions that cut pipeline failures by 25%.",
    ],
    tech: [
      "PySpark",
      "Airflow",
      "Kafka",
      "AWS S3",
      "Python",
      "SQL",
      "Power BI",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "rt-social-analytics",
    title: "Real-Time Social Media Analytics",
    description:
      "End-to-end streaming analytics platform ingesting social media data in real time, processing sentiment and trend signals, and surfacing insights in an interactive Power BI dashboard.",
    techStack: [
      "Apache Kafka",
      "PySpark Streaming",
      "Python",
      "AWS S3",
      "Power BI",
    ],
    architecture:
      "Twitter API → Kafka Topics → PySpark Structured Streaming → Parquet on S3 → Power BI",
    impact:
      "Processed 10K+ events/sec with sub-2s latency; enables brand monitoring and trend detection at scale.",
    image: "/assets/generated/hero-data-pipeline.dim_1400x700.jpg",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: "ai-legal-assistant",
    title: "AI Legal Case Assistant",
    description:
      "NLP-based intelligent system that analyzes court case documents, predicts litigation outcomes, and extracts key legal entities to assist legal professionals in research.",
    techStack: [
      "Python",
      "BERT / Transformers",
      "SpaCy",
      "FastAPI",
      "PostgreSQL",
    ],
    architecture:
      "Case Corpus → NLP Preprocessing → BERT Fine-tuning → REST API → Web UI",
    impact:
      "Reduced manual case research time by 60%; achieved 82% prediction accuracy on held-out test set.",
    image: "/assets/generated/hero-data-pipeline.dim_1400x700.jpg",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: "iam-compliance-pipeline",
    title: "IAM Compliance Data Pipeline",
    description:
      "Automated pipeline that collects, normalizes, and audits IAM policy data across cloud accounts, generating compliance reports for regulatory frameworks.",
    techStack: [
      "Apache Airflow",
      "Python",
      "AWS S3",
      "AWS Glue",
      "SQL",
      "Power BI",
    ],
    architecture:
      "AWS IAM APIs → Airflow DAGs → Glue Transforms → S3 Data Lake → Power BI Reports",
    impact:
      "Cut compliance audit preparation from 3 days to 4 hours; covered 100% of cloud access events.",
    image: "/assets/generated/hero-data-pipeline.dim_1400x700.jpg",
    githubUrl: "https://github.com",
    featured: false,
  },
];

export const EDUCATION: Education[] = [
  {
    id: "btech",
    degree: "B.Tech in Information Technology",
    institution: "Anna University",
    period: "2019 – 2023",
    details: [
      "Coursework: Data Structures, Algorithms, Database Management, Distributed Systems",
      "Final year project on distributed stream processing using Apache Kafka",
    ],
  },
];

export const SOCIAL_LINKS = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  email: "mailto:hello@dataengineer.dev",
  leetcode: "https://leetcode.com",
};
