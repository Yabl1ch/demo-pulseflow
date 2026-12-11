import { useMemo, useState } from 'react';
import { ArrowRight, Calculator, Clock, Coins, Layers, TrendingUp } from 'lucide-react';
import { Reveal } from './Reveal';
import { scrollToSection } from '../hooks/useLenis';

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
    <section id="calculator" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-[#111827] px-3 py-1 font-mono-num text-xs text-[#3B82F6]">
                <Calculator className="h-3.5 w-3.5" />
                <span>Расчёт окупаемости</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Посчитайте, сколько времени и денег съедает ручная обработка
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400">Типовые профили:</span>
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
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[#3B82F6] bg-blue-500/15 text-white'
                        : 'border-slate-800 bg-[#111827] text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Sliders Column */}
            <div className="arch-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <h3 className="font-display text-base font-semibold text-white">
                  Параметры вашего потока заявок
                </h3>
                <span className="font-mono-num text-xs text-slate-400">
                  {formatNumber(metrics.monthlyLeads)} заявок / мес
                </span>
              </div>

              <div className="mt-7 space-y-8">
                {/* Slider 1 */}
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="calc-leads" className="text-sm font-medium text-slate-200">
                      Заявок в рабочий день
                    </label>
                    <div className="rounded-lg border border-slate-800 bg-[#090D16] px-3 py-1 font-mono-num text-sm font-bold text-white">
                      {leadsPerDay} <span className="text-xs font-normal text-slate-400">шт/день</span>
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
                    className="swiss-slider mt-3.5"
                  />
                  <div className="mt-2 flex justify-between font-mono-num text-[11px] text-slate-500">
                    <span>10</span>
                    <span>130</span>
                    <span>250</span>
                  </div>
                </div>

                {/* Slider 2 */}
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="calc-minutes" className="text-sm font-medium text-slate-200">
                      Минут на ручную обработку одной заявки
                    </label>
                    <div className="rounded-lg border border-slate-800 bg-[#090D16] px-3 py-1 font-mono-num text-sm font-bold text-white">
                      {minutesPerLead} <span className="text-xs font-normal text-slate-400">мин</span>
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Перенос в CRM, поиск дублей, распределение, уведомление и обновление статуса.
                  </p>
                  <input
                    id="calc-minutes"
                    type="range"
                    min={2}
                    max={30}
                    step={1}
                    value={minutesPerLead}
                    onChange={(e) => setMinutesPerLead(Number(e.target.value))}
                    style={{ background: getSliderBackground(minutesPerLead, 2, 30) }}
                    className="swiss-slider mt-3.5"
                  />
                  <div className="mt-2 flex justify-between font-mono-num text-[11px] text-slate-500">
                    <span>2 мин</span>
                    <span>16 мин</span>
                    <span>30 мин</span>
                  </div>
                </div>

                {/* Slider 3 */}
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="calc-rate" className="text-sm font-medium text-slate-200">
                      Средняя ставка сотрудника
                    </label>
                    <div className="rounded-lg border border-slate-800 bg-[#090D16] px-3 py-1 font-mono-num text-sm font-bold text-white">
                      {formatNumber(hourlyRate)} <span className="text-xs font-normal text-slate-400">₽/час</span>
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
                    className="swiss-slider mt-3.5"
                  />
                  <div className="mt-2 flex justify-between font-mono-num text-[11px] text-slate-500">
                    <span>300 ₽</span>
                    <span>1 400 ₽</span>
                    <span>2 500 ₽</span>
                  </div>
                </div>
              </div>

              {/* Comparison bar */}
              <div className="mt-8 rounded-xl border border-slate-800/80 bg-[#090D16] p-4">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Загрузка команды на рутине в месяц</span>
                  <span className="font-mono-num text-[#06B6D4]">-78% ручных операций</span>
                </div>
                <div className="mt-3 space-y-2.5">
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Сейчас вручную</span>
                      <span className="font-mono-num text-slate-200">
                        {formatNumber(metrics.manualHoursMonth)} ч / мес
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full rounded-full bg-slate-800">
                      <div className="h-full w-full rounded-full bg-slate-500/70" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>С PulseFlow</span>
                      <span className="font-mono-num text-[#06B6D4]">
                        {formatNumber(metrics.remainingHoursMonth)} ч / мес
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] transition-all duration-300"
                        style={{ width: '22%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Result Telemetry Column */}
            <div className="arch-card relative flex flex-col justify-between overflow-hidden rounded-2xl border-blue-500/30 p-6 sm:p-8 lg:col-span-5">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#3B82F6]/15 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[#06B6D4]">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>Прогноз экономии</span>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Экономия бюджета в месяц
                  </p>
                  <div className="mt-2 font-mono-num text-4xl font-bold tracking-tight text-white sm:text-5xl">
                    {formatNumber(metrics.savedRublesMonth)}{' '}
                    <span className="text-2xl font-semibold text-[#06B6D4] sm:text-3xl">₽</span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-800/90 bg-[#090D16]/90 p-4">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Clock className="h-4 w-4 text-[#3B82F6]" />
                      <span>Часов в месяц</span>
                    </div>
                    <div className="mt-2 font-mono-num text-2xl font-bold text-white">
                      {formatNumber(metrics.savedHoursMonth)}{' '}
                      <span className="text-sm font-medium text-slate-400">ч</span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-800/90 bg-[#090D16]/90 p-4">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Coins className="h-4 w-4 text-[#06B6D4]" />
                      <span>Экономия за год</span>
                    </div>
                    <div className="mt-2 font-mono-num text-xl font-bold text-white sm:text-2xl">
                      {formatNumber(metrics.savedRublesYear)}{' '}
                      <span className="text-sm font-medium text-slate-400">₽</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl border border-blue-500/20 bg-blue-500/10 px-4 py-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 text-slate-200">
                    <Layers className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                    <span>Окупаемость тарифа «Бизнес»</span>
                  </div>
                  <span className="font-mono-num font-bold text-white">
                    ~{metrics.paybackDays} {metrics.paybackDays === 1 ? 'день' : metrics.paybackDays < 5 ? 'дня' : 'дней'}
                  </span>
                </div>
              </div>

              <div className="relative mt-8 border-t border-slate-800/80 pt-6">
                <p className="text-xs leading-relaxed text-slate-400">
                  Расчёт ведётся по 22 рабочим дням и консервативной доле автоматизации рутинных шагов (78%), без учёта роста выручки от быстрого ответа клиенту.
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('#demo')}
                  className="group mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#3B82F6] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(59,130,246,0.55)] transition-all duration-200 hover:bg-blue-500 active:scale-[0.99] cursor-pointer"
                >
                  <span>Получить расчёт под вашу воронку</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
