import React, { Component } from "react";

class Skills extends Component {
  render() {
    if (this.props.sharedSkills && this.props.resumeBasicInfo) {
      var sectionName = this.props.resumeBasicInfo.section_name.skills;
      var skills = this.props.sharedSkills.icons.map(function (skills, i) {
        return (
          <li className="list-inline-item mx-3" key={i}>
            <span>
              <div className="text-center skills-tile">
                <i className={skills.class} style={{ fontSize: "220%" }}>
                  <p
                    className="text-center"
                    style={{ fontSize: "30%", marginTop: "4px" }}
                  >
                    {skills.name}
                  </p>
                </i>
              </div>
            </span>
          </li>
        );
      });
    }

    return (
      <section id="skills">
        <div className="col-md-12">
          <div className="col-md-12">
            <h1 className="section-title">
              <span className="text-white">{sectionName}</span>
            </h1>
          </div>
          <div className="col-md-12 text-center">
            <ul className="list-inline mx-auto skill-icon">{skills}</ul>
          </div>
        </div>
      </section>
    );
  }
}

export default Skills;

# touched on 2026-07-14T16:59:55+00:00

# touched on 2026-07-14T16:59:56+00:00

# touched on 2026-07-14T16:59:56+00:00

# touched on 2026-07-14T16:59:59+00:00

# touched on 2026-07-14T17:00:04+00:00

# touched on 2026-07-14T17:00:05+00:00

# touched on 2026-07-14T17:00:10+00:00

# touched on 2026-07-14T17:00:11+00:00

# touched on 2026-07-14T17:00:12+00:00

# touched on 2026-07-14T17:00:14+00:00

# touched on 2026-07-14T17:00:15+00:00

# touched on 2026-07-14T17:00:22+00:00

# touched on 2026-07-14T17:00:23+00:00

# touched on 2026-07-14T17:00:31+00:00

# touched on 2026-07-14T17:00:35+00:00

# touched on 2026-07-14T17:00:42+00:00

# touched on 2026-07-14T17:00:43+00:00
