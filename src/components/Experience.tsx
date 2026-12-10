import "./styles/Experience.css";

const experiences = [
  {
    role: "Data Engineer",
    company: "Savan IPA LLC",
    type: "Full-time",
    location: "United States",
    duration: "May 2026 – Present",
    year: "2026",
    bullets: [
      "Debug SQL and execution bottlenecks in AWS Redshift and Athena, cutting ETL/ELT query latency by 40%.",
      "Restructure join algorithms and sort/dist keys across a PySpark, S3, and Apache Airflow stack.",
      "Design Apache Iceberg open table formats on AWS S3 for efficient partition pruning.",
      "Automate Airflow DAG workflows with retries, error handling, dependency management, and SLA monitoring.",
    ],
    tags: [
      "AWS Redshift",
      "Athena",
      "PySpark",
      "Apache Iceberg",
      "Apache Airflow",
      "S3",
    ],
  },
  {
    role: "Data Analyst",
    company: "Rebecca Everlene Trust Company",
    type: "Full-time",
    location: "United States",
    duration: "May 2025 – Apr 2026",
    year: "2025",
    bullets: [
      "Architected fault-tolerant PySpark ETL pipelines on AWS Glue and S3 processing 5M+ financial records daily.",
      "Built a medallion Snowflake lakehouse with star schemas for 40+ analytical workloads.",
      "Reduced query latency from 2.5 seconds to 180 milliseconds with clustering and partition pruning.",
      "Delivered Kinesis and PySpark streaming pipelines for sub-minute AI-driven fraud analytics.",
    ],
    tags: [
      "PySpark",
      "AWS Glue",
      "Snowflake",
      "dbt",
      "Apache Kinesis",
      "Great Expectations",
    ],
  },
  {
    role: "Student Assistant",
    company: "University of North Texas",
    type: "Data Operations",
    location: "Denton, TX",
    duration: "Mar 2024 – May 2025",
    year: "2024",
    bullets: [
      "Streamlined data validation and reporting workflows, shortening dataset turnaround from 3 days to under 6 hours.",
      "Maintained centralized MySQL reporting datasets for 300+ students.",
      "Ran automated quality assurance checks for ETL validation and schema consistency.",
    ],
    tags: [
      "Python",
      "SQL",
      "MySQL",
      "ETL Validation",
      "Data Quality",
    ],
  },
  {
    role: "Data Engineer Intern",
    company: "Internshala",
    type: "Internship",
    location: "India",
    duration: "Jul 2021 – Dec 2021",
    year: "2021",
    bullets: [
      "Created Python and SQL ETL workflows, reducing preprocessing runtime from 4 hours to under 25 minutes.",
      "Optimized large-scale transformations and reduced latency from 18 minutes to under 4 minutes.",
      "Produced Tableau and Power BI dashboards and implemented data quality validation workflows.",
    ],
    tags: [
      "Python",
      "SQL",
      "Tableau",
      "Power BI",
      "Pandas",
      "Data Quality",
    ],
  },
];

const Experience = () => {
  return (
    <div className="experience-section section-container" id="experience">
      <div className="experience-container">
        <h2>
          Work <span>&amp;</span>
          <br /> Experience
        </h2>
        <div className="experience-info">
          <div className="experience-timeline">
            <div className="experience-dot"></div>
          </div>
          {experiences.map((exp, index) => (
            <div className="experience-info-box" key={index}>
              <div className="experience-info-in">
                <div className="experience-role">
                  <h4>{exp.role}</h4>
                  <h5>
                    {exp.company}
                    <span className="experience-type-pill">{exp.type}</span>
                  </h5>
                  <span className="experience-location-text">{exp.location}</span>
                </div>
                <h3>{exp.year}</h3>
              </div>
              <div className="experience-desc">
                <p className="experience-date-range">{exp.duration}</p>
                <ul>
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <div className="experience-tags">
                  {exp.tags.map((tag, tIndex) => (
                    <span className="experience-tag" key={tIndex}>
                      {tag}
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

export default Experience;
