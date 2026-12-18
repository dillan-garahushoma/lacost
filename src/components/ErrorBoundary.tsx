import { Component, type ErrorInfo, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('LA COST interface error:', error.name, info.componentStack);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return <main className="shell empty-state" role="alert"><h1>Something went wrong.</h1><p>Refresh the website to try again, or call Elias on 065 034 2662.</p><button className="btn btn-primary" onClick={()=>window.location.reload()}>Reload page</button></main>;
  }
}
