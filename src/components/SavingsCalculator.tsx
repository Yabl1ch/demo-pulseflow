import { useMemo, useState } from 'react';
import { Reveal } from './Reveal';
import { scrollToSection } from '../hooks/useLenis';
import { ArrowRightMark } from './Icons';

interface Preset {
  id: string;
  label: string;
  leadsPerDay: number;
  minutesPerLead: number;
  hourlyRate: number;
}

const PRESETS: Preset[] = [
  { id: 'studio', label: 'Студия / Услуги', leadsPerDay: 25, minutesPerLead: 9, hourlyRate: 650 },
  { id: 'ecom', label: 'Интернет-магазин', leadsPerDay: 75, minutesPerLead: 6, hourlyRate: 550 },
  { id: 'b2b', label: 'B2B-продажи', leadsPerDay: 45, minutesPerLead: 11, hourlyRate: 900 },
];

const WORK_DAYS_PER_MONTH = 22;
const AUTOMATION_SHARE = 0.78;
const BUSINESS_PLAN_MONTHLY = 7900;

function formatNumber(value: number): string {
  return new Intl.NumberFormat('ru-RU').format(Math.round(value));
}

function getSliderBackground(value: number, min: number, max: number): string {
  const pct = ((value - min) / (max - min)) * 100;
  return `linear-gradient(90deg, #3B82F6 0%, #06B6D4 ${pct}%, #1E293B ${pct}%, #1E293B 100%)`;
}

