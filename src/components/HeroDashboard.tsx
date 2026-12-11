import { useMemo, useState } from 'react';
import { Activity, ArrowDownRight, ArrowUpRight, CheckCircle2, Clock3, GitBranch, TrendingUp } from 'lucide-react';

type PeriodKey = '7d' | '30d' | '90d';

interface DataPoint {
  label: string;
  leads: number;
  deals: number;
  responseSec: number;
}

interface PeriodDataset {
  id: PeriodKey;
  label: string;
  subtitle: string;
  responseTime: string;
  responseDelta: string;
  conversion: string;
  conversionDelta: string;
  totalLeads: string;
  autoRate: string;
  maxY: number;
  points: DataPoint[];
  channels: { name: string; share: number; latency: string; count: string }[];
}

const PERIOD_DATA: Record<PeriodKey, PeriodDataset> = {
  '7d': {
    id: '7d',
    label: '7 дней',
    subtitle: 'Оперативный срез за текущую неделю',
    responseTime: '14 сек',
    responseDelta: '-84%',
    conversion: '34,8%',
    conversionDelta: '+6,4%',
    totalLeads: '418',
    autoRate: '95% авто',
    maxY: 90,
    points: [
      { label: 'Пн', leads: 52, deals: 17, responseSec: 16 },
      { label: 'Вт', leads: 64, deals: 22, responseSec: 15 },
      { label: 'Ср', leads: 58, deals: 20, responseSec: 14 },
      { label: 'Чт', leads: 76, deals: 27, responseSec: 13 },
      { label: 'Пт', leads: 82, deals: 30, responseSec: 12 },
      { label: 'Сб', leads: 46, deals: 16, responseSec: 15 },
      { label: 'Вс', leads: 40, deals: 14, responseSec: 14 },
    ],
    channels: [
      { name: 'Формы сайта', share: 48, latency: '0.8 сек', count: '201' },
      { name: 'Telegram-бот', share: 34, latency: '1.2 сек', count: '142' },
      { name: 'amoCRM / Webhook', share: 18, latency: '0.5 сек', count: '75' },
    ],
  },
  '30d': {
    id: '30d',
    label: '30 дней',
    subtitle: 'Динамика заявок по пятидневкам',
    responseTime: '17 сек',
    responseDelta: '-79%',
    conversion: '32,1%',
    conversionDelta: '+5,1%',
    totalLeads: '1 860',
    autoRate: '93% авто',
    maxY: 360,
    points: [
      { label: '1–5', leads: 215, deals: 64, responseSec: 21 },
      { label: '6–10', leads: 248, deals: 76, responseSec: 19 },
      { label: '11–15', leads: 232, deals: 74, responseSec: 18 },
      { label: '16–20', leads: 294, deals: 96, responseSec: 16 },
      { label: '21–25', leads: 318, deals: 108, responseSec: 15 },
      { label: '26–28', leads: 271, deals: 89, responseSec: 16 },
      { label: '29–30', leads: 282, deals: 91, responseSec: 14 },
    ],
    channels: [
      { name: 'Формы сайта', share: 45, latency: '0.9 сек', count: '837' },
      { name: 'Telegram-бот', share: 36, latency: '1.1 сек', count: '670' },
      { name: 'amoCRM / Webhook', share: 19, latency: '0.6 сек', count: '353' },
    ],
  },
  '90d': {
    id: '90d',
    label: 'Квартал',
    subtitle: 'Рост обработки после запуска правил SLA',
    responseTime: '19 сек',
    responseDelta: '-76%',
    conversion: '30,6%',
    conversionDelta: '+8,9%',
    totalLeads: '5 740',
    autoRate: '92% авто',
    maxY: 1050,
    points: [
      { label: 'Н1–2', leads: 640, deals: 168, responseSec: 28 },
      { label: 'Н3–4', leads: 710, deals: 204, responseSec: 24 },
      { label: 'Н5–6', leads: 790, deals: 236, responseSec: 21 },
      { label: 'Н7–8', leads: 855, deals: 268, responseSec: 19 },
      { label: 'Н9–10', leads: 890, deals: 282, responseSec: 17 },
      { label: 'Н11–12', leads: 915, deals: 296, responseSec: 16 },
      { label: 'Н13', leads: 940, deals: 304, responseSec: 14 },
    ],
    channels: [
      { name: 'Формы сайта', share: 44, latency: '0.9 сек', count: '2 526' },
      { name: 'Telegram-бот', share: 37, latency: '1.2 сек', count: '2 124' },
      { name: 'amoCRM / Webhook', share: 19, latency: '0.6 сек', count: '1 090' },
    ],
  },
};

