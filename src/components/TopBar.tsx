import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppView } from '../types/curriculum';

interface TopBarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onResumeStudy: () => void;
  hasStarted: boolean;
}

const NAV_ITEMS: Array<{ id: AppView; label: string }> = [
  { id: 'overview', label: '커리큘럼' },
  { id: 'studio', label: '단계 학습' },
  { id: 'quiz', label: '듣기 퀴즈' },
  { id: 'vault', label: '보관함' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onNavigate,
  onResumeStudy,
  hasStarted,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E6EC] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('overview')}
          className="font-display shrink-0 cursor-pointer whitespace-nowrap text-lg font-extrabold tracking-tight text-[#111827] transition-colors hover:text-[#0B57D0]"
        >
          소리결
        </button>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="주요 메뉴">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#0B57D0]'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute right-0 -bottom-[21px] left-0 h-[2px] bg-[#0B57D0]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onResumeStudy();
            }}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#0B57D0] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0842A0] sm:inline-flex"
          >
            {hasStarted ? '이어서 학습' : '학습 시작'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E6EC] text-[#111827] transition-colors hover:bg-[#F3F4F6] md:hidden"
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2E6EC] bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EFF5FF] text-[#0B57D0]'
                      : 'text-[#374151] hover:bg-[#F3F4F6]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onResumeStudy();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#0B57D0] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0842A0]"
            >
              {hasStarted ? '이어서 학습' : '학습 시작'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
