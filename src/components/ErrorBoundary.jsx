import React, { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <div className="flex h-full items-center justify-center text-secondary-text bg-primary-bg/50 rounded-lg">3D view unavailable</div>;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
