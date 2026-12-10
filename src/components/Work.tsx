import ShowcaseSection, { ShowcaseItem } from "./ShowcaseSection";

const projects: ShowcaseItem[] = [
  {
    title: "Real-Time Healthcare Data Platform & Feature Store",
    subtitle: "Streaming Data Platform",
    footerLabel: "Technologies & Architecture",
    tags: [
      "PySpark",
      "AWS Glue",
      "Amazon Kinesis",
      "Snowflake",
      "Feature Store",
    ],
    description:
      "A real-time healthcare data pipeline and feature store designed to make clinical data useful for machine-learning workflows.",
    details: [
      "Built data processing workflows for 3M+ clinical events per day.",
      "Used PySpark, AWS Glue, Kinesis, and Snowflake to ingest, process, and prepare incoming data.",
      "Supplied curated data to a feature store for scalable ML feature engineering.",
    ],
    problem:
      "Clinical data such as vitals, labs, admissions, and medications arrives continuously, while ML teams often depend on stale batch extracts. Duplicate, late, and inconsistent events can make features unreliable.",
    solution:
      "Events stream into Amazon Kinesis, then PySpark on AWS Glue validates, de-duplicates, and standardizes them before landing curated data in Snowflake. A feature store makes consistent feature definitions available to model training and inference.",
    highlights: [
      "Real-time ingestion and transformation of clinical events.",
      "Fault-tolerant processing with safe handling of late and duplicate records.",
      "Data quality checks before data reaches the feature store.",
      "Consistent feature definitions across training and serving.",
      "Designed around synthetic patient data and PHI-aware principles.",
    ],
    results: [
      "Turns raw clinical events into ML-ready data in near real time.",
      "Provides ML workflows with a single, trusted source of features.",
      "Improves data quality and consistency for downstream consumers.",
      "Makes feature engineering repeatable and easier to scale.",
    ],
    image: "/images/streaming.png",
  },
  {
    title: "Enterprise Data Lakehouse",
    subtitle: "Medallion Architecture",
    footerLabel: "Technologies & Architecture",
    tags: [
      "Snowflake",
      "AWS S3",
      "AWS Glue",
      "dbt",
      "Medallion Architecture",
    ],
    description:
      "A cloud-native Snowflake lakehouse that organizes enterprise data into governed layers for analytics and downstream use.",
    details: [
      "Structured data into bronze, silver, and gold layers.",
      "Used AWS S3, Glue, and dbt to support lakehouse data workflows.",
      "Enabled governed batch and streaming ETL across 20+ enterprise datasets.",
    ],
    problem:
      "Enterprise data is spread across separate sources with inconsistent formats and unclear ownership, leaving analysts to spend more time cleaning data than using it.",
    solution:
      "Raw data lands in Amazon S3 and the bronze layer. AWS Glue and dbt clean and standardize it into silver, then model it into business-ready gold tables in Snowflake for reporting and analytics.",
    highlights: [
      "Separates raw, cleaned, and business-ready data into bronze, silver, and gold layers.",
      "Uses dbt models with tests and documentation for transparent transformations.",
      "Supports both batch and streaming ingestion.",
      "Provides governed access and traceable lineage from source to report.",
      "Creates a repeatable pattern for onboarding new datasets.",
    ],
    results: [
      "Gives analysts clean, trusted datasets instead of raw extracts.",
      "Makes transformations transparent, testable, and easier to audit.",
      "Brings batch and streaming workloads into one governed platform.",
      "Simplifies adding data sources without redesigning the pipeline.",
    ],
    image: "/images/1.png",
  },
  {
    title: "Streaming Data Analytics",
    subtitle: "Real-Time ETL Pipeline",
    footerLabel: "Technologies & Architecture",
    tags: ["Amazon Kinesis", "PySpark", "AWS Lambda", "Structured Streaming"],
    description:
      "A low-latency event pipeline that makes operational analytics available much sooner after events arrive.",
    details: [
      "Built streaming ingestion and processing with Amazon Kinesis and PySpark Structured Streaming.",
      "Used AWS Lambda as part of the event-processing workflow.",
      "Reduced operational analytics latency from 15 minutes to under 40 seconds.",
    ],
    problem:
      "Operational teams wait for batch jobs to finish, so dashboards show what happened minutes ago instead of what is happening now.",
    solution:
      "Events flow into Kinesis and are processed continuously with PySpark Structured Streaming and AWS Lambda. Cleaned results feed analytics and visualization layers within seconds of arrival.",
    highlights: [
      "Continuously ingests and processes events instead of relying on scheduled batch runs.",
      "Uses serverless components designed to scale with event volume.",
      "Includes retry and failure handling to reduce the risk of lost or duplicated events.",
      "Delivers fresh data to dashboards and downstream consumers.",
    ],
    results: [
      "Cuts analytics delay from minutes to seconds.",
      "Gives teams a live view of operations instead of delayed reports.",
      "Keeps the pipeline responsive as event volume grows.",
      "Reduces manual batch runs and operational overhead.",
    ],
    image: "/images/streaming.png",
  },
];

const Work = () => {
  return (
    <ShowcaseSection
      id="work"
      heading={
        <>
          Featured <span>Projects</span>
        </>
      }
      items={projects}
      scrollable
      itemNoun="projects"
    />
  );
};

export default Work;
