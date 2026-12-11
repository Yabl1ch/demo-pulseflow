import { useMemo, useState } from 'react';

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
    subtitle: 'Оперативный срез текущей недели.',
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
    subtitle: 'Динамика заявок по пятидневкам.',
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
    subtitle: 'Рост обработки после запуска правил SLA.',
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
    <div className="pf-dash">
      <div className="pf-dash__head">
        <div>
          <span className="pf-dash__eyebrow">Мониторинг · Отдел продаж</span>
          <p className="pf-dash__subtitle">{dataset.subtitle}</p>
        </div>

        <div className="pf-tabs" role="tablist" aria-label="Период аналитики">
          {PERIOD_ORDER.map((key) => {
            const isActive = period === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setPeriod(key)}
                className={`pf-tabs__btn${isActive ? ' is-active' : ''}`}
              >
                {PERIOD_DATA[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="pf-dash__kpis">
        <div className="pf-kpi">
          <span className="pf-kpi__label">Средний ответ</span>
          <div className="pf-kpi__row">
            <span className="pf-kpi__value">{dataset.responseTime}</span>
            <span className="pf-kpi__delta pf-kpi__delta--cyan">{dataset.responseDelta}</span>
          </div>
        </div>

        <div className="pf-kpi">
          <span className="pf-kpi__label">Конверсия</span>
          <div className="pf-kpi__row">
            <span className="pf-kpi__value">{dataset.conversion}</span>
            <span className="pf-kpi__delta pf-kpi__delta--blue">{dataset.conversionDelta}</span>
          </div>
        </div>

        <div className="pf-kpi">
          <span className="pf-kpi__label">Обработано</span>
          <div className="pf-kpi__row">
            <span className="pf-kpi__value">{dataset.totalLeads}</span>
            <span className="pf-kpi__delta pf-kpi__delta--muted">{dataset.autoRate}</span>
          </div>
        </div>
      </div>

      <div className="pf-chart-box">
        <div className="pf-chart-box__bar">
          <div className="pf-legend">
            <span className="pf-legend__item">Входящие заявки</span>
            <span className="pf-legend__item pf-legend__item--cyan">Закрыто в сделку</span>
          </div>

          <div className="pf-telemetry">
            {activePoint.label}: <span className="pf-telemetry__blue">{activePoint.leads} заяв.</span> /{' '}
            <span className="pf-telemetry__cyan">{activePoint.deals} сдел.</span> / {activePoint.responseSec}с
          </div>
        </div>

        <svg
          viewBox={`0 0 ${CHART_W} ${CHART_H}`}
          className="pf-chart-svg"
          role="img"
          aria-label="График заявок и закрытых сделок за выбранный период"
        >
          <defs>
            <linearGradient id="pfLeadsFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="pfDealsFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {gridTicks.map((tick) => (
            <g key={tick.value}>
              <line
                x1={PAD_LEFT}
                y1={tick.y}
                x2={CHART_W - PAD_RIGHT}
                y2={tick.y}
                stroke="rgba(148, 163, 184, 0.14)"
                strokeDasharray="3 4"
              />
              <text x={PAD_LEFT - 8} y={tick.y + 3.5} textAnchor="end" className="pf-chart-tick">
                {tick.value}
              </text>
            </g>
          ))}

          <line
            x1={activeCoord.x}
            y1={PAD_TOP}
            x2={activeCoord.x}
            y2={baselineY}
            stroke="rgba(59, 130, 246, 0.4)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          <path d={leadArea} fill="url(#pfLeadsFill)" className="pf-chart-path" />
          <path d={dealArea} fill="url(#pfDealsFill)" className="pf-chart-path" />

          <path
            d={leadPath}
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pf-chart-path"
          />
          <path
            d={dealPath}
            fill="none"
            stroke="#06B6D4"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pf-chart-path"
          />

          {dataset.points.map((pt, index) => {
            const lc = leadCoords[index];
            const dc = dealCoords[index];
            const isSelected = index === hoveredIdx;
            const hitW = plotW / dataset.points.length;

            return (
              <g
                key={pt.label}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredIdx(index)}
                onClick={() => setHoveredIdx(index)}
              >
                <rect x={lc.x - hitW / 2} y={PAD_TOP} width={hitW} height={plotH + PAD_BOTTOM} fill="transparent" />
                <circle
                  cx={lc.x}
                  cy={lc.y}
                  r={isSelected ? 4.8 : 2.8}
                  fill={isSelected ? '#FFFFFF' : '#3B82F6'}
                  stroke="#3B82F6"
                  strokeWidth={isSelected ? 2.4 : 1.4}
                />
                <circle
                  cx={dc.x}
                  cy={dc.y}
                  r={isSelected ? 4.4 : 2.4}
                  fill={isSelected ? '#FFFFFF' : '#06B6D4'}
                  stroke="#06B6D4"
                  strokeWidth={isSelected ? 2.4 : 1.4}
                />
                <text
                  x={lc.x}
                  y={CHART_H - 6}
                  textAnchor="middle"
                  className={`pf-chart-axis${isSelected ? ' is-active' : ''}`}
                >
                  {pt.label}
                </text>
              </g>
            );
          })}

          <circle cx={activeCoord.x} cy={activeCoord.y} r="8" fill="rgba(59, 130, 246, 0.2)" pointerEvents="none" />
          <circle
            cx={activeDealCoord.x}
            cy={activeDealCoord.y}
            r="7"
            fill="rgba(6, 182, 212, 0.2)"
            pointerEvents="none"
          />
        </svg>
      </div>

      <div className="pf-channels">
        {dataset.channels.map((channel, idx) => (
          <div key={channel.name} className="pf-channel">
            <div className="pf-channel__top">
              <span>{channel.name}</span>
              <span className="pf-mono">{channel.count}</span>
            </div>
            <div className="pf-channel__track">
              <div
                className={`pf-channel__fill${idx === 1 ? ' pf-channel__fill--cyan' : ''}`}
                style={{ width: `${channel.share}%` }}
              />
            </div>
            <div className="pf-channel__meta">
              <span>Доля {channel.share}%</span>
              <span className="pf-channel__latency">{channel.latency}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="pf-dash__foot">
        <span>Правило #04: Заявка от 150 000 ₽ → старший менеджер и Telegram</span>
        <span className="pf-dash__ok">0 потерь</span>
      </div>
    </div>
  );
}
