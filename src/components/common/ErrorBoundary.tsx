import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred in the portal.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Portal ErrorBoundary caught error:', error);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F6F8F6] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#DCE3DF] rounded-xl p-8 space-y-4">
            <div className="flex items-center gap-3 text-[#B91C1C]">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h1 className="font-display text-xl font-semibold text-[#111C17]">
                Unable to render this view
              </h1>
            </div>
            <p className="text-sm text-[#4B5D54] leading-relaxed">
              A runtime or permission error prevented the workspace from loading cleanly.
            </p>
            <div className="bg-[#F6F8F6] border border-[#DCE3DF] rounded-lg p-3 text-xs font-mono text-[#111C17] break-words">
              {this.state.message}
            </div>
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0E3B2C] hover:bg-[#14503C] rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Retry View
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