export function SavingsCalculator() {
  const [leadsPerDay, setLeadsPerDay] = useState<number>(45);
  const [minutesPerLead, setMinutesPerLead] = useState<number>(8);
  const [hourlyRate, setHourlyRate] = useState<number>(750);

  const metrics = useMemo(() => {
    const monthlyLeads = leadsPerDay * WORK_DAYS_PER_MONTH;
    const manualHoursMonth = (monthlyLeads * minutesPerLead) / 60;
    const savedHoursMonth = manualHoursMonth * AUTOMATION_SHARE;
    const remainingHoursMonth = manualHoursMonth - savedHoursMonth;
    const savedRublesMonth = savedHoursMonth * hourlyRate;
    const savedRublesYear = savedRublesMonth * 12;
    const paybackDays =
      savedRublesMonth > 0
        ? Math.max(1, Math.ceil((BUSINESS_PLAN_MONTHLY / savedRublesMonth) * WORK_DAYS_PER_MONTH))
        : 22;

    return {
      monthlyLeads,
      manualHoursMonth,
      savedHoursMonth,
      remainingHoursMonth,
      savedRublesMonth,
      savedRublesYear,
      paybackDays,
    };
  }, [leadsPerDay, minutesPerLead, hourlyRate]);

  const applyPreset = (preset: Preset) => {
    setLeadsPerDay(preset.leadsPerDay);
    setMinutesPerLead(preset.minutesPerLead);
    setHourlyRate(preset.hourlyRate);
  };

  return (
    <section id="calculator" className="pf-calc-section">
      <div className="pf-container">
        <Reveal>
          <div className="pf-section-head">
            <div className="pf-section-head__copy">
              <span className="pf-kicker">Расчёт окупаемости</span>
              <h2 className="pf-section-title">Сколько стоит ручная обработка заявок в вашем отделе</h2>
            </div>

            <div className="pf-presets">
              <span className="pf-presets__label">Готовые профили:</span>
              {PRESETS.map((preset) => {
                const isSelected =
                  leadsPerDay === preset.leadsPerDay &&
                  minutesPerLead === preset.minutesPerLead &&
                  hourlyRate === preset.hourlyRate;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`pf-preset-btn${isSelected ? ' is-active' : ''}`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={50}>
          <div className="pf-calc-grid">
            <div className="pf-card pf-calc-panel">
              <div className="pf-calc-panel__top">
                <h3 className="pf-calc-panel__title">Параметры потока</h3>
                <span className="pf-mono">{formatNumber(metrics.monthlyLeads)} заявок / мес</span>
              </div>

              <div className="pf-sliders">
                <div>
                  <div className="pf-slider-row__head">
                    <label htmlFor="calc-leads" className="pf-slider-row__label">
                      Заявок в рабочий день
                    </label>
                    <div className="pf-slider-row__badge">
                      {leadsPerDay} <span>шт</span>
                    </div>
                  </div>
                  <input
                    id="calc-leads"
                    type="range"
                    min={10}
                    max={250}
                    step={5}
                    value={leadsPerDay}
                    onChange={(e) => setLeadsPerDay(Number(e.target.value))}
                    style={{ background: getSliderBackground(leadsPerDay, 10, 250) }}
                    className="pf-range"
                  />
                  <div className="pf-slider-scale">
                    <span>10</span>
                    <span>130</span>
                    <span>250</span>
                  </div>
                </div>

                <div>
                  <div className="pf-slider-row__head">
                    <label htmlFor="calc-minutes" className="pf-slider-row__label">
                      Минут на обработку одной заявки
                    </label>
                    <div className="pf-slider-row__badge">
                      {minutesPerLead} <span>мин</span>
                    </div>
                  </div>
                  <p className="pf-slider-row__hint">Копирование в CRM, поиск дублей и назначение ответственного.</p>
                  <input
                    id="calc-minutes"
                    type="range"
                    min={2}
                    max={30}
                    step={1}
                    value={minutesPerLead}
                    onChange={(e) => setMinutesPerLead(Number(e.target.value))}
                    style={{ background: getSliderBackground(minutesPerLead, 2, 30) }}
                    className="pf-range"
                  />
                  <div className="pf-slider-scale">
                    <span>2 мин</span>
                    <span>16 мин</span>
                    <span>30 мин</span>
                  </div>
                </div>

                <div>
                  <div className="pf-slider-row__head">
                    <label htmlFor="calc-rate" className="pf-slider-row__label">
                      Ставка сотрудника
                    </label>
                    <div className="pf-slider-row__badge">
                      {formatNumber(hourlyRate)} <span>₽/час</span>
                    </div>
                  </div>
                  <input
                    id="calc-rate"
                    type="range"
                    min={300}
                    max={2500}
                    step={50}
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(Number(e.target.value))}
                    style={{ background: getSliderBackground(hourlyRate, 300, 2500) }}
                    className="pf-range"
                  />
                  <div className="pf-slider-scale">
                    <span>300 ₽</span>
                    <span>1 400 ₽</span>
                    <span>2 500 ₽</span>
                  </div>
                </div>
              </div>

              <div className="pf-compare-box">
                <div className="pf-compare-box__head">
                  <h4 className="pf-compare-box__title">Затраты времени на рутину</h4>
                  <span className="pf-mono pf-channel__latency">-78% ручных операций</span>
                </div>
                <div className="pf-compare-bars">
                  <div>
                    <div className="pf-compare-bar__meta">
                      <span>Сейчас вручную</span>
                      <span className="pf-mono">{formatNumber(metrics.manualHoursMonth)} ч / мес</span>
                    </div>
                    <div className="pf-compare-bar__track">
                      <div className="pf-compare-bar__fill-muted" />
                    </div>
                  </div>
                  <div>
                    <div className="pf-compare-bar__meta">
                      <span>С PulseFlow</span>
                      <span className="pf-mono pf-channel__latency">
                        {formatNumber(metrics.remainingHoursMonth)} ч / мес
                      </span>
                    </div>
                    <div className="pf-compare-bar__track">
                      <div className="pf-compare-bar__fill-active" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pf-card pf-calc-result">
              <div>
                <span className="pf-kicker">Прогноз экономии</span>
                <p className="pf-calc-result__sum-label">Экономия бюджета в месяц</p>
                <div className="pf-calc-result__sum">
                  {formatNumber(metrics.savedRublesMonth)} <span className="pf-calc-result__currency">₽</span>
                </div>

                <div className="pf-calc-result__stats">
                  <div className="pf-calc-stat">
                    <h4 className="pf-calc-stat__heading">Высвобождено часов</h4>
                    <div className="pf-calc-stat__val">
                      {formatNumber(metrics.savedHoursMonth)} <span>ч/мес</span>
                    </div>
                  </div>

                  <div className="pf-calc-stat">
                    <h4 className="pf-calc-stat__heading">Экономия за год</h4>
                    <div className="pf-calc-stat__val">
                      {formatNumber(metrics.savedRublesYear)} <span>₽</span>
                    </div>
                  </div>
                </div>

                <div className="pf-payback">
                  <span>Окупаемость тарифа «Бизнес»</span>
                  <strong>
                    ~{metrics.paybackDays}{' '}
                    {metrics.paybackDays === 1 ? 'день' : metrics.paybackDays < 5 ? 'дня' : 'дней'}
                  </strong>
                </div>
              </div>

              <div className="pf-calc-result__foot">
                <p className="pf-calc-result__note">
                  В формулу заложены 22 рабочих дня и консервативная доля автоматизации рутинных действий (78%). Дополнительная выручка от того, что менеджер звонит клиенту на первой минуте, здесь даже не учитывается — обычно она даёт ещё 10–15% к обороту.
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('#demo')}
                  className="pf-btn-primary pf-calc-result__cta"
                >
                  <span>Проверить расчёт на вашей воронке</span>
                  <ArrowRightMark />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
