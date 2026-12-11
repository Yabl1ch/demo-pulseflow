import { useState } from 'react';
import { scrollToSection } from '../hooks/useLenis';
import { ArrowRightMark, BrandMark, MenuMark } from './Icons';

const NAV_LINKS = [
  { label: 'Калькулятор', href: '#calculator' },
  { label: 'Внедрение', href: '#case' },
  { label: 'Тарифы', href: '#pricing' },
  { label: 'Вопросы', href: '#faq' },
];

export function BrandLogo() {
  return (
    <div className="pf-brand">
      <div className="pf-brand__mark">
        <BrandMark />
      </div>
      <div className="pf-brand__text">
        <span className="pf-brand__name">
          Pulse<span className="pf-brand__accent">Flow</span>
        </span>
        <span className="pf-brand__sub">Ops Automation</span>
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
    <header className="pf-header">
      <div className="pf-container pf-header__inner">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="PulseFlow — на главную"
        >
          <BrandLogo />
        </a>

        <nav className="pf-nav" aria-label="Основная навигация">
          {NAV_LINKS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNavClick(item.href)}
              className="pf-nav__link"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="pf-header__actions">
          <div className="pf-sla-tag">
            SLA <strong>99.98%</strong>
          </div>
          <button
            type="button"
            onClick={() => handleNavClick('#demo')}
            className="pf-btn-primary pf-header__cta"
          >
            <span>Запросить демо</span>
            <ArrowRightMark />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="pf-burger"
          aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={mobileOpen}
        >
          <MenuMark open={mobileOpen} />
        </button>
      </div>

      {mobileOpen && (
        <div className="pf-mobile-drawer">
          <nav className="pf-mobile-drawer__nav" aria-label="Мобильная навигация">
            {NAV_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="pf-mobile-drawer__link"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => handleNavClick('#demo')}
            className="pf-btn-primary pf-mobile-drawer__cta"
          >
            <span>Запросить демо</span>
            <ArrowRightMark />
          </button>
        </div>
      )}
    </header>
  );
}
