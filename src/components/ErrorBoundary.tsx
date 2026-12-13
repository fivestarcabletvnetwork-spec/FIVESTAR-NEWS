import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Fivestar News ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F5F5] dark:bg-[#141416] text-[#222222] dark:text-[#F2F2F4] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#FFFFFF] dark:bg-[#1B1B1E] rounded-xl border border-[#E0E0E0] dark:border-[#38383E] p-6 text-center flex flex-col items-center gap-3">
            <span className="material-symbols-outlined text-[36px] text-[#D71920]" aria-hidden="true">
              error_outline
            </span>
            <h1 className="font-headline text-xl font-bold">Something went wrong</h1>
            <p className="text-sm text-[#555555] dark:text-[#B8B8C0] break-words">
              {this.state.errorMessage || 'An unexpected error occurred while loading Fivestar News.'}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-2 px-4 py-2 rounded-lg bg-[#D71920] text-white text-sm font-bold cursor-pointer"
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
