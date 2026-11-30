import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type ActiveTab = 'home' | 'stories' | 'letters' | 'world' | 'game';

interface HeaderProps {
  activeTab: ActiveTab;
  onNavigate: (tab: ActiveTab) => void;
  onOpenParentCorner: () => void;
}

const NAV_ITEMS: { id: Exclude<ActiveTab, 'home'>; label: string }[] = [
  { id: 'stories', label: 'കഥകൾ' },
  { id: 'letters', label: 'അക്ഷരങ്ങൾ' },
  { id: 'world', label: 'എന്റെ ലോകം' },
  { id: 'game', label: 'കളിക്കാം' },
];

export function Header({ activeTab, onNavigate, onOpenParentCorner }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (tab: ActiveTab) => {
    onNavigate(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FAFAF7]/95 backdrop-blur-sm border-b border-[#E4E7E1]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="text-xl sm:text-2xl font-bold tracking-tight text-[#14532D] hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15803D] rounded-md cursor-pointer"
        >
          അക്ഷരക്കൂട്
        </button>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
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
            രക്ഷിതാക്കൾ
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#1C241E] hover:bg-[#ECEFE9] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E4E7E1] bg-white px-4 py-3">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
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
