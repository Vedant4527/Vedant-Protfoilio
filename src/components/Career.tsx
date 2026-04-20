import "./styles/Career.css";
import { timeline } from "../data/experience";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            {timeline.map((item) => (
              <div key={item.id} className="career-dot"></div>
            ))}
          </div>
          {timeline.map((item) => (
            <div key={item.id} className="career-info-box">
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{item.title}</h4>
                  <h5>{item.organization}</h5>
                </div>
                <h3>{item.duration}</h3>
              </div>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
