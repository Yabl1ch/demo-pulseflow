import { Reveal } from './Reveal';

const WORKFLOW_SPECS = [
  {
    title: 'Склейка дублей и обогащение карточки',
    metric: '0.8 сек',
    text: 'Если клиент оставил форму на сайте и сразу написал в Telegram, система объединяет оба обращения в одну сделку и подтягивает историю прошлых заказов.',
  },
  {
    title: 'Эскалация по таймеру SLA',
    metric: '3 мин',
    text: 'Менеджер не нажал «Взять в работу» вовремя — заявка уходит свободному коллеге.',
  },
  {
    title: 'Ежедневная сводка руководителю',
    metric: '09:00',
    text: 'Каждое утро в личку приходит короткая таблица: сколько заявок поступило вчера, каково медианное время первого касания по каждому менеджеру и на каком этапе воронки чаще всего зависают переговоры.',
  },
];

const CONNECTORS = ['amoCRM', 'Битрикс24', 'Telegram Bot API', 'Tilda / Webhooks', 'МойСклад', 'REST API'];

export function CapabilitiesSection() {
  return (
    <section id="case" className="pf-case-section">
      <div className="pf-container">
        <Reveal>
          <span className="pf-kicker">Практика внедрения</span>
          <h2 className="pf-section-title">Как отдел продаж переходит на автомаршрутизацию за один день</h2>
        </Reveal>

        <div className="pf-case-grid">
          {/* Left large editorial column with real documentary photograph */}
          <Reveal delayMs={40}>
            <div>
              <figure className="pf-photo-frame">
                <img
                  src="./images/team-workflow.jpg"
                  alt="Разбор схемы маршрутизации заявок командой внедрения в офисе"
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="pf-photo-frame__img"
                />
                <figcaption className="pf-photo-frame__caption">
                  <span>Проектирование правил распределения и SLA на первом рабочем созвоне</span>
                  <span className="pf-photo-frame__tag">День 01 · Пилот</span>
                </figcaption>
              </figure>

              <article className="pf-card pf-editorial-story">
                <h3 className="pf-editorial-story__title">
                  Кейс: оптовые поставки оборудования, 11 менеджеров в смене
                </h3>
                <p className="pf-editorial-story__body">
                  До подключения PulseFlow заявки с сайта падали в общий почтовый ящик и разбирались вручную каждые два часа. Часть горячих запросов из мессенджеров терялась в личных переписках, а руководитель узнавал о просрочках только в конце недели на планерке. После переноса маршрутизации на автоматические правила среднее время первого ответа упало с 47 минут до 14 секунд, а доля обработанных в день обращения заявок выросла до 98%.
                </p>

                <div className="pf-editorial-subgrid">
                  <div className="pf-subblock">
                    <h4>Сбор без ручного копирования</h4>
                    <p>Формы сайта, Telegram и вебхуки сходятся в один поток.</p>
                  </div>
                  <div className="pf-subblock">
                    <h4>Дисциплина без микроменеджмента</h4>
                    <p>Система сама напоминает о просрочке и переводит лид при занятости сотрудника.</p>
                  </div>
                </div>
              </article>
            </div>
          </Reveal>

          {/* Right asymmetric stack with numbered specs + second real desk photo + connectors */}
          <Reveal delayMs={90}>
            <div className="pf-spec-stack">
              <div className="pf-card pf-spec-list">
                <h3 className="pf-spec-list__heading">Что работает под капотом</h3>
                {WORKFLOW_SPECS.map((spec) => (
                  <div key={spec.title} className="pf-spec-item">
                    <div className="pf-spec-item__head">
                      <h4>{spec.title}</h4>
                      <span className="pf-spec-item__metric">{spec.metric}</span>
                    </div>
                    <p>{spec.text}</p>
                  </div>
                ))}
              </div>

              <figure className="pf-photo-frame">
                <img
                  src="./images/ops-desk.jpg"
                  alt="Рабочее место руководителя отдела с открытым отчётом аналитики на ноутбуке"
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="pf-photo-frame__img pf-photo-frame__img--wide"
                />
                <figcaption className="pf-photo-frame__caption">
                  <span>Утренняя сводка руководителя без выгрузок в Excel</span>
                  <span className="pf-photo-frame__tag">Отчётность</span>
                </figcaption>
              </figure>

              <div className="pf-card pf-connectors">
                <h4>Готовые коннекторы из коробки</h4>
                <p className="pf-connectors__lead">Подключение через OAuth и вебхуки без программиста.</p>
                <div className="pf-connectors__tags">
                  {CONNECTORS.map((item) => (
                    <span key={item} className="pf-connector-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
