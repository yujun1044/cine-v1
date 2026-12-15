import React from 'react';

interface AiImageTagProps {
  label?: string;
  className?: string;
}

export const AiImageTag: React.FC<AiImageTagProps> = ({
  label = 'AI 생성 이미지',
  className = '',
}) => {
  return (
    <span
      className={`pointer-events-none select-none inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#101114]/80 border border-white/10 text-[10px] font-medium tracking-tight text-[#EAECEF]/85 backdrop-blur-sm ${className}`}
      aria-label={label}
    >
      <span className="text-[#C2A878] font-bold">AI</span>
      <span className="text-white/25" aria-hidden="true">·</span>
      <span>{label.replace(/^AI\s*/, '')}</span>
    </span>
  );
};
