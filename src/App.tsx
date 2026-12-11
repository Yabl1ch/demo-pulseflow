import { useState } from 'react';
import { ArrowRight, Calculator, CheckCircle2, Layers } from 'lucide-react';
import { useLenis, scrollToSection } from './hooks/useLenis';
import { Navbar } from './components/Navbar';
import { HeroDashboard } from './components/HeroDashboard';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { SavingsCalculator } from './components/SavingsCalculator';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { DemoFormSection } from './components/DemoFormSection';
import { Footer } from './components/Footer';
import { Reveal } from './components/Reveal';

const HERO_METRICS = [
  { value: '14 сек', label: 'среднее время первого ответа' },
  { value: '−78%', label: 'ручной работы с карточками' },
  { value: '1 день', label: 'подключение CRM и Telegram' },
];

export function App() {
  useLenis();
  const [selectedPlan, setSelectedPlan] = useState<string>('Бизнес (годовой -20%)');

  return (
    <div id="top" className="relative min-h-screen bg-[#090D16] text-slate-50">
      {/* Static architectural top-right ambient glow (no rotation) */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[560px]"
        style={{
          background:
            'radial-gradient(62% 58% at 72% 14%, rgba(59, 130, 246, 0.14) 0%, rgba(6, 182, 212, 0.06) 44%, rgba(9, 13, 22, 0) 78%)',
        }}
        aria-hidden="true"
      />

      <Navbar />

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-800/70 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-16">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
              {/* Left Copy Column */}
              <div className="lg:col-span-5">
                <Reveal immediate>
                  <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-[#111827] px-3.5 py-1.5 text-xs font-medium text-slate-200">
                    <Layers className="h-3.5 w-3.5 text-[#06B6D4]" />
                    <span>Автоматизация заявок и аналитика для B2B</span>
                  </div>

                  <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl xl:text-[52px]">
                    Ни одна заявка не теряется и не ждёт{' '}
                    <span className="bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] bg-clip-text text-transparent">
                      часами
                    </span>
                  </h1>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
                    PulseFlow собирает обращения с сайта и мессенджеров, мгновенно распределяет их по менеджерам в Telegram и строит точную аналитику конверсии без ручных таблиц.
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={() => scrollToSection('#demo')}
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-8px_rgba(59,130,246,0.58)] transition-all duration-200 hover:bg-blue-500 active:scale-[0.99] cursor-pointer"
                    >
                      <span>Запросить демо</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection('#calculator')}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/90 bg-[#111827] px-5 py-3.5 text-sm font-semibold text-slate-200 transition-all duration-200 hover:border-slate-600 hover:bg-slate-800/80 hover:text-white cursor-pointer"
                    >
                      <Calculator className="h-4 w-4 text-[#06B6D4]" />
                      <span>Рассчитать экономию</span>
                    </button>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#06B6D4]" />
                      14 дней бесплатно
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#06B6D4]" />
                      Интеграция с amoCRM и Битрикс24
                    </span>
                  </div>

                  {/* Swiss Metrics Strip */}
                  <div className="mt-9 grid grid-cols-3 gap-3 border-t border-slate-800/80 pt-6">
                    {HERO_METRICS.map((item) => (
                      <div key={item.label}>
                        <div className="font-mono-num text-xl font-bold tracking-tight text-white sm:text-2xl">
                          {item.value}
                        </div>
                        <p className="mt-1 text-xs leading-snug text-slate-400">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>

              {/* Right Interactive Dashboard Column */}
              <div className="lg:col-span-7">
                <Reveal immediate delayMs={60}>
                  <HeroDashboard />
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <CapabilitiesSection />

        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
        </div>

        <SavingsCalculator />

        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
        </div>

        <PricingSection onSelectPlan={setSelectedPlan} />

        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
        </div>

        <FaqSection />

        <DemoFormSection selectedPlan={selectedPlan} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
