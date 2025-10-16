import React, { ErrorInfo, ReactNode } from 'react';

type Props = { children: ReactNode; fallback?: ReactNode };

export class ErrorBoundary extends React.Component<Props, { hasError: boolean; error?: Error }> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Integrate with logging service here
    // console.error(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4">
          {this.props.fallback || (
            <div className="bg-white rounded shadow p-6 max-w-md w-full text-center">
              <h2 className="text-xl font-semibold mb-2">Algo deu errado</h2>
              <p className="text-sm text-gray-600 mb-4">
                Ocorreu um erro inesperado. Por favor, tente novamente.
              </p>
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded"
                onClick={() => this.setState({ hasError: false, error: undefined })}
              >
                Tentar novamente
              </button>
            </div>
          )}
        </div>
      );
    }

    return this.props.children as JSX.Element;
  }
}

export default ErrorBoundary;
