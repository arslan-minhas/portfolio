import React, { Component } from "react";
import "./App.scss";
import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

class App extends Component {

  constructor(props) {
    super();
    this.state = {
      resumeData: {},
      sharedData: {},
    };
  }

  componentDidMount() {
    this.loadSharedData();
    this.loadResumeData();
  }

  loadResumeData() {
    fetch(`resume_data.json`, { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => this.setState({ resumeData: data }))
      .catch((err) => alert(err));
  }

  loadSharedData() {
    fetch(`portfolio_shared_data.json`, { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => {
        this.setState({ sharedData: data });
        document.title = `${data.basic_info.name}`;
      })
      .catch((err) => alert(err));
  }

  render() {
    return (
      <div>
        <Header sharedData={this.state.sharedData.basic_info} />
        <About
          resumeBasicInfo={this.state.resumeData.basic_info}
          sharedBasicInfo={this.state.sharedData.basic_info}
        />
        <Projects
          resumeProjects={this.state.resumeData.projects}
          resumeBasicInfo={this.state.resumeData.basic_info}
        />
        <Skills
          sharedSkills={this.state.sharedData.skills}
          resumeBasicInfo={this.state.resumeData.basic_info}
        />
        <Experience
          resumeExperience={this.state.resumeData.experience}
          resumeBasicInfo={this.state.resumeData.basic_info}
        />
        <Footer sharedBasicInfo={this.state.sharedData.basic_info} />
      </div>
    );
  }
}

export default App;

# touched on 2026-07-14T16:59:53+00:00

# touched on 2026-07-14T16:59:56+00:00

# touched on 2026-07-14T16:59:56+00:00

# touched on 2026-07-14T17:00:02+00:00

# touched on 2026-07-14T17:00:04+00:00

# touched on 2026-07-14T17:00:09+00:00

# touched on 2026-07-14T17:00:11+00:00

# touched on 2026-07-14T17:00:12+00:00

# touched on 2026-07-14T17:00:14+00:00

# touched on 2026-07-14T17:00:17+00:00

# touched on 2026-07-14T17:00:18+00:00

# touched on 2026-07-14T17:00:19+00:00

# touched on 2026-07-14T17:00:19+00:00

# touched on 2026-07-14T17:00:23+00:00

# touched on 2026-07-14T17:00:23+00:00

# touched on 2026-07-14T17:00:24+00:00

# touched on 2026-07-14T17:00:27+00:00

# touched on 2026-07-14T17:00:32+00:00

# touched on 2026-07-14T17:00:34+00:00

# touched on 2026-07-14T17:00:37+00:00

# touched on 2026-07-14T17:00:40+00:00
