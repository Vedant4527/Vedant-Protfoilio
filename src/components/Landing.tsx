import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { personalInfo } from "../data/personalInfo";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              {personalInfo.name.split(' ')[0]}
              <br />
              <span>{personalInfo.name.split(' ')[1]}</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>{personalInfo.title.split(' & ')[0]} &</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">{personalInfo.title.split(' & ')[1].split(' ')[0]}</div>
              <div className="landing-h2-2">{personalInfo.title.split(' & ')[1].split(' ')[1]}</div>
            </h2>
            <h2>
              <div className="landing-h2-info">{personalInfo.title.split(' & ')[1].split(' ')[1]}</div>
              <div className="landing-h2-info-1">{personalInfo.title.split(' & ')[1].split(' ')[0]}</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
