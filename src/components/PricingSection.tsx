import { useState } from 'react';
import { ArrowUpRight, Check, CreditCard, Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';
import { scrollToSection } from '../hooks/useLenis';

export type PlanId = 'start' | 'business' | 'team';

interface PricingPlan {
  id: PlanId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyMonthlyPrice: number;
  recommended?: boolean;
  cta: string;
  features: string[];
}

const PLANS: PricingPlan[] = [
  {
    id: 'start',
    name: 'Старт',
    tagline: 'Для небольшой команды и первых автоматических сценариев',
    monthlyPrice: 3900,
    yearlyMonthlyPrice: 3120,
    cta: 'Выбрать Старт',
    features: [
      'До 1 500 заявок в месяц',
      'До 5 менеджеров в системе',
      '2 источника заявок (сайт + Telegram)',
      'Уведомления и кнопка «Взять в работу»',
      'Базовый отчёт по скорости ответа',
    ],
  },
  {
    id: 'business',
    name: 'Бизнес',
    tagline: 'Для активного отдела продаж с контролем SLA и CRM',
    monthlyPrice: 7900,
    yearlyMonthlyPrice: 6320,
    recommended: true,
    cta: 'Попробовать Бизнес',
    features: [
      'До 10 000 заявок в месяц',
      'До 20 менеджеров и графики смен',
      'Все каналы: amoCRM, Битрикс24, Telegram, Webhooks',
      'Автоперевод лида при просрочке SLA',
      'Сквозная аналитика конверсии по каналам',
      'Приоритетная поддержка в Telegram',
    ],
  },
  {
    id: 'team',
    name: 'Команда',
    tagline: 'Для нескольких филиалов и сложной маршрутизации',
    monthlyPrice: 16900,
    yearlyMonthlyPrice: 13520,
    cta: 'Обсудить подключение',
    features: [
      'Безлимитные заявки и сценарии',
      'Неограниченное число пользователей и филиалов',
      'Выделенный инженер на этапе настройки',
      'Открытый REST API и кастомные вебхуки',
      'Резервирование и хранение данных в РФ (152-ФЗ)',
      'SLA 99.98% по договору',
    ],
  },
];

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat('ru-RU').format(value);
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly');

  const handleChoose = (plan: PricingPlan) => {
    const cycleLabel = billing === 'yearly' ? 'годовой (-20%)' : 'помесячный';
    onSelectPlan(`${plan.name} (${cycleLabel})`);
    scrollToSection('#demo');
  };

  return (
    <section id="pricing" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-[#111827] px-3 py-1 font-mono-num text-xs text-[#06B6D4]">
                <CreditCard className="h-3.5 w-3.5" />
                <span>Прозрачные тарифы</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Фиксированная цена без доплат за каждый клик
              </h2>
              <p className="mt-3 text-sm text-slate-400 sm:text-base">
                Все тарифы включают 14 дней бесплатного теста на ваших реальных заявках.
              </p>
            </div>

            {/* Smooth Billing Switcher */}
            <div className="inline-flex items-center rounded-xl border border-slate-800 bg-[#111827] p-1.5">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  billing === 'monthly'
                    ? 'bg-slate-800 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Помесячно
              </button>
              <button
                type="button"
                onClick={() => setBilling('yearly')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  billing === 'yearly'
                    ? 'bg-[#3B82F6] text-white shadow-[0_6px_18px_-4px_rgba(59,130,246,0.6)]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>На год</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono-num text-[11px] font-bold ${
                    billing === 'yearly'
                      ? 'bg-white/15 text-white'
                      : 'bg-cyan-500/15 text-[#06B6D4]'
                  }`}
                >
                  -20%
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PLANS.map((plan, idx) => {
            const activePrice =
              billing === 'yearly' ? plan.yearlyMonthlyPrice : plan.monthlyPrice;
            const yearlySavings = (plan.monthlyPrice - plan.yearlyMonthlyPrice) * 12;

            return (
              <Reveal key={plan.id} delayMs={idx * 50}>
                <article
                  className={`relative flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7 transition-all duration-300 ${
                    plan.recommended
                      ? 'border border-[#3B82F6]/70 bg-gradient-to-b from-[#131E34] via-[#111827] to-[#0D1422] shadow-[0_24px_60px_-24px_rgba(59,130,246,0.45)]'
                      : 'arch-card arch-card-hover'
                  }`}
                >
                  {plan.recommended && (
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent" />
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
                      {plan.recommended && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-blue-400/30 bg-blue-500/15 px-2.5 py-1 font-mono-num text-[11px] font-semibold text-blue-300">
                          <Sparkles className="h-3 w-3" />
                          Рекомендуем
                        </span>
                      )}
                    </div>

                    <p className="mt-2 min-h-[40px] text-sm leading-relaxed text-slate-400">
                      {plan.tagline}
                    </p>

                    <div className="mt-6 border-y border-slate-800/80 py-5">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono-num text-3xl font-bold tracking-tight text-white sm:text-4xl">
                          {formatPrice(activePrice)} ₽
                        </span>
                        <span className="text-xs text-slate-400">/ мес</span>
                      </div>

                      <div className="mt-2 min-h-[18px] font-mono-num text-xs">
                        {billing === 'yearly' ? (
                          <span className="text-[#06B6D4]">
                            Экономия {formatPrice(yearlySavings)} ₽ при оплате за год
                          </span>
                        ) : (
                          <span className="text-slate-500">
                            При оплате за год: {formatPrice(plan.yearlyMonthlyPrice)} ₽/мес
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-300">
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded ${
                              plan.recommended
                                ? 'bg-[#3B82F6]/20 text-[#3B82F6]'
                                : 'bg-slate-800 text-[#06B6D4]'
                            }`}
                          >
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChoose(plan)}
                    className={`group mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all duration-200 active:scale-[0.99] cursor-pointer ${
                      plan.recommended
                        ? 'bg-[#3B82F6] text-white shadow-[0_12px_28px_-8px_rgba(59,130,246,0.55)] hover:bg-blue-500'
                        : 'border border-slate-700 bg-[#090D16] text-slate-100 hover:border-[#3B82F6]/60 hover:bg-slate-800/80'
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
