import { BrandLogo } from './Navbar';
import { scrollToSection } from '../hooks/useLenis';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#070A11]">
      <div className="mx-auto max-w-[1360px] px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <BrandLogo />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              Сервис автоматизации входящих заявок, SLA-уведомлений и аналитики для малого и среднего бизнеса.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
            <button
              type="button"
              onClick={() => scrollToSection('#capabilities')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Возможности
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('#calculator')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Калькулятор
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('#pricing')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Тарифы
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('#faq')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Вопросы
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('#demo')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Запросить демо
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span>© 2026 PulseFlow</span>
            <span className="h-3 w-px bg-slate-800" aria-hidden="true" />
            <span className="rounded border border-slate-800 bg-[#111827] px-2 py-0.5 font-mono-num text-[11px] text-slate-300">
              Демо-проект
            </span>
          </div>
          <span className="font-mono-num text-[11px] text-slate-500">
            Интерфейс и данные на странице созданы для демонстрации возможностей веб-разработки
          </span>
        </div>
      </div>
    </footer>
  );
}
