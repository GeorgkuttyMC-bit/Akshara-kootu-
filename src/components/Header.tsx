import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type ActiveTab = 'home' | 'stories' | 'letters' | 'world' | 'game';
export type SubjectId = 'malayalam' | 'english' | 'hindi' | 'maths';

interface HeaderProps {
  activeSubject: SubjectId;
  onSelectSubject: (subject: SubjectId) => void;
  onGoHome: () => void;
  onOpenParentCorner: () => void;
}

const SUBJECT_TABS: { id: SubjectId; label: string }[] = [
  { id: 'malayalam', label: 'മലയാളം' },
  { id: 'english', label: 'English' },
  { id: 'hindi', label: 'हिन्दी' },
  { id: 'maths', label: 'Maths' },
];

export function Header({
  activeSubject,
  onSelectSubject,
  onGoHome,
  onOpenParentCorner,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (subject: SubjectId) => {
    onSelectSubject(subject);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FAFAF7]/95 backdrop-blur-sm border-b border-[#E4E7E1]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => {
            onGoHome();
            setMobileMenuOpen(false);
          }}
          className="text-xl sm:text-2xl font-bold tracking-tight text-[#14532D] hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15803D] rounded-md cursor-pointer"
        >
          അക്ഷരക്കൂട്
        </button>

        {/* Zone 2: 4 clean single-line Subject navigation tabs */}
        <nav aria-label="Class 1 subjects" className="hidden md:flex items-center gap-8">
          {SUBJECT_TABS.map((item) => {
            const isActive = activeSubject === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-2 text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15803D] rounded-sm ${
                  isActive
                    ? 'text-[#15803D]'
                    : 'text-[#475449] hover:text-[#1C241E]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[1px] h-[2.5px] bg-[#15803D] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenParentCorner}
            className="px-4 py-2 text-sm font-semibold text-[#14532D] bg-[#EAF5ED] hover:bg-[#DCFCE7] border border-[#C6E6CE] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          >
            {activeSubject === 'malayalam' ? 'രക്ഷിതാക്കൾ' : 'Grown-Ups'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close subjects menu' : 'Open subjects menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#1C241E] hover:bg-[#ECEFE9] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Subject Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E4E7E1] bg-white px-4 py-3">
          <nav aria-label="Mobile subjects" className="grid grid-cols-2 gap-2">
            {SUBJECT_TABS.map((item) => {
              const isActive = activeSubject === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`min-h-[44px] px-4 py-2.5 text-left text-base font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#EAF5ED] text-[#15803D]'
                      : 'text-[#374139] hover:bg-[#F4F6F2]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
