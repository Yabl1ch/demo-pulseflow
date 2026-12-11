import { useState } from 'react';
import { Reveal } from './Reveal';
import { scrollToSection } from '../hooks/useLenis';
import { ArrowRightMark } from './Icons';

interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyMonthlyPrice: number;
  recommended?: boolean;
  cta: string;
  scopeTitle: string;
  features: string[];
}

const PLANS: PricingPlan[] = [
  {
    id: 'start',
    name: 'Старт',
    tagline: 'Для небольшой команды до 5 человек.',
    monthlyPrice: 3900,
    yearlyMonthlyPrice: 3120,
    cta: 'Выбрать Старт',
    scopeTitle: 'Базовый контур',
    features: [
      'До 1 500 заявок в месяц',
      '2 источника: формы сайта и Telegram',
      'Уведомления с кнопкой «Взять в работу»',
      'Отчёт по скорости первого ответа',
    ],
  },
  {
    id: 'business',
    name: 'Бизнес',
    tagline: 'Оптимальный выбор для активного отдела продаж, которому нужен жёсткий контроль SLA, двусторонняя CRM и сквозная аналитика.',
    monthlyPrice: 7900,
    yearlyMonthlyPrice: 6320,
    recommended: true,
    cta: 'Попробовать Бизнес',
    scopeTitle: 'Полная автоматизация отдела',
    features: [
      'До 10 000 заявок и до 20 менеджеров с графиками смен',
      'Все каналы: amoCRM, Битрикс24, Telegram, вебхуки',
      'Автоперевод лида коллеге при просрочке SLA',
      'Сквозная конверсия по источникам и менеджерам',
      'Выделенный чат поддержки в Telegram',
    ],
  },
  {
    id: 'team',
    name: 'Команда',
    tagline: 'Несколько филиалов и нестандартные маршруты.',
    monthlyPrice: 16900,
    yearlyMonthlyPrice: 13520,
    cta: 'Обсудить подключение',
    scopeTitle: 'Расширенная инфраструктура',
    features: [
      'Безлимитные заявки, филиалы и пользователи',
      'Открытый REST API и кастомные интеграции',
      'Инженер на этапе настройки правил',
      'Хранение данных в РФ (152-ФЗ) и SLA 99.98%',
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
    const cycleLabel = billing === 'yearly' ? 'годовой -20%' : 'помесячный';
    onSelectPlan(`${plan.name} (${cycleLabel})`);
    scrollToSection('#demo');
  };

  return (
    <section id="pricing" className="pf-pricing-section">
      <div className="pf-container">
        <Reveal>
          <div className="pf-section-head">
            <div className="pf-section-head__copy">
              <span className="pf-kicker">Тарифы</span>
              <h2 className="pf-section-title">Фиксированная стоимость без скрытых доплат</h2>
              <p className="pf-hero__subnote">14 дней теста на реальных заявках включены в каждый план.</p>
            </div>

            <div className="pf-billing-toggle" role="group" aria-label="Период оплаты">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`pf-billing-toggle__btn${billing === 'monthly' ? ' is-active' : ''}`}
              >
                Помесячно
              </button>
              <button
                type="button"
                onClick={() => setBilling('yearly')}
                className={`pf-billing-toggle__btn${billing === 'yearly' ? ' is-active' : ''}`}
              >
                <span>На год</span>
                <span className="pf-billing-toggle__badge">-20%</span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="pf-pricing-grid">
          {PLANS.map((plan, idx) => {
            const activePrice = billing === 'yearly' ? plan.yearlyMonthlyPrice : plan.monthlyPrice;
            const yearlySavings = (plan.monthlyPrice - plan.yearlyMonthlyPrice) * 12;

            return (
              <Reveal key={plan.id} delayMs={idx * 45}>
                <article className={`pf-card pf-plan${plan.recommended ? ' pf-plan--featured' : ''}`}>
                  <div>
                    <div className="pf-plan__head">
                      <h3 className="pf-plan__name">{plan.name}</h3>
                      {plan.recommended && <span className="pf-plan__tag">Рекомендуем</span>}
                    </div>

                    <p className="pf-plan__desc">{plan.tagline}</p>

                    <div className="pf-plan__price-block">
                      <div>
                        <span className="pf-plan__price">{formatPrice(activePrice)} ₽</span>
                        <span className="pf-plan__unit">/ мес</span>
                      </div>

                      {billing === 'yearly' ? (
                        <p className="pf-plan__saving">Экономия {formatPrice(yearlySavings)} ₽ в год</p>
                      ) : (
                        <p className="pf-plan__saving pf-plan__saving--muted">
                          При оплате за год: {formatPrice(plan.yearlyMonthlyPrice)} ₽/мес
                        </p>
                      )}
                    </div>

                    <h4 className="pf-plan__scope-title">{plan.scopeTitle}</h4>
                    <ul className="pf-plan__list">
                      {plan.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChoose(plan)}
                    className={`${plan.recommended ? 'pf-btn-primary' : 'pf-btn-secondary'} pf-plan__btn`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRightMark />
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
