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
      "Constructed a real-time healthcare platform that processes 3M+ clinical events daily and supplies a feature store for scalable ML feature engineering workflows.",
    image: "/images/streaming.png",
    link: "https://github.com/supraja-rontala",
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
      "Organized a cloud-native Snowflake lakehouse into bronze, silver, and gold layers, enabling governed batch and streaming ETL across 20+ enterprise datasets.",
    image: "/images/1.png",
    link: "https://github.com/supraja-rontala",
  },
  {
    title: "Streaming Data Analytics",
    subtitle: "Real-Time ETL Pipeline",
    footerLabel: "Technologies & Architecture",
    tags: ["Amazon Kinesis", "PySpark", "AWS Lambda", "Structured Streaming"],
    description:
      "Launched low-latency event pipelines using Kinesis, PySpark Structured Streaming, and AWS Lambda, reducing operational analytics latency from 15 minutes to under 40 seconds.",
    image: "/images/object-detection.png",
  },
  {
    title: "AI-Driven Fraud Analytics",
    subtitle: "Streaming & Analytical Data",
    footerLabel: "Technologies & Architecture",
    tags: ["Kinesis", "PySpark", "Snowflake", "REST APIs", "Data Quality"],
    description:
      "Built streaming datasets and KPI views for sub-minute fraud analytics, with automated quality checks and curated SQL/REST data delivery to data science stakeholders.",
    image: "/images/age-gender.jpeg",
    link: "https://github.com/supraja-rontala",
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
