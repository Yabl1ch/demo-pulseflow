import { useState } from 'react';
import { Reveal } from './Reveal';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Сколько времени занимает подключение к нашей CRM?',
    answer: 'Базовая связка «формы сайта + Telegram + amoCRM или Битрикс24» запускается за один рабочий день.',
  },
  {
    question: 'Что происходит, если менеджер не увидел уведомление?',
    answer:
      'В каждом правиле задаётся контрольный таймер SLA — обычно от двух до пяти минут. Если назначенный сотрудник не нажал кнопку «Взять в работу» до истечения срока, карточка автоматически переходит следующему свободному коллеге по графику смен, а в журнале руководителя фиксируется просрочка без необходимости проверять сделки вручную.',
  },
  {
    question: 'Нужно ли переучивать отдел продаж?',
    answer: 'Нет. Менеджеры остаются в своей CRM и Telegram.',
  },
  {
    question: 'Где хранятся данные клиентов?',
    answer:
      'Все базы размещены в сертифицированном дата-центре в России по требованиям 152-ФЗ. Трафик шифруется по TLS 1.3, а права доступа внутри кабинета настраиваются по ролям: менеджер видит только свои сделки, руководитель — полную аналитику по сменам.',
  },
  {
    question: 'Можно ли подключить самописную внутреннюю систему?',
    answer: 'Да, через входящие вебхуки и открытый REST API.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="pf-faq-section">
      <div className="pf-container">
        <div className="pf-faq-grid">
          <Reveal>
            <span className="pf-kicker">Частые вопросы</span>
            <h2 className="pf-section-title">Ответы до запуска пилота</h2>
            <p className="pf-faq-intro">
              Технические и организационные детали, которые руководители отделов продаж уточняют перед первым созвоном.
            </p>
          </Reveal>

          <div className="pf-faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={item.question} delayMs={idx * 35}>
                  <div className={`pf-faq-item${isOpen ? ' is-open' : ''}`}>
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="pf-faq-item__trigger"
                    >
                      <span>{item.question}</span>
                      <span className="pf-faq-item__sign" aria-hidden="true" />
                    </button>

                    <div className="pf-accordion" data-open={isOpen}>
                      <div className="pf-accordion__inner">
                        <p className="pf-faq-item__answer">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
