import React, { Component } from "react";

class Footer extends Component {
  render() {
    if (this.props.sharedBasicInfo) {
      var networks = this.props.sharedBasicInfo.social.map(function (network) {
        return (
          <span key={network.name} className="m-4">
            <a href={network.url} target="_blank" rel="noopener noreferrer">
              <i className={network.class}></i>
            </a>
          </span>
        );
      });
    }

    return (
      <footer>
        <div className="col-md-12">
          <div className="social-links">{networks}</div>

          <div className="copyright py-4 text-center">
            <div className="container">
              <small>
                Copyright &copy;{" "}
                {this.props.sharedBasicInfo
                  ? this.props.sharedBasicInfo.name
                  : "???"}
              </small>
            </div>
          </div>
        </div>
      </footer>
    );
  }
}

export default Footer;

# touched on 2026-07-14T16:59:51+00:00

# touched on 2026-07-14T16:59:56+00:00

# touched on 2026-07-14T17:00:00+00:00

# touched on 2026-07-14T17:00:03+00:00

# touched on 2026-07-14T17:00:08+00:00

# touched on 2026-07-14T17:00:10+00:00

# touched on 2026-07-14T17:00:17+00:00

# touched on 2026-07-14T17:00:19+00:00

# touched on 2026-07-14T17:00:26+00:00

# touched on 2026-07-14T17:00:28+00:00

# touched on 2026-07-14T17:00:31+00:00

# touched on 2026-07-14T17:00:32+00:00

# touched on 2026-07-14T17:00:33+00:00

# touched on 2026-07-14T17:00:34+00:00

# touched on 2026-07-14T17:00:34+00:00

# touched on 2026-07-14T17:00:35+00:00

# touched on 2026-07-14T17:00:36+00:00

# touched on 2026-07-14T17:00:39+00:00

# touched on 2026-07-14T17:00:41+00:00
