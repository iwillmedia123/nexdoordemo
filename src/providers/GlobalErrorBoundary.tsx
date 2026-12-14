import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class GlobalErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo });
    console.error('Unhandled UI Exception caught by GlobalErrorBoundary:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const isDev = import.meta.env.DEV;

      return (
        <div className="min-h-screen w-full bg-zinc-950 text-zinc-100 flex items-center justify-center p-6 font-sans">
          <div className="max-w-xl w-full rounded-2xl border border-rose-500/20 bg-zinc-900/90 p-6 backdrop-blur-md space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-xl text-rose-400 font-bold">
                ⚠️
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Application Exception Encountered</h2>
                <p className="text-xs text-zinc-400">An unexpected presentation error occurred. Production security limits have trapped the exception.</p>
              </div>
            </div>

            {isDev && this.state.error && (
              <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800 text-xs text-rose-300 font-mono overflow-x-auto max-h-40">
                <strong>{this.state.error.name}:</strong> {this.state.error.message}
                {this.state.errorInfo?.componentStack && (
                  <pre className="mt-2 text-[10px] text-zinc-500 whitespace-pre-wrap">
                    {this.state.errorInfo.componentStack}
                  </pre>
                )}
              </div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={this.handleReset}
                className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-cyan-400 transition"
              >
                Retry Component
              </button>
              <button
                onClick={this.handleReload}
                className="rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2 text-xs font-bold text-zinc-300 hover:bg-zinc-800 transition"
              >
                Reload Application
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
