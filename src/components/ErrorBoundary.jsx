import { Component } from "react";
export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error, info) {
    console.error(error, info);
  }
  render() {
    return this.state.failed ? (
      <section>
        <h2>Something went wrong.</h2>
        <button onClick={() => this.setState({ failed: false })}>
          Try again
        </button>
      </section>
    ) : (
      this.props.children
    );
  }
}
