import Marquee from "react-fast-marquee";
import {
  MdCode,
  MdSecurity,
  MdHub,
  MdStorage,
  MdCloud,
  MdVerified,
} from "react-icons/md";
import "./styles/TechStack.css";

interface SkillItem {
  name: string;
  icon?: string;
}

interface SkillCategory {
  category: string;
  icon: JSX.Element;
  skills: SkillItem[];
}

const marqueeTechs: SkillItem[] = [
  { name: "Python" },
  { name: "SQL" },
  { name: "PySpark" },
  { name: "Apache Spark" },
  { name: "Apache Kafka" },
  { name: "Snowflake" },
  { name: "MySQL", icon: "/images/mysql.webp" },
  { name: "MongoDB", icon: "/images/mongo.webp" },
  { name: "AWS", icon: "/images/aws.jpg" },
  { name: "Docker", icon: "/images/docker.png" },
  { name: "Git", icon: "/images/git.png" },
  { name: "PyTorch", icon: "/images/pytorch.png" },
  { name: "Scikit-learn", icon: "/images/scikit.png" },
  { name: "OpenCV", icon: "/images/opencv.png" },
  { name: "JUnit 5" },
];

const skillCategories: SkillCategory[] = [
  {
    category: "Languages & Analytics",
    icon: <MdCode />,
    skills: [
      { name: "Python" },
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "SQL" },
      { name: "PySpark" },
      { name: "R" },
    ],
  },
  {
    category: "Cloud & Data Platforms",
    icon: <MdSecurity />,
    skills: [
      { name: "AWS Redshift" },
      { name: "AWS Athena" },
      { name: "AWS Glue" },
      { name: "Snowflake" },
      { name: "Databricks" },
    ],
  },
  {
    category: "Streaming & Big Data",
    icon: <MdHub />,
    skills: [
      { name: "Apache Spark" },
      { name: "Apache Kafka" },
      { name: "Apache Kinesis" },
      { name: "PySpark Structured Streaming" },
      { name: "CDC Pipelines" },
      { name: "Event-Driven Architecture" },
      { name: "Apache Iceberg" },
      { name: "Apache Parquet" },
      { name: "PyTorch", icon: "/images/pytorch.png" },
      { name: "TensorFlow" },
      { name: "Scikit-learn", icon: "/images/scikit.png" },
      { name: "OpenCV", icon: "/images/opencv.png" },
      { name: "NLTK & spaCy" },
    ],
  },
  {
    category: "Data Modeling & Databases",
    icon: <MdStorage />,
    skills: [
      { name: "Star Schemas" },
      { name: "Medallion Architecture" },
      { name: "PostgreSQL" },
      { name: "MySQL", icon: "/images/mysql.webp" },
      { name: "MongoDB", icon: "/images/mongo.webp" },
    ],
  },
  {
    category: "Orchestration & DevOps",
    icon: <MdCloud />,
    skills: [
      { name: "Apache Airflow" },
      { name: "Dagster" },
      { name: "Prefect" },
      { name: "dbt" },
      { name: "Git", icon: "/images/git.png" },
      { name: "Docker", icon: "/images/docker.png" },
      { name: "Kubernetes" },
      { name: "CI/CD" },
    ],
  },
  {
    category: "Quality & Analytics",
    icon: <MdVerified />,
    skills: [
      { name: "Great Expectations" },
      { name: "Data Lineage" },
      { name: "Schema Validation" },
      { name: "Tableau" },
      { name: "Power BI" },
      { name: "KPI Analysis" },
    ],
  },
];

const TechStack = () => {
  return (
    <div className="techstack-section" id="techstack">
      <div className="techstack-container section-container">
        <div className="techstack-header">
          <h2>
            My <span>Tech Stack</span>
          </h2>
          <p className="techstack-subtitle">
            Cloud data engineering, streaming platforms, lakehouse architecture,
            orchestration, and data quality.
          </p>
        </div>

        <div className="techstack-marquee-wrap">
          <Marquee speed={38} gradient={false} pauseOnHover>
            {marqueeTechs.map((tech) => (
              <div className="techstack-marquee-item" key={tech.name}>
                {tech.icon && (
                  <span className="techstack-logo-badge">
                    <img src={tech.icon} alt={tech.name} />
                  </span>
                )}
                <span>{tech.name}</span>
              </div>
            ))}
          </Marquee>
        </div>

        <div className="techstack-grid">
          {skillCategories.map((cat) => (
            <div className="techstack-card" key={cat.category}>
              <div>
                <div className="techstack-card-head">
                  <div className="techstack-card-title-group">
                    <span className="techstack-cat-icon">{cat.icon}</span>
                    <h3>{cat.category}</h3>
                  </div>
                  <span className="techstack-count-pill">
                    {cat.skills.length}
                  </span>
                </div>

                <div className="techstack-pills">
                  {cat.skills.map((skill) => (
                    <span className="techstack-pill" key={skill.name}>
                      {skill.icon && (
                        <img
                          className="techstack-pill-icon"
                          src={skill.icon}
                          alt={skill.name}
                        />
                      )}
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStack;
