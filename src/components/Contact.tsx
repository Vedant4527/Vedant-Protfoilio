import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { personalInfo } from "../data/personalInfo";
import { timeline } from "../data/experience";

const Contact = () => {
  const education = timeline.filter((item) => item.type === "education");
  const currentYear = new Date().getFullYear();

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn - {personalInfo.linkedin.split("/").pop()}
              </a>
            </p>
            <p>
              <a href={`mailto:${personalInfo.email}`} data-cursor="disable">
                {personalInfo.email}
              </a>
            </p>
            <h4>Education</h4>
            {education.map((item) => (
              <p key={item.id}>
                {item.title}, {item.organization} - {item.duration}
              </p>
            ))}
          </div>
          <div className="contact-box">
            <h4>Links</h4>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href={personalInfo.portfolio}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Portfolio <MdArrowOutward />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Built for <br /> <span>{personalInfo.name}</span>
            </h2>
            <h5>
              <MdCopyright /> {currentYear}
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
