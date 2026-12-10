export interface ResumeChunk {
  id: string;
  section:
    | "Summary"
    | "Experience"
    | "Skills"
    | "Projects"
    | "Education"
    | "Certifications"
    | "Contact";
  title: string;
  anchor: string;
  keywords: string[];
  summary: string;
  details: string[];
}

export const RESUME_CHUNKS: ResumeChunk[] = [
  {
    id: "summary-profile",
    section: "Summary",
    title: "Professional Summary",
    anchor: "#about",
    keywords: ["summary", "about", "overview", "supraja", "rontala", "data engineer", "aws", "snowflake", "background"],
    summary: "Supraja Rontala is a Data Engineer with 4+ years of experience building ETL/ELT pipelines on AWS and Snowflake.",
    details: [
      "Experience includes financial data, enterprise lakehouses, streaming analytics, and real-time healthcare platforms.",
      "Core strengths include PySpark, SQL, Python, Apache Airflow, dbt, Apache Kafka, and data quality.",
    ],
  },
  {
    id: "exp-savan",
    section: "Experience",
    title: "Savan IPA LLC — Data Engineer (May 2026 – Present)",
    anchor: "#experience",
    keywords: ["savan", "current", "present", "aws", "redshift", "athena", "pyspark", "airflow", "iceberg", "latency"],
    summary: "Supraja is a Data Engineer at Savan IPA LLC, optimizing AWS data pipelines and Airflow workflows.",
    details: [
      "Debugged SQL and execution bottlenecks in Redshift and Athena, cutting ETL/ELT query latency by 40%.",
      "Designed Apache Iceberg open table formats on S3, improving partition pruning efficiency by 35%.",
      "Automated Airflow DAG workflows with retries, dependency management, error handling, and SLA monitoring.",
    ],
  },
  {
    id: "exp-rebecca",
    section: "Experience",
    title: "Rebecca Everlene Trust Company — Data Analyst (May 2025 – Apr 2026)",
    anchor: "#experience",
    keywords: ["rebecca", "pyspark", "glue", "snowflake", "dbt", "kinesis", "fraud", "great expectations", "5m"],
    summary: "At Rebecca Everlene Trust Company, Supraja built fault-tolerant AWS and Snowflake pipelines processing 5M+ financial records daily.",
    details: [
      "Built PySpark pipelines on AWS Glue and S3 at 99.8% reliability across 200K+ customer accounts.",
      "Created a medallion Snowflake lakehouse and incremental dbt ELT workflows with lineage.",
      "Reduced query latency from 2.5 seconds to 180 milliseconds and delivered sub-minute streaming fraud analytics.",
    ],
  },
  {
    id: "exp-unt",
    section: "Experience",
    title: "University of North Texas — Student Assistant (Mar 2024 – May 2025)",
    anchor: "#experience",
    keywords: ["unt", "university", "student assistant", "mysql", "python", "sql", "validation", "reporting"],
    summary: "Supraja streamlined data validation and reporting workflows at the University of North Texas.",
    details: [
      "Shortened dataset turnaround from 3 days to under 6 hours.",
      "Maintained MySQL reporting datasets for 300+ students.",
      "Automated ETL validation and schema consistency checks.",
    ],
  },
  {
    id: "exp-internshala",
    section: "Experience",
    title: "Internshala — Data Engineer Intern (Jul 2021 – Dec 2021)",
    anchor: "#experience",
    keywords: ["internshala", "intern", "python", "sql", "tableau", "power bi", "etl", "pandas"],
    summary: "Supraja built Python and SQL ETL workflows and analytics dashboards at Internshala.",
    details: [
      "Reduced preprocessing runtime from 4 hours to under 25 minutes.",
      "Reduced large-scale transformation latency from 18 minutes to under 4 minutes.",
      "Produced Tableau and Power BI dashboards and implemented data quality workflows.",
    ],
  },
  {
    id: "skills",
    section: "Skills",
    title: "Technical Skills",
    anchor: "#techstack",
    keywords: ["skills", "python", "sql", "pyspark", "r", "aws", "snowflake", "databricks", "dbt", "kafka", "spark", "airflow", "docker", "kubernetes"],
    summary: "Supraja's stack spans Python, SQL, PySpark, R, AWS, Snowflake, Databricks, dbt, Kafka, Spark, orchestration, and data quality.",
    details: [
      "AWS: Redshift, Athena, Glue, S3, Lambda, Kinesis, and CloudWatch.",
      "Big data: Apache Spark, PySpark Structured Streaming, Kafka, CDC, and event-driven architecture.",
      "Data quality and delivery: Great Expectations, Airflow, Dagster, Prefect, Docker, Kubernetes, Git, and CI/CD.",
    ],
  },
  {
    id: "proj-healthcare",
    section: "Projects",
    title: "Real-Time Healthcare Data Platform & Feature Store",
    anchor: "#work",
    keywords: ["project", "healthcare", "kinesis", "glue", "snowflake", "pyspark", "feature store", "clinical"],
    summary: "Built a real-time platform processing 3M+ clinical events daily for an ML feature store.",
    details: ["Uses PySpark, AWS Glue, Amazon Kinesis, and Snowflake."],
  },
  {
    id: "proj-lakehouse",
    section: "Projects",
    title: "Enterprise Data Lakehouse",
    anchor: "#work",
    keywords: ["project", "lakehouse", "snowflake", "aws", "glue", "dbt", "medallion", "bronze", "silver", "gold"],
    summary: "Built a cloud-native medallion lakehouse across 20+ enterprise datasets.",
    details: ["Uses Snowflake, AWS S3, AWS Glue, dbt, and bronze/silver/gold architecture."],
  },
  {
    id: "proj-streaming",
    section: "Projects",
    title: "Streaming Data Pipeline for Real-Time Analytics",
    anchor: "#work",
    keywords: ["project", "streaming", "kinesis", "pyspark", "lambda", "latency", "analytics"],
    summary: "Launched low-latency streaming pipelines that reduced operational analytics latency from 15 minutes to under 40 seconds.",
    details: ["Uses Amazon Kinesis, PySpark Structured Streaming, and AWS Lambda."],
  },
  {
    id: "edu-unt",
    section: "Education",
    title: "University of North Texas — M.S. Computer Science",
    anchor: "#career",
    keywords: ["education", "unt", "university", "north texas", "masters", "computer science", "coursework"],
    summary: "Supraja earned an M.S. in Computer Science from the University of North Texas in May 2025.",
    details: ["Coursework: algorithms, big data and data science, distributed and parallel databases, machine learning, and data mining."],
  },
  {
    id: "edu-jntuh",
    section: "Education",
    title: "JNTUH — B.Tech Computer Science and Engineering",
    anchor: "#career",
    keywords: ["education", "jntuh", "bachelor", "computer science", "hyderabad", "data structures", "operating systems", "networks"],
    summary: "Supraja earned a B.Tech in Computer Science and Engineering from JNTUH in May 2022.",
    details: ["Coursework: data structures, databases, operating systems, computer networks, and software engineering."],
  },
  {
    id: "certifications",
    section: "Certifications",
    title: "Professional Certifications",
    anchor: "#career",
    keywords: ["certification", "generative ai", "internship", "ibm", "data analyst", "coursera", "excel"],
    summary: "Supraja holds a Generative AI industry internship credential, IBM Professional Data Analyst certification, and Coursera Excel Analysis training.",
    details: [],
  },
  {
    id: "contact-hire",
    section: "Contact",
    title: "Contact, Location & Links",
    anchor: "#contact",
    keywords: ["contact", "email", "phone", "mobile", "location", "denton", "texas", "github", "linkedin", "resume"],
    summary: "Supraja is based in Denton, Texas. Email: suprajarontala97@gmail.com | Phone: +1 940-843-7615.",
    details: [
      "GitHub: github.com/supraja-rontala",
      "LinkedIn: linkedin.com/in/supraja-rontala-a949812a2",
      "Resume PDF: /SUPRAJA RONTALA.pdf",
    ],
  },
];

export const QUICK_PROMPTS: string[] = [
  "Walk me through your resume",
  "What does she do at Savan IPA?",
  "Does she know AWS & Snowflake?",
  "Tell me about her streaming projects",
  "Education and certifications?",
  "How can I contact Supraja?",
];
