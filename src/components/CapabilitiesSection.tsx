import { BarChart3, BellRing, GitFork, Inbox, ShieldCheck, Zap } from 'lucide-react';
import { Reveal } from './Reveal';

const CAPABILITIES = [
  {
    index: '01',
    icon: Inbox,
    title: 'Единый приём заявок без копирования',
    description:
      'Подключаете формы сайта, Telegram, WhatsApp и рекламные кабинеты за 10 минут. Дубли склеиваются автоматически, карточка клиента уходит сразу в CRM.',
    metric: '0.8 сек',
    metricLabel: 'средний импорт',
  },
  {
    index: '02',
    icon: GitFork,
    title: 'Умная маршрутизация по правилам',
    description:
      'Заявки распределяются по региону, среднему чеку, графику смен и текущей загрузке менеджеров. Если ответственный не ответил за 3 минуты — лид уходит коллеге.',
    metric: '100%',
    metricLabel: 'покрытие смен',
  },
  {
    index: '03',
    icon: BellRing,
    title: 'Уведомления с контролем SLA',
    description:
      'Менеджер получает карточку в Telegram с кнопками «Взять в работу» и «Перезвонить». Руководитель видит просрочки до того, как клиент уйдёт к конкуренту.',
    metric: '×4.6',
    metricLabel: 'быстрее первый ответ',
  },
  {
    index: '04',
    icon: BarChart3,
    title: 'Прозрачная аналитика отдела',
    description:
      'Реальная скорость реакции каждого сотрудника, конверсия по каналам и узкие места воронки собираются в одном экране без ручных сводок в Excel.',
    metric: 'Live',
    metricLabel: 'отчёты в реальном времени',
  },
];

const INTEGRATIONS = [
  { name: 'amoCRM', tag: 'Двусторонняя синхронизация' },
  { name: 'Битрикс24', tag: 'Сделки и лиды' },
  { name: 'Telegram Bot API', tag: 'Кнопки SLA и алерты' },
  { name: 'Tilda / Webhooks', tag: 'Приём за 300 мс' },
  { name: 'МойСклад', tag: 'Статусы заказов' },
  { name: 'REST API', tag: 'Свои сценарии' },
];

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-[#111827] px-3 py-1 font-mono-num text-xs text-[#06B6D4]">
                <Zap className="h-3.5 w-3.5" />
                <span>Архитектура процесса</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Убираем ручную рутину между обращением и сделкой
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
              Без сложного внедрения и штатного программиста: настраиваете правила маршрутизации один раз, и система держит дисциплину отдела каждый день.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.index} delayMs={idx * 45}>
                <article className="arch-card arch-card-hover flex h-full flex-col justify-between rounded-xl p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-[#3B82F6]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono-num text-xs font-medium text-slate-500">
                        {item.index}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-baseline justify-between border-t border-slate-800/80 pt-4">
                    <span className="font-mono-num text-lg font-bold text-[#06B6D4]">
                      {item.metric}
                    </span>
                    <span className="text-xs text-slate-400">{item.metricLabel}</span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Integrations strip */}
        <Reveal delayMs={140}>
          <div className="mt-6 rounded-xl border border-slate-800/80 bg-[#111827]/70 p-4 sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
                <ShieldCheck className="h-4 w-4 text-[#3B82F6]" />
                <span>Готовые коннекторы из коробки:</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:flex lg:flex-wrap">
                {INTEGRATIONS.map((integration) => (
                  <div
                    key={integration.name}
                    className="flex flex-col rounded-lg border border-slate-800 bg-[#090D16] px-3.5 py-2 transition-colors hover:border-slate-700"
                  >
                    <span className="font-display text-xs font-semibold text-white">
                      {integration.name}
                    </span>
                    <span className="text-[11px] text-slate-400">{integration.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
