import "./styles/Career.css";

const educations = [
  {
    degree: "Master of Science in Computer Science",
    institution: "University of North Texas",
    shortName: "UNT",
    duration: "2023 – 2025",
    location: "Denton, Texas",
    year: "2025",
    cgpa: "Graduate Degree",
    description:
      "Graduate coursework in algorithms, big data and data science, distributed and parallel databases, machine learning, and data mining.",
    tags: ["Data Science", "Big Data", "Machine Learning", "Distributed Databases"],
  },
  {
    degree: "Bachelor of Technology in CSE",
    institution: "Jawaharlal Nehru Technological University Hyderabad",
    shortName: "JNTUH",
    duration: "2018 – 2022",
    location: "Hyderabad, India",
    year: "2022",
    cgpa: "Bachelor's Degree",
    description:
      "Core studies in data structures, database management systems, operating systems, computer networks, and software engineering.",
    tags: ["Computer Science", "Algorithms", "Databases", "Operating Systems"],
  },
];

const certifications = [
  {
    issuer: "Industry",
    title: "Generative AI Industry Internship Program",
    year: "2025",
  },
  {
    issuer: "IBM",
    title: "Professional Data Analyst",
    year: "Certified",
  },
  {
    issuer: "Coursera",
    title: "Excel Analysis",
    year: "Certified",
  },
];

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Qualifications
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {educations.map((edu, index) => (
            <div className="career-info-box" key={index}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{edu.degree}</h4>
                  <h5>{edu.shortName}</h5>
                  <span className="career-location-text">{edu.location}</span>
                </div>
                <h3>{edu.year}</h3>
              </div>
              <div className="career-desc">
                <div className="career-header-row">
                  <p className="career-date-range">{edu.duration}</p>
                  <span className="career-cgpa-pill">{edu.cgpa}</span>
                </div>
                <p className="career-text">{edu.description}</p>
                <div className="career-tags">
                  {edu.tags.map((tag, tIndex) => (
                    <span className="career-tag" key={tIndex}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Certifications Box */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Professional Certifications</h4>
                <h5>Industry Credentials</h5>
                <span className="career-location-text">Verified Programs</span>
              </div>
              <h3>2025</h3>
            </div>
            <div className="career-desc">
              <p className="career-date-range">Continuous Professional Learning</p>
              <div className="career-certs-grid">
                {certifications.map((cert, cIndex) => (
                  <div className="career-cert-card" key={cIndex}>
                    <div className="cert-top">
                      <span className="cert-issuer">{cert.issuer}</span>
                      <span className="cert-year">{cert.year}</span>
                    </div>
                    <div className="cert-title">{cert.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
