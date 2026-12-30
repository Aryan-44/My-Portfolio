import { Component } from 'react';

// Keep a renderer or lazy-import error isolated from the portfolio itself.
export default class ArtworkBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
