import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Clock3, RotateCcw, Send, Shield } from 'lucide-react';
import { Reveal } from './Reveal';

interface DemoFormSectionProps {
  selectedPlan: string;
}

interface FormState {
  name: string;
  contact: string;
  company: string;
  plan: string;
  comment: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  company?: string;
}

const PLAN_OPTIONS = [
  'Бизнес (годовой -20%)',
  'Старт (годовой -20%)',
  'Команда (годовой -20%)',
  'Нужна помощь с выбором тарифа',
];

export function DemoFormSection({ selectedPlan }: DemoFormSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    contact: '',
    company: '',
    plan: selectedPlan || PLAN_OPTIONS[0],
    comment: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPlan) {
      setForm((prev) => ({ ...prev, plan: selectedPlan }));
      setSubmitted(false);
    }
  }, [selectedPlan]);

  const validate = (state: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (state.name.trim().length < 2) {
      nextErrors.name = 'Укажите имя (минимум 2 символа)';
    }

    const contactTrimmed = state.contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactTrimmed);
    const isTelegram = /^@[a-zA-Z0-9_]{4,}$/.test(contactTrimmed);
    const isPhone = /^[+\d][\d\s()-]{8,}$/.test(contactTrimmed);

    if (!contactTrimmed) {
      nextErrors.contact = 'Укажите email, Telegram (@username) или телефон';
    } else if (!isEmail && !isTelegram && !isPhone) {
      nextErrors.contact = 'Введите корректный email, @telegram или номер телефона';
    }

    if (state.company.trim().length < 2) {
      nextErrors.company = 'Укажите название компании или нишу';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm({
      name: '',
      contact: '',
      company: '',
      plan: selectedPlan || PLAN_OPTIONS[0],
      comment: '',
    });
    setErrors({});
  };

  return (
    <section id="demo" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <Reveal>
          <div className="arch-card relative overflow-hidden rounded-2xl p-6 sm:p-10 lg:p-12">
            <div
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#3B82F6]/14 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#06B6D4]/12 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left info */}
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-md border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono-num text-xs text-blue-300">
                  <Clock3 className="h-3.5 w-3.5" />
                  <span>Демо за 15 минут</span>
                </div>

                <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                  Покажем PulseFlow на сценарии вашей компании
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Без длинных презентаций: разберём ваши текущие источники заявок, настроим тестовое правило маршрутизации и откроем доступ на 14 дней.
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    {
                      step: '01',
                      title: 'Разбор источников за 15 минут',
                      desc: 'Смотрим, где теряются заявки и сколько минут уходит на ответ.',
                    },
                    {
                      step: '02',
                      title: 'Запуск пилота за 1 день',
                      desc: 'Подключаем сайт, Telegram и вашу CRM без остановки отдела.',
                    },
                    {
                      step: '03',
                      title: '14 дней теста без привязки карты',
                      desc: 'Оцениваете скорость обработки на живом потоке клиентов.',
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="flex items-start gap-3.5 rounded-xl border border-slate-800/80 bg-[#090D16]/75 p-4"
                    >
                      <span className="font-mono-num text-xs font-bold text-[#06B6D4]">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{item.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Form */}
              <div className="rounded-2xl border border-slate-800/90 bg-[#090D16]/95 p-6 sm:p-8 lg:col-span-7">
                {submitted ? (
                  <div className="flex flex-col items-start py-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/15 text-[#06B6D4]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-white">
                      Запрос на демо принят
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                      Спасибо, <span className="font-semibold text-white">{form.name}</span>. В рабочем проекте здесь сработала бы автоматическая отправка карточки в CRM и уведомление инженеру в Telegram за 12 секунд.
                    </p>

                    <div className="mt-6 w-full rounded-xl border border-slate-800 bg-[#111827] p-4 font-mono-num text-xs text-slate-300 space-y-2">
                      <div className="flex justify-between gap-4">
                        <span className="text-slate-500">Контакт:</span>
                        <span className="text-white">{form.contact}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-slate-500">Компания:</span>
                        <span className="text-white">{form.company}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-slate-500">Тариф / сценарий:</span>
                        <span className="text-[#06B6D4]">{form.plan}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#111827] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:text-white cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Отправить ещё одну заявку</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="demo-name" className="block text-xs font-semibold text-slate-200">
                          Ваше имя *
                        </label>
                        <input
                          id="demo-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="Алексей Соколов"
                          className={`mt-2 w-full rounded-xl border bg-[#111827] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-colors ${
                            errors.name
                              ? 'border-red-500/70 focus:ring-red-500/30'
                              : 'border-slate-800 focus:border-[#3B82F6] focus:ring-[#3B82F6]/25'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="demo-contact" className="block text-xs font-semibold text-slate-200">
                          Email, Telegram или телефон *
                        </label>
                        <input
                          id="demo-contact"
                          type="text"
                          value={form.contact}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, contact: e.target.value }));
                            if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                          }}
                          placeholder="@sokolov или mail@company.ru"
                          className={`mt-2 w-full rounded-xl border bg-[#111827] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-colors ${
                            errors.contact
                              ? 'border-red-500/70 focus:ring-red-500/30'
                              : 'border-slate-800 focus:border-[#3B82F6] focus:ring-[#3B82F6]/25'
                          }`}
                        />
                        {errors.contact && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.contact}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="demo-company" className="block text-xs font-semibold text-slate-200">
                          Компания или ниша *
                        </label>
                        <input
                          id="demo-company"
                          type="text"
                          value={form.company}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, company: e.target.value }));
                            if (errors.company) setErrors((prev) => ({ ...prev, company: undefined }));
                          }}
                          placeholder="Оптовые поставки / Студия"
                          className={`mt-2 w-full rounded-xl border bg-[#111827] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-colors ${
                            errors.company
                              ? 'border-red-500/70 focus:ring-red-500/30'
                              : 'border-slate-800 focus:border-[#3B82F6] focus:ring-[#3B82F6]/25'
                          }`}
                        />
                        {errors.company && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.company}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="demo-plan" className="block text-xs font-semibold text-slate-200">
                          Интересующий тариф
                        </label>
                        <select
                          id="demo-plan"
                          value={form.plan}
                          onChange={(e) => setForm((prev) => ({ ...prev, plan: e.target.value }))}
                          className="mt-2 w-full rounded-xl border border-slate-800 bg-[#111827] px-4 py-3 text-sm text-white focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/25"
                        >
                          {!PLAN_OPTIONS.includes(form.plan) && (
                            <option value={form.plan}>{form.plan}</option>
                          )}
                          {PLAN_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="demo-comment" className="block text-xs font-semibold text-slate-200">
                        Какие каналы хотите подключить (необязательно)
                      </label>
                      <textarea
                        id="demo-comment"
                        rows={3}
                        value={form.comment}
                        onChange={(e) => setForm((prev) => ({ ...prev, comment: e.target.value }))}
                        placeholder="Например: заявки с Tilda + бот в Telegram → Битрикс24, 8 менеджеров"
                        className="mt-2 w-full resize-none rounded-xl border border-slate-800 bg-[#111827] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/25"
                      />
                    </div>

                    <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(59,130,246,0.55)] transition-all duration-200 hover:bg-blue-500 active:scale-[0.99] cursor-pointer"
                      >
                        <span>Запросить демо</span>
                        <Send className="h-4 w-4" />
                      </button>

                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Shield className="h-4 w-4 shrink-0 text-[#06B6D4]" />
                        <span>Без спама и навязчивых звонков</span>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
