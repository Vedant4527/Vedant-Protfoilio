import "./styles/About.css";
import { personalInfo } from "../data/personalInfo";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          {personalInfo.heroDescription}
        </p>
      </div>
    </div>
  );
};

export default About;
