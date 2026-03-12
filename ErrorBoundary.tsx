import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      let errorMessage = "Something went wrong. Please try again later.";
      let isFirestoreError = false;

      try {
        if (this.state.error?.message) {
          const parsed = JSON.parse(this.state.error.message);
          if (parsed.error && parsed.operationType) {
            isFirestoreError = true;
            errorMessage = `Access Denied: You don't have permission to ${parsed.operationType} at ${parsed.path || 'this path'}.`;
          }
        }
      } catch (e) {
        // Not a JSON error message
      }

      return (
        <div className="min-h-screen bg-emerald-primary flex items-center justify-center p-6 islamic-pattern">
          <div className="w-full max-w-lg glass p-12 rounded-[3rem] text-center">
            <div className="bg-red-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
              <AlertTriangle className="text-red-600" size={40} />
            </div>
            
            <h1 className="text-3xl font-islamic font-bold text-emerald-primary mb-4">
              {isFirestoreError ? 'Permission Error' : 'Oops! Something went wrong'}
            </h1>
            
            <p className="text-emerald-secondary/70 mb-10 leading-relaxed font-medium">
              {errorMessage}
            </p>

            <div className="flex flex-col gap-4">
              <button
                onClick={this.handleReset}
                className="w-full flex items-center justify-center gap-3 bg-emerald-primary text-white font-bold py-5 rounded-2xl shadow-xl hover:bg-emerald-secondary transition-all"
              >
                <RefreshCw size={20} />
                Try Again
              </button>
              
              <a
                href="/"
                className="w-full flex items-center justify-center gap-3 bg-white text-emerald-primary font-bold py-5 rounded-2xl shadow-lg hover:bg-neutral-50 transition-all border-2 border-emerald-primary/5"
              >
                <Home size={20} />
                Back to Home
              </a>
            </div>

            {process.env.NODE_ENV === 'development' && this.state.error && (
              <div className="mt-10 p-6 bg-black/5 rounded-2xl text-left overflow-auto max-h-40">
                <p className="text-[10px] font-mono text-emerald-primary/50 uppercase tracking-widest mb-2">Debug Info</p>
                <pre className="text-xs font-mono text-red-800 whitespace-pre-wrap">
                  {this.state.error.stack}
                </pre>
              </div>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
