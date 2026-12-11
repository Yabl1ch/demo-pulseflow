import { BrandLogo } from './Navbar';
import { scrollToSection } from '../hooks/useLenis';

export function Footer() {
  return (
    <footer className="pf-footer">
      <div className="pf-container">
        <div className="pf-footer__top">
          <div>
            <BrandLogo />
            <p className="pf-footer__tagline">
              Автоматизация входящих заявок, SLA-уведомлений и аналитики для малого и среднего бизнеса.
            </p>
          </div>

          <div className="pf-footer__links">
            <button type="button" onClick={() => scrollToSection('#calculator')} className="pf-footer__link">
              Калькулятор
            </button>
            <button type="button" onClick={() => scrollToSection('#case')} className="pf-footer__link">
              Внедрение
            </button>
            <button type="button" onClick={() => scrollToSection('#pricing')} className="pf-footer__link">
              Тарифы
            </button>
            <button type="button" onClick={() => scrollToSection('#faq')} className="pf-footer__link">
              Вопросы
            </button>
            <a href="mailto:hello@pulseflow.ru" className="pf-footer__link pf-mono">
              hello@pulseflow.ru
            </a>
          </div>
        </div>

        <div className="pf-footer__bottom">
          <div className="pf-footer__meta">
            <span>© 2026 PulseFlow</span>
            <span className="pf-demo-badge">Демо-проект</span>
          </div>
          <span className="pf-mono">Интерфейс и расчёты представлены в демонстрационных целях</span>
        </div>
      </div>
    </footer>
  );
}
