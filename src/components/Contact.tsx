import { MdArrowOutward, MdCopyright, MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:suprajarontala97@gmail.com" data-cursor="disable" className="contact-link">
                <MdEmail /> suprajarontala97@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+19408437615" data-cursor="disable" className="contact-link">
                <MdPhone /> +1 940-843-7615
              </a>
            </p>
            <h4>Location</h4>
            <p className="contact-info-text">
              <MdLocationOn /> Denton, Texas, USA
            </p>
          </div>

          <div className="contact-box">
            <h4>Current Role</h4>
            <p className="contact-info-text">Data Engineer &bull; Savan IPA LLC</p>
            <h4>Education</h4>
            <p className="contact-info-text">M.S. Computer Science &bull; University of North Texas</p>
            <h4>Connect</h4>
            <div className="contact-social-links">
              <a
                href="https://github.com/supraja-rontala"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                GitHub <MdArrowOutward />
              </a>
              <a
                href="https://www.linkedin.com/in/supraja-rontala-a949812a2"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                LinkedIn <MdArrowOutward />
              </a>
            </div>
          </div>

          <div className="contact-box">
            <h2>
              Engineered & Designed <br /> by <span>Supraja Rontala</span>
            </h2>
            <p className="contact-tagline">
              Building reliable data systems &amp; real-time analytics.
            </p>
            <h5>
              <MdCopyright /> 2026 Supraja Rontala. All rights reserved.
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
