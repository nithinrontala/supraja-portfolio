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
      "Used PySpark, AWS Glue, Kinesis, and Snowflake to process and prepare incoming data.",
      "Supplied curated data to a feature store for scalable ML feature engineering.",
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
