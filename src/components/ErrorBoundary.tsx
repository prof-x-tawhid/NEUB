import React from 'react';
import { RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8F9FB] flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
            <p className="text-xs font-semibold text-[#856108]">
              North East University Bangladesh
            </p>
            <h1 className="font-serif text-2xl font-semibold text-[#0B1F3A]">
              Unable to Display This Section
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              An unexpected display error occurred. Reload the page to return to the NEUB portal.
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('#/')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E54] rounded-md transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Return to Homepage</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
