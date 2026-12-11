import { useState } from 'react';
import { HelpCircle, Plus } from 'lucide-react';
import { Reveal } from './Reveal';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Сколько времени занимает подключение к нашей CRM и сайту?',
    answer:
      'Базовая связка «формы сайта + Telegram + amoCRM или Битрикс24» запускается за 1 рабочий день. Для стандартных интеграций код не нужен: подключаете аккаунт через OAuth и задаёте правила распределения.',
  },
  {
    question: 'Что произойдёт, если менеджер не увидел уведомление о новой заявке?',
    answer:
      'В каждом правиле задаётся таймер SLA, например 3 или 5 минут. Если сотрудник не нажал «Взять в работу», заявка автоматически переходит свободному коллеге, а руководитель получает короткую отметку в отчёте.',
  },
  {
    question: 'Нужно ли менять текущие процессы отдела продаж?',
    answer:
      'Нет. Менеджеры продолжают работать в привычной CRM и Telegram. PulseFlow берёт на себя рутинную прослойку: ловит заявки, проверяет дубли, назначает ответственного и собирает метрики скорости реакции.',
  },
  {
    question: 'Как защищены персональные данные клиентов?',
    answer:
      'Серверы находятся в сертифицированном дата-центре в РФ в соответствии с требованиями 152-ФЗ. Все соединения шифруются по TLS 1.3, а права доступа внутри аккаунта разделяются по ролям.',
  },
  {
    question: 'Можно ли протестировать сервис до оплаты?',
    answer:
      'Да, после короткого демо мы открываем 14 дней полного доступа на тарифе «Бизнес». Поможем настроить первый сценарий на ваших реальных лидах, чтобы вы сразу увидели эффект в цифрах.',
  },
  {
    question: 'Подходит ли PulseFlow, если у нас нестандартная самописная CRM?',
    answer:
      'Да. Любую внутреннюю систему можно подключить через входящие и исходящие вебхуки или REST API с подробной документацией и примерами запросов.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-[#111827] px-3 py-1 font-mono-num text-xs text-[#3B82F6]">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Частые вопросы</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Ответы до старта внедрения
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Собрали технические и организационные детали, которые чаще всего уточняют руководители отделов продаж и операционные директора.
            </p>
          </Reveal>

          <div className="space-y-3 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={item.question} delayMs={idx * 40}>
                  <div
                    className={`rounded-xl border transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#3B82F6]/45 bg-[#111827]'
                        : 'border-slate-800/90 bg-[#111827]/70 hover:border-slate-700'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer"
                    >
                      <span className="font-display text-base font-semibold text-white">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 border-[#3B82F6]/50 bg-[#3B82F6]/15 text-[#3B82F6]'
                            : 'border-slate-800 bg-[#090D16] text-slate-400'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <div className="accordion-content" data-open={isOpen}>
                      <div className="accordion-inner">
                        <p className="px-5 pb-5 text-sm leading-relaxed text-slate-300 sm:px-6 sm:pb-6">
                          {item.answer}
                        </p>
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
