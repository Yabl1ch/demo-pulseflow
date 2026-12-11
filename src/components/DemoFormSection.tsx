import { useEffect, useState, type FormEvent } from 'react';
import { Reveal } from './Reveal';
import { ArrowRightMark } from './Icons';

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
  'Помочь с выбором тарифа',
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
      nextErrors.contact = 'Укажите почту, @telegram или телефон';
    } else if (!isEmail && !isTelegram && !isPhone) {
      nextErrors.contact = 'Проверьте формат: почта, @telegram или номер';
    }

    if (state.company.trim().length < 2) {
      nextErrors.company = 'Укажите компанию или сферу работы';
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
    <section id="demo" className="pf-demo-section">
      <div className="pf-container">
        <Reveal>
          <div className="pf-card pf-demo-shell">
            <div>
              <span className="pf-kicker">Демо за 15 минут</span>
              <h2 className="pf-section-title">Покажем работу на ваших источниках заявок</h2>
              <p className="pf-faq-intro">
                Короткий созвон с инженером вместо длинной презентации.
              </p>

              <div className="pf-demo-steps">
                <div className="pf-demo-step">
                  <span className="pf-demo-step__num">01</span>
                  <div>
                    <h4>Аудит текущей воронки</h4>
                    <p>Смотрим, где теряются заявки.</p>
                  </div>
                </div>
                <div className="pf-demo-step">
                  <span className="pf-demo-step__num">02</span>
                  <div>
                    <h4>Настройка пилота за один день</h4>
                    <p>Подключаем сайт, Telegram и вашу CRM без остановки работы менеджеров.</p>
                  </div>
                </div>
                <div className="pf-demo-step">
                  <span className="pf-demo-step__num">03</span>
                  <div>
                    <h4>14 дней на живом потоке</h4>
                    <p>Оцениваете реальную скорость реакции отдела до оплаты подписки.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pf-form-box">
              {submitted ? (
                <div className="pf-success-box">
                  <span className="pf-success-box__badge">Заявка зафиксирована</span>
                  <h3>Запрос на демо принят</h3>
                  <p className="pf-success-box__text">
                    Спасибо, {form.name}. В боевой системе здесь сработала бы автоматическая передача карточки в CRM и мгновенное уведомление ответственному инженеру в Telegram.
                  </p>

                  <div className="pf-success-summary">
                    <div className="pf-success-summary__row">
                      <span className="pf-success-summary__key">Контакт</span>
                      <span>{form.contact}</span>
                    </div>
                    <div className="pf-success-summary__row">
                      <span className="pf-success-summary__key">Компания</span>
                      <span>{form.company}</span>
                    </div>
                    <div className="pf-success-summary__row">
                      <span className="pf-success-summary__key">Тариф</span>
                      <span>{form.plan}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="pf-btn-secondary"
                    style={{ marginTop: 20 }}
                  >
                    Отправить ещё одну заявку
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="pf-form-grid">
                    <div className="pf-field">
                      <label htmlFor="demo-name" className="pf-field__label">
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
                        placeholder="Дмитрий Воронов"
                        className={`pf-input${errors.name ? ' pf-input--error' : ''}`}
                      />
                      {errors.name && <p className="pf-error-msg">{errors.name}</p>}
                    </div>

                    <div className="pf-field">
                      <label htmlFor="demo-contact" className="pf-field__label">
                        Почта, Telegram или телефон *
                      </label>
                      <input
                        id="demo-contact"
                        type="text"
                        value={form.contact}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, contact: e.target.value }));
                          if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                        }}
                        placeholder="@dvoronov или voronov@sklad-ural.ru"
                        className={`pf-input${errors.contact ? ' pf-input--error' : ''}`}
                      />
                      {errors.contact && <p className="pf-error-msg">{errors.contact}</p>}
                    </div>
                  </div>

                  <div className="pf-form-grid pf-field--full">
                    <div className="pf-field">
                      <label htmlFor="demo-company" className="pf-field__label">
                        Компания или сфера *
                      </label>
                      <input
                        id="demo-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, company: e.target.value }));
                          if (errors.company) setErrors((prev) => ({ ...prev, company: undefined }));
                        }}
                        placeholder="УралСклад / Оптовые поставки"
                        className={`pf-input${errors.company ? ' pf-input--error' : ''}`}
                      />
                      {errors.company && <p className="pf-error-msg">{errors.company}</p>}
                    </div>

                    <div className="pf-field">
                      <label htmlFor="demo-plan" className="pf-field__label">
                        Тариф
                      </label>
                      <select
                        id="demo-plan"
                        value={form.plan}
                        onChange={(e) => setForm((prev) => ({ ...prev, plan: e.target.value }))}
                        className="pf-input"
                      >
                        {!PLAN_OPTIONS.includes(form.plan) && <option value={form.plan}>{form.plan}</option>}
                        {PLAN_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pf-field pf-field--full">
                    <label htmlFor="demo-comment" className="pf-field__label">
                      Какие каналы нужно связать (необязательно)
                    </label>
                    <textarea
                      id="demo-comment"
                      rows={3}
                      value={form.comment}
                      onChange={(e) => setForm((prev) => ({ ...prev, comment: e.target.value }))}
                      placeholder="Например: заявки с сайта + Telegram-бот в Битрикс24, 9 менеджеров"
                      className="pf-input pf-textarea"
                    />
                  </div>

                  <div className="pf-form-foot">
                    <button type="submit" className="pf-btn-primary">
                      <span>Запросить демо</span>
                      <ArrowRightMark />
                    </button>
                    <p className="pf-form-note">Ответим в Telegram или почту без холодных звонков.</p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