const PERIOD_ORDER: PeriodKey[] = ['7d', '30d', '90d'];

const CHART_W = 540;
const CHART_H = 196;
const PAD_LEFT = 36;
const PAD_RIGHT = 14;
const PAD_TOP = 16;
const PAD_BOTTOM = 28;

function buildSmoothPath(coords: { x: number; y: number }[]): string {
  if (coords.length === 0) return '';
  if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;

  let path = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[Math.max(i - 1, 0)];
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const p3 = coords[Math.min(i + 2, coords.length - 1)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    path += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return path;
}

function buildAreaPath(coords: { x: number; y: number }[], baselineY: number): string {
  if (coords.length === 0) return '';
  const line = buildSmoothPath(coords);
  const last = coords[coords.length - 1];
  const first = coords[0];
  return `${line} L ${last.x.toFixed(1)} ${baselineY.toFixed(1)} L ${first.x.toFixed(1)} ${baselineY.toFixed(1)} Z`;
}

export function HeroDashboard() {
  const [period, setPeriod] = useState<PeriodKey>('7d');
  const [hoveredIdx, setHoveredIdx] = useState<number>(4);

  const dataset = PERIOD_DATA[period];
  const plotW = CHART_W - PAD_LEFT - PAD_RIGHT;
  const plotH = CHART_H - PAD_TOP - PAD_BOTTOM;
  const baselineY = CHART_H - PAD_BOTTOM;

  const { leadCoords, dealCoords, leadPath, leadArea, dealPath, dealArea, gridTicks } = useMemo(() => {
    const stepX = plotW / (dataset.points.length - 1);

    const leads = dataset.points.map((pt, index) => ({
      x: PAD_LEFT + index * stepX,
      y: PAD_TOP + plotH - (pt.leads / dataset.maxY) * plotH,
    }));

    const deals = dataset.points.map((pt, index) => ({
      x: PAD_LEFT + index * stepX,
      y: PAD_TOP + plotH - (pt.deals / dataset.maxY) * plotH,
    }));

    const ticks = [0, 1 / 3, 2 / 3, 1].map((ratio) => ({
      value: Math.round(dataset.maxY * ratio),
      y: PAD_TOP + plotH - ratio * plotH,
    }));

    return {
      leadCoords: leads,
      dealCoords: deals,
      leadPath: buildSmoothPath(leads),
      leadArea: buildAreaPath(leads, baselineY),
      dealPath: buildSmoothPath(deals),
      dealArea: buildAreaPath(deals, baselineY),
      gridTicks: ticks,
    };
  }, [dataset, plotW, plotH, baselineY]);

  const activePoint = dataset.points[hoveredIdx] ?? dataset.points[dataset.points.length - 1];
  const activeCoord = leadCoords[hoveredIdx] ?? leadCoords[leadCoords.length - 1];
  const activeDealCoord = dealCoords[hoveredIdx] ?? dealCoords[dealCoords.length - 1];

  return (
    <div className="arch-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
      {/* Subtle static top highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#3B82F6]/60 to-transparent"
        aria-hidden="true"
      />

      {/* Dashboard Header */}
      <div className="flex flex-col gap-3 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#06B6D4] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#06B6D4]" />
            </span>
            <span className="font-mono-num text-[11px] font-medium uppercase tracking-[0.12em] text-[#06B6D4]">
              Live-мониторинг · Отдел продаж
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">{dataset.subtitle}</p>
        </div>

        {/* Period Switcher */}
        <div
          className="inline-flex rounded-lg border border-slate-800 bg-[#090D16] p-1"
          role="tablist"
          aria-label="Период аналитики"
        >
          {PERIOD_ORDER.map((key) => {
            const isActive = period === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setPeriod(key)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#3B82F6] text-white shadow-[0_4px_14px_-2px_rgba(59,130,246,0.55)]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {PERIOD_DATA[key].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* KPI Row */}
      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
        <div className="rounded-xl border border-slate-800/90 bg-[#090D16]/90 p-3 sm:p-3.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="truncate">Средний ответ</span>
            <Clock3 className="h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5 flex-wrap">
            <span className="font-mono-num text-lg font-bold tracking-tight text-white sm:text-xl">
              {dataset.responseTime}
            </span>
            <span className="inline-flex items-center gap-0.5 rounded bg-cyan-500/10 px-1.5 py-0.5 font-mono-num text-[10px] font-semibold text-[#06B6D4]">
              <ArrowDownRight className="h-3 w-3" />
              {dataset.responseDelta}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800/90 bg-[#090D16]/90 p-3 sm:p-3.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="truncate">Конверсия</span>
            <TrendingUp className="h-3.5 w-3.5 shrink-0 text-[#3B82F6]" />
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5 flex-wrap">
            <span className="font-mono-num text-lg font-bold tracking-tight text-white sm:text-xl">
              {dataset.conversion}
            </span>
            <span className="inline-flex items-center gap-0.5 rounded bg-blue-500/15 px-1.5 py-0.5 font-mono-num text-[10px] font-semibold text-blue-400">
              <ArrowUpRight className="h-3 w-3" />
              {dataset.conversionDelta}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800/90 bg-[#090D16]/90 p-3 sm:p-3.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="truncate">Заявок</span>
            <Activity className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5 flex-wrap">
            <span className="font-mono-num text-lg font-bold tracking-tight text-white sm:text-xl">
              {dataset.totalLeads}
            </span>
            <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono-num text-[10px] font-medium text-slate-300">
              {dataset.autoRate}
            </span>
          </div>
        </div>
      </div>

      {/* SVG Chart Surface */}
      <div className="mt-4 rounded-xl border border-slate-800/90 bg-[#090D16]/95 p-3.5 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <span className="h-2 w-2 rounded-sm bg-[#3B82F6]" />
              Входящие заявки
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <span className="h-2 w-2 rounded-sm bg-[#06B6D4]" />
              Закрыто в сделку
            </span>
          </div>

          {/* Active point live telemetry badge */}
          <div className="flex items-center gap-2 rounded-md border border-slate-800 bg-[#111827] px-2.5 py-1 font-mono-num text-[11px]">
            <span className="text-slate-400">{activePoint.label}:</span>
            <span className="font-semibold text-blue-400">{activePoint.leads} заяв.</span>
            <span className="text-slate-600">/</span>
            <span className="font-semibold text-[#06B6D4]">{activePoint.deals} сдел.</span>
            <span className="hidden text-slate-600 sm:inline">/</span>
            <span className="hidden text-slate-300 sm:inline">{activePoint.responseSec}с ответ</span>
          </div>
        </div>

        <div className="relative w-full">
          <svg
            viewBox={`0 0 ${CHART_W} ${CHART_H}`}
            className="h-auto w-full overflow-visible"
            role="img"
            aria-label="График заявок и закрытых сделок за выбранный период"
          >
            <defs>
              <linearGradient id="pfLeadsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.01" />
              </linearGradient>
              <linearGradient id="pfDealsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines */}
            {gridTicks.map((tick) => (
              <g key={tick.value}>
                <line
                  x1={PAD_LEFT}
                  y1={tick.y}
                  x2={CHART_W - PAD_RIGHT}
                  y2={tick.y}
                  stroke="rgba(148, 163, 184, 0.12)"
                  strokeDasharray="3 4"
                />
                <text
                  x={PAD_LEFT - 8}
                  y={tick.y + 3.5}
                  textAnchor="end"
                  className="fill-slate-500 font-mono-num text-[10px]"
                >
                  {tick.value}
                </text>
              </g>
            ))}

            {/* Active vertical guide */}
            <line
              x1={activeCoord.x}
              y1={PAD_TOP}
              x2={activeCoord.x}
              y2={baselineY}
              stroke="rgba(59, 130, 246, 0.35)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Area fills */}
            <path d={leadArea} fill="url(#pfLeadsGrad)" className="chart-path" />
            <path d={dealArea} fill="url(#pfDealsGrad)" className="chart-path" />

            {/* Curve lines */}
            <path
              d={leadPath}
              fill="none"
              stroke="#3B82F6"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="chart-path"
            />
            <path
              d={dealPath}
              fill="none"
              stroke="#06B6D4"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="chart-path"
            />

            {/* X-axis labels & interactive columns */}
            {dataset.points.map((pt, index) => {
              const lc = leadCoords[index];
              const dc = dealCoords[index];
              const isSelected = index === hoveredIdx;
              const hitW = plotW / dataset.points.length;

              return (
                <g
                  key={pt.label}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(index)}
                  onClick={() => setHoveredIdx(index)}
                >
                  <rect
                    x={lc.x - hitW / 2}
                    y={PAD_TOP}
                    width={hitW}
                    height={plotH + PAD_BOTTOM}
                    fill="transparent"
                  />
                  <circle
                    cx={lc.x}
                    cy={lc.y}
                    r={isSelected ? 5 : 3}
                    fill={isSelected ? '#FFFFFF' : '#3B82F6'}
                    stroke="#3B82F6"
                    strokeWidth={isSelected ? 2.5 : 1.5}
                    className="transition-all duration-200"
                  />
                  <circle
                    cx={dc.x}
                    cy={dc.y}
                    r={isSelected ? 4.5 : 2.5}
                    fill={isSelected ? '#FFFFFF' : '#06B6D4'}
                    stroke="#06B6D4"
                    strokeWidth={isSelected ? 2.5 : 1.5}
                    className="transition-all duration-200"
                  />
                  <text
                    x={lc.x}
                    y={CHART_H - 6}
                    textAnchor="middle"
                    className={`font-mono-num text-[10px] transition-colors ${
                      isSelected ? 'fill-white font-semibold' : 'fill-slate-500'
                    }`}
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}

            {/* Subtle halo on selected points */}
            <circle
              cx={activeCoord.x}
              cy={activeCoord.y}
              r="9"
              fill="rgba(59, 130, 246, 0.2)"
              className="pointer-events-none"
            />
            <circle
              cx={activeDealCoord.x}
              cy={activeDealCoord.y}
              r="8"
              fill="rgba(6, 182, 212, 0.2)"
              className="pointer-events-none"
            />
          </svg>
        </div>
      </div>

      {/* Routing Channels Breakdown */}
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {dataset.channels.map((channel) => (
          <div
            key={channel.name}
            className="flex flex-col justify-between rounded-lg border border-slate-800/80 bg-[#0D1424] px-3 py-2.5"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-200">{channel.name}</span>
              <span className="font-mono-num text-[11px] text-slate-400">{channel.count}</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] transition-all duration-500"
                style={{ width: `${channel.share}%` }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between font-mono-num text-[10px] text-slate-400">
              <span>Доля {channel.share}%</span>
              <span className="text-[#06B6D4]">{channel.latency}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Live Pipeline Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-[11px] text-slate-400">
        <div className="flex items-center gap-1.5">
          <GitBranch className="h-3.5 w-3.5 text-[#3B82F6]" />
          <span>Правило #04: Заявка &gt; 150 000 ₽ → Senior-менеджер + Telegram</span>
        </div>
        <div className="flex items-center gap-1 text-[#06B6D4] font-mono-num">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>0 потерь</span>
        </div>
      </div>
    </div>
  );
}
