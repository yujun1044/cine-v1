import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _errorInfo: React.ErrorInfo): void {
    // Prevent uncaught React render errors from leaving a blank white screen
  }

  handleReload = (): void => {
    window.location.reload();
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#101114] text-[#EAECEF] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-3xl bg-[#181A20] border border-white/10 p-8 text-center">
            <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center mx-auto mb-5">
              <AlertTriangle className="w-6 h-6 text-[#C2A878]" />
            </div>
            <h1 className="text-xl font-bold text-[#EAECEF] mb-2">
              화면을 불러오는 중 일시적인 문제가 발생했습니다
            </h1>
            <p className="text-sm text-[#9499A6] leading-relaxed mb-6">
              일부 리소스 또는 그래픽 환경 초기화에 실패했습니다. 아래 버튼을 눌러 다시 시도해 주세요.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#B82935] hover:bg-[#9E202B] text-[#EAECEF] text-sm font-bold border border-white/10 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>페이지 새로고침</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
