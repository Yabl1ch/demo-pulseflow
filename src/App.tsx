import { useState } from 'react';
import { useLenis, scrollToSection } from './hooks/useLenis';
import { Navbar } from './components/Navbar';
import { HeroDashboard } from './components/HeroDashboard';
import { SavingsCalculator } from './components/SavingsCalculator';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { DemoFormSection } from './components/DemoFormSection';
import { Footer } from './components/Footer';
import { Reveal } from './components/Reveal';
import { ArrowRightMark } from './components/Icons';

const HERO_FACTS = [
  { value: '14 сек', label: 'медианный первый ответ' },
  { value: '−78%', label: 'ручных операций в CRM' },
  { value: '1 день', label: 'подключение отдела' },
];

export function App() {
  useLenis();
  const [selectedPlan, setSelectedPlan] = useState<string>('Бизнес (годовой -20%)');

  return (
    <div id="top" className="pf-page">
      <Navbar />

      <main>
        <section className="pf-hero">
          <div className="pf-container">
            <div className="pf-hero__grid">
              <Reveal immediate>
                <span className="pf-kicker">Автоматизация заявок · B2B</span>

                <h1 className="pf-hero__title">
                  Ни одна заявка не теряется и не ждёт{' '}
                  <span className="pf-hero__highlight">часами</span>
                </h1>

                <p className="pf-hero__lead">
                  PulseFlow собирает обращения с сайта, форм и мессенджеров, распределяет их по менеджерам в Telegram с контролем SLA и строит реальную аналитику конверсии без ручных таблиц.
                </p>

                <p className="pf-hero__subnote">Работает с amoCRM и Битрикс24.</p>

                <div className="pf-hero__actions">
                  <button
                    type="button"
                    onClick={() => scrollToSection('#demo')}
                    className="pf-btn-primary"
                  >
                    <span>Запросить демо</span>
                    <ArrowRightMark />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('#calculator')}
                    className="pf-btn-secondary"
                  >
                    Рассчитать экономию
                  </button>
                </div>

                <div className="pf-hero__facts">
                  {HERO_FACTS.map((item) => (
                    <div key={item.label}>
                      <div className="pf-hero__fact-val">{item.value}</div>
                      <p className="pf-hero__fact-label">{item.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal immediate delayMs={60}>
                <HeroDashboard />
              </Reveal>
            </div>
          </div>
        </section>

        <SavingsCalculator />
        <div className="pf-divider" />

        <CapabilitiesSection />
        <div className="pf-divider" />

        <PricingSection onSelectPlan={setSelectedPlan} />
        <div className="pf-divider" />

        <FaqSection />

        <DemoFormSection selectedPlan={selectedPlan} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
