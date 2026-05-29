import React, { Component } from "react";
import { Typewriter } from "react-simple-typewriter";
import Switch from "react-switch";

class Header extends Component {
  titles = [];

  constructor() {
    super();
    this.state = { checked: false };
    this.onThemeSwitchChange = this.onThemeSwitchChange.bind(this);
  }

  onThemeSwitchChange(checked) {
    this.setState({ checked });
    this.setTheme();
  }

  setTheme() {
    var dataThemeAttribute = "data-theme";
    var body = document.body;
    var newTheme =
      body.getAttribute(dataThemeAttribute) === "dark" ? "light" : "dark";
    body.setAttribute(dataThemeAttribute, newTheme);
  }

  render() {
    if (this.props.sharedData) {
      var name = this.props.sharedData.name;
      this.titles = this.props.sharedData.titles.map((x) => x.toUpperCase());
    }

    const HeaderTitleTypeAnimation = React.memo(() => {
      return (
        <span className="title-styles">
          <Typewriter words={this.titles} loop={0} delaySpeed={1500} />
        </span>
      );
    }, (props, prevProp) => true);

    return (
      <header id="home" style={{ height: window.innerHeight - 140, display: 'block' }}>
        <div className="row aligner" style={{height: '100%'}}>
          <div className="col-md-12">
            <div>
              <span className="iconify header-icon" data-icon="la:laptop-code" data-inline="false"></span>
              <br/>
              <h1 className="mb-0">
                <p><Typewriter words={[name]} loop={1} /></p>
              </h1>
              <div className="title-container">
                <HeaderTitleTypeAnimation />
              </div>
              <Switch
                checked={this.state.checked}
                onChange={this.onThemeSwitchChange}
                offColor="#baaa80"
                onColor="#353535"
                className="react-switch mx-auto"
                width={90}
                height={40}
                uncheckedIcon={
                  <span
                    className="iconify"
                    data-icon="noto-v1:last-quarter-moon-face"
                    data-inline="false"
                    style={{
                      display: "block",
                      height: "100%",
                      fontSize: 25,
                      textAlign: "end",
                      marginLeft: "20px",
                      color: "#353239",
                    }}
                  ></span>
                }
                checkedIcon={
                  <span
                    className="iconify"
                    data-icon="noto-v1:sun-with-face"
                    data-inline="false"
                    style={{
                      display: "block",
                      height: "100%",
                      fontSize: 25,
                      textAlign: "end",
                      marginLeft: "10px",
                      color: "#353239",
                    }}
                  ></span>
                }
                id="icon-switch"
              />
            </div>
          </div>
        </div>
      </header>
    );
  }
}

export default Header;

# touched on 2026-07-14T16:59:50+00:00

# touched on 2026-07-14T16:59:53+00:00

# touched on 2026-07-14T16:59:56+00:00

# touched on 2026-07-14T16:59:58+00:00

# touched on 2026-07-14T17:00:00+00:00

# touched on 2026-07-14T17:00:05+00:00

# touched on 2026-07-14T17:00:06+00:00

# touched on 2026-07-14T17:00:07+00:00

# touched on 2026-07-14T17:00:08+00:00

# touched on 2026-07-14T17:00:09+00:00

# touched on 2026-07-14T17:00:14+00:00

# touched on 2026-07-14T17:00:15+00:00

# touched on 2026-07-14T17:00:16+00:00

# touched on 2026-07-14T17:00:18+00:00

# touched on 2026-07-14T17:00:18+00:00

# touched on 2026-07-14T17:00:20+00:00

# touched on 2026-07-14T17:00:22+00:00

# touched on 2026-07-14T17:00:28+00:00

# touched on 2026-07-14T17:00:31+00:00

# touched on 2026-07-14T17:00:33+00:00

# touched on 2026-07-14T17:00:34+00:00

# touched on 2026-07-14T17:00:39+00:00

# touched on 2026-07-14T17:00:42+00:00

# touched on 2026-07-14T17:00:43+00:00
