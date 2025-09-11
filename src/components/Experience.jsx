import React from 'react';
import experience from "./data/experience.json";

const Experience = () => {
  return (
    <div className="ex container" id="experience">
      <h1 className="text-center mb-4">EXPERIENCE</h1>
      <div className="row">
        {experience.map((data) => (
          <div
            key={data.id}
            className="col-lg-6 col-md-6 col-sm-12 mb-4 d-flex"
            data-aos="zoom-in"              // ✅ AOS animation
            data-aos-duration="1000"        // ✅ Duration
          >
            <div
              className="ex-items w-100 p-3"
              style={{
                border: "1px solid yellow",
                borderRadius: "10px",
                boxShadow: "5px 5px 15px rgba(101, 175, 10, 0.5)",
              }}
            >
              <div className="right text-start">
                <h2>{data.role}</h2>
                <h4>
                  <span style={{ color: "yellowgreen" }}>
                    {data.startDate} - {data.endDate}
                  </span>{" "}
                  <span style={{ color: "yellow" }}>{data.location}</span>
                </h4>
                {data.experiences.map((exp, index) => (
                  <h5 key={index} style={{ color: "yellow" }}>
                    {exp}
                  </h5>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
