import "./styles/Landing.css";

const Landing = () => {
  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-ambient-glow" aria-hidden="true" />
      <div className="landing-container section-container">
        <div className="landing-hero-grid">
          <div className="landing-intro">
            <h2>
              Hi There! <span aria-hidden="true">👋🏻</span>
            </h2>
            <h1>
              I&apos;m <span>SUPRAJA RONTALA</span>
            </h1>
            <p className="landing-tagline">
              Data Engineer &bull; AWS, Snowflake &amp; Real-Time Data Platforms
            </p>
          </div>

          <div className="landing-info">
            <h3>DATA</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Engineer</div>
              <div className="landing-h2-2">Platforms</div>
            </h2>
            <h2>
              <div className="landing-h2-info">ETL / ELT</div>
              <div className="landing-h2-info-1">Streaming</div>
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
