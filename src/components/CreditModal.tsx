import React, { useEffect } from 'react';
import { X, UserCheck, Cpu, BookMarked, Image as ImageIcon } from 'lucide-react';
import { BrandConfig } from '../types';
import {
  USER_CONTRIBUTIONS,
  AI_CONTRIBUTIONS,
  RESOURCE_SOURCES,
  AI_GENERATED_IMAGES,
} from '../data/credits';
import { ResilientImage } from './ResilientImage';
import { AiImageTag } from './AiImageTag';

interface CreditModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand: BrandConfig;
}

export const CreditModal: React.FC<CreditModalProps> = ({
  isOpen,
  onClose,
  brand,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#101114]/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="credit-modal-title"
    >
      <div
        className="bg-[#181A20] w-full max-w-4xl rounded-3xl p-6 sm:p-8 border border-white/10 shadow-xl relative animate-in fade-in zoom-in-95 duration-200 my-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Credit 모달 닫기"
          className="absolute top-5 right-5 text-[#9499A6] hover:text-[#EAECEF] p-1.5 rounded-full hover:bg-white/[0.06] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6 pb-4 border-b border-white/10 pr-8">
          <div className="text-[11px] font-mono text-[#C2A878] tracking-widest uppercase mb-1">
            PROJECT CREDITS & ATTRIBUTION
          </div>
          <h2 id="credit-modal-title" className="text-xl sm:text-2xl font-black text-[#EAECEF]">
            {brand.name} 프로젝트 Credit 및 AI 활용·출처 안내
          </h2>
          <p className="text-xs text-[#9499A6] mt-1 leading-relaxed">
            본 인터랙티브 쇼룸 프로토타입의 제작 역할 분담, 생성형 AI 협업 범위, 오픈소스·폰트 출처 및 AI 생성 이미지 목록을 투명하게 표기합니다.
          </p>
        </div>

        <div className="space-y-6 text-xs text-[#9499A6] leading-relaxed">
          {/* 1 & 2. 내가 한 일 / AI가 한 일 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 내가 한 일 */}
            <div className="p-5 rounded-2xl bg-[#101114] border border-white/10">
              <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-white/10">
                <UserCheck className="w-4 h-4 text-[#C2A878] shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-[#EAECEF]">내가 한 일 (제작자 역할)</h3>
                  <p className="text-[11px] text-[#9499A6]">기획 · UX 설계 · 디렉팅 · 검수 및 배포</p>
                </div>
              </div>
              <ul className="space-y-3">
                {USER_CONTRIBUTIONS.map((item) => (
                  <li key={item.title} className="space-y-0.5">
                    <div className="font-bold text-[#EAECEF] text-xs">{item.title}</div>
                    <p className="text-[11px] text-[#9499A6] leading-relaxed">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* AI가 한 일 */}
            <div className="p-5 rounded-2xl bg-[#101114] border border-white/10">
              <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-white/10">
                <Cpu className="w-4 h-4 text-[#C2A878] shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-[#EAECEF]">AI가 한 일 (생성형 AI 협업)</h3>
                  <p className="text-[11px] text-[#9499A6]">코드 프로토타이핑 · 3D 씬 보조 · 이미지 생성</p>
                </div>
              </div>
              <ul className="space-y-3">
                {AI_CONTRIBUTIONS.map((item) => (
                  <li key={item.title} className="space-y-0.5">
                    <div className="font-bold text-[#EAECEF] text-xs">{item.title}</div>
                    <p className="text-[11px] text-[#9499A6] leading-relaxed">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3. 출처 및 오픈소스 */}
          <div className="p-5 rounded-2xl bg-[#101114] border border-white/10">
            <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-[#C2A878] shrink-0" />
                <h3 className="text-sm font-bold text-[#EAECEF]">출처 및 사용 리소스</h3>
              </div>
              <span className="text-[11px] text-[#9499A6]">폰트 · 오픈소스 · 도메인 참고</span>
            </div>

            <div className="divide-y divide-white/10">
              {RESOURCE_SOURCES.map((source) => (
                <div
                  key={source.name}
                  className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                >
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="text-[#C2A878] font-semibold">{source.category}</span>
                      <span className="text-white/25" aria-hidden="true">·</span>
                      <span className="font-bold text-[#EAECEF]">{source.name}</span>
                    </div>
                    <p className="text-[11px] text-[#9499A6]">{source.detail}</p>
                  </div>
                  {source.license && (
                    <span className="text-[11px] font-mono text-[#9499A6] shrink-0">
                      {source.license}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 4. AI로 만든 이미지 목록 */}
          <div className="p-5 rounded-2xl bg-[#101114] border border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-4 pb-2.5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#C2A878] shrink-0" />
                <h3 className="text-sm font-bold text-[#EAECEF]">
                  AI로 만든 이미지 표시 ({AI_GENERATED_IMAGES.length}종)
                </h3>
              </div>
              <span className="text-[11px] text-[#9499A6]">
                본 쇼룸의 모든 영화 스틸컷·공간 이미지는 생성형 AI로 제작되었습니다
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {AI_GENERATED_IMAGES.map((asset) => (
                <div
                  key={asset.id}
                  className="rounded-xl bg-[#181A20] border border-white/10 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-video w-full bg-[#101114] overflow-hidden border-b border-white/10">
                    <ResilientImage
                      src={asset.image}
                      alt={asset.title}
                      fallbackLabel={asset.title}
                      className="w-full h-full object-cover"
                    />
                    <AiImageTag label={asset.label} className="absolute top-2 left-2" />
                  </div>
                  <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="font-bold text-xs text-[#EAECEF] mb-0.5">{asset.title}</div>
                      <p className="text-[11px] text-[#9499A6] leading-relaxed">{asset.description}</p>
                    </div>
                    <div className="pt-2 border-t border-white/10 text-[10px] text-[#9499A6]">
                      <span className="text-[#C2A878] font-semibold">사용 위치:</span>{' '}
                      {asset.usageLocations.join(' · ')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Close Action */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-[11px] text-[#9499A6]">
            모든 AI 생성 시각 자료에는 화면 내 모서리 라벨(AI · 생성 이미지)이 함께 표시됩니다.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 bg-[#B82935] hover:bg-[#9E202B] text-[#EAECEF] font-bold text-xs rounded-xl transition-colors border border-white/10 whitespace-nowrap"
          >
            Credit 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
