import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      message: '',
    };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    let message = 'Something went wrong while rendering Qikki.';
    if (error instanceof Error && error.message) {
      try {
        const parsed = JSON.parse(error.message) as { error?: string };
        if (parsed && typeof parsed.error === 'string' && parsed.error) {
          message = parsed.error;
        } else {
          message = error.message;
        }
      } catch {
        message = error.message;
      }
    }
    return {
      hasError: true,
      message,
    };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo): void {
    console.error('Qikki UI ErrorBoundary caught:', error, info.componentStack);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, message: '' });
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-[#eef4ff] p-6 text-slate-900 dark:bg-[#050811] dark:text-slate-100">
        <div className="w-full max-w-md rounded-3xl border border-white/80 bg-white/75 p-6 text-center shadow-[0_24px_60px_-14px_rgba(15,23,42,0.28)] backdrop-blur-2xl dark:border-white/[0.16] dark:bg-slate-900/80 dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.75)]">
          <h1 className="font-display text-lg font-bold text-slate-950 dark:text-white">
            Qikki ran into an unexpected issue
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="qikki-accent-btn mt-5 inline-flex items-center justify-center rounded-xl px-4 py-2 text-xs font-semibold shadow-xs transition-colors"
          >
            Reload Qikki
          </button>
        </div>
      </div>
    );
  }
}
