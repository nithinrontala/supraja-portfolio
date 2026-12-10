import { useState } from "react";
import "./styles/About.css";

// Place your portrait image at public/images/profile.jpg to display it automatically.
const PROFILE_IMAGE = "/images/profile.png";

const About = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="about-section" id="about">
      <div className="about-container section-container">
        <div className="about-grid">
          <div className="about-portrait-wrap">
            {!imgFailed ? (
              <img
                src={PROFILE_IMAGE}
                alt="Supraja Rontala"
                className="about-portrait-img"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="about-portrait-fallback">
                <div className="about-monogram">SR</div>
                <h4>Supraja Rontala</h4>
                <p>Data Engineer @ Savan IPA LLC</p>
                <span className="about-meta-pill">
                  M.S. Computer Science &bull; University of North Texas
                </span>
              </div>
            )}
          </div>

          <div className="about-me">
            <h3 className="title">About Me</h3>
            <p className="para">
              Data Engineer with 4+ years of experience building ETL/ELT
              pipelines on AWS and Snowflake. Experienced in PySpark, Apache
              Airflow, dbt, Apache Kafka, streaming analytics, data modeling,
              data quality, and cloud-native data lakehouses. M.S. in Computer
              Science from the University of North Texas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
