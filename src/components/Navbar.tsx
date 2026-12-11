import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { scrollToSection } from '../hooks/useLenis';

const NAV_LINKS = [
  { label: 'Возможности', href: '#capabilities' },
  { label: 'Калькулятор', href: '#calculator' },
  { label: 'Тарифы', href: '#pricing' },
  { label: 'Вопросы', href: '#faq' },
];

export function BrandLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/30 bg-[#111827] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M3 13.5H7.2L9.8 6.5L13.6 17.5L16.2 12H21"
            stroke="#3B82F6"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20.5" cy="12" r="2" fill="#06B6D4" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold tracking-[-0.03em] text-white">
          Pulse<span className="text-[#3B82F6]">Flow</span>
        </span>
        <span className="mt-0.5 font-mono-num text-[10px] uppercase tracking-[0.14em] text-slate-400">
          Ops Automation
        </span>
      </div>
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#090D16]/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
          aria-label="PulseFlow — на главную"
        >
          <BrandLogo />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Основная навигация">
          {NAV_LINKS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNavClick(item.href)}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors duration-200 hover:bg-slate-800/60 hover:text-white cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-[#111827]/90 px-3 py-1.5 text-xs text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
            <span className="font-mono-num text-[11px] text-slate-300">SLA 99.98%</span>
          </div>
          <button
            type="button"
            onClick={() => handleNavClick('#demo')}
            className="group inline-flex items-center gap-1.5 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(59,130,246,0.55)] transition-all duration-200 hover:bg-blue-500 active:scale-[0.98] cursor-pointer"
          >
            <span>Запросить демо</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#111827] text-slate-200 transition-colors hover:border-slate-700 hover:text-white md:hidden cursor-pointer"
          aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#090D16]/98 px-5 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Мобильная навигация">
            {NAV_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base font-medium text-slate-200 transition-colors hover:bg-[#111827] hover:text-white cursor-pointer"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-slate-500" />
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => handleNavClick('#demo')}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 cursor-pointer"
          >
            <span>Запросить демо</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
}
