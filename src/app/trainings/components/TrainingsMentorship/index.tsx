import {
  AcademicCapIcon,
  CheckIcon,
  ClockIcon,
  UserGroupIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";

export default function TrainingsMentorship() {
  return (
    <section className="py-24 bg-white dark:bg-gray-950 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            Менторство и трекинг
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            Поддержка молодых НПО и волонтёров через персональное менторство и систематический
            трекинг развития
          </p>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary-100 dark:bg-green-900/30 p-3 rounded-lg">
                <UserGroupIcon className="h-8 w-8 text-primary-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  Менторство для молодых НПО
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Программа поддержки новых организаций
                </p>
              </div>
            </div>

            {[
              ["Персональный ментор", "Назначение опытного ментора из сферы НПО"],
              ["Еженедельные встречи", "Регулярные консультации и обсуждение проблем"],
              ["Помощь с документацией", "Поддержка в регистрации, лицензировании, отчётности"],
              ["Поиск финансирования", "Помощь в поиске доноров и написании заявок"],
            ].map(([title, desc]) => (
              <div key={title} className="flex items-start gap-3 mb-4">
                <CheckIcon className="h-5 w-5 text-primary-600 dark:text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{desc}</p>
                </div>
              </div>
            ))}

            <div className="bg-primary-50 dark:bg-green-900/20 rounded-lg p-4 mt-6 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <ClockIcon className="h-5 w-5 text-primary-600 dark:text-green-400" />
                <span className="font-semibold text-primary-800 dark:text-green-300">
                  Продолжительность: 6–12 месяцев
                </span>
              </div>
              <div className="flex items-center gap-2">
                <UsersIcon className="h-5 w-5 text-primary-600 dark:text-green-400" />
                <span className="text-primary-700 dark:text-green-300">
                  До 10 молодых НПО в год
                </span>
              </div>
            </div>

            <button className="w-full bg-primary-600 dark:bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-primary-700 dark:hover:bg-green-400 transition-colors font-medium">
              Подать заявку на менторство
            </button>
          </div>
          {/* <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-lg">
                <UserGroupIcon className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  Менторство для молодых НПО
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Программа поддержки новых организаций
                </p>
              </div>
            </div>

            {[
              ["Персональный ментор", "Назначение опытного ментора из сферы НПО"],
              ["Еженедельные встречи", "Регулярные консультации и обсуждение проблем"],
              ["Помощь с документацией", "Поддержка в регистрации, лицензировании, отчётности"],
              ["Поиск финансирования", "Помощь в поиске доноров и написании заявок"],
            ].map(([title, desc]) => (
              <div key={title} className="flex items-start gap-3 mb-4">
                <CheckIcon className="h-5 w-5 text-green-600 dark:text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{desc}</p>
                </div>
              </div>
            ))}

            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 mt-6 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <ClockIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
                <span className="font-semibold text-green-800 dark:text-green-300">
                  Продолжительность: 6–12 месяцев
                </span>
              </div>
              <div className="flex items-center gap-2">
                <UsersIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
                <span className="text-green-700 dark:text-green-300">До 10 молодых НПО в год</span>
              </div>
            </div>

            <button className="w-full bg-green-600 dark:bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-700 dark:hover:bg-green-400 transition-colors font-medium">
              Подать заявку на менторство
            </button>
          </div> */}
          {/* <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg">
                <AcademicCapIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  Трекинг молодых волонтёров
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Система развития и поддержки волонтёрского движения
                </p>
              </div>
            </div>

            {[
              ["Индивидуальный план развития", "Составление персональной траектории роста"],
              ["Ежемесячный мониторинг", "Отслеживание прогресса и достижений"],
              ["Обучающие модули", "Специализированные курсы для волонтёров"],
              ["Сертификация", "Выдача сертификатов о прохождении программ"],
            ].map(([title, desc]) => (
              <div key={title} className="flex items-start gap-3 mb-4">
                <CheckIcon className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{desc}</p>
                </div>
              </div>
            ))}

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mt-6 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <ClockIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span className="font-semibold text-blue-800 dark:text-blue-300">
                  Продолжительность: 3–6 месяцев
                </span>
              </div>
              <div className="flex items-center gap-2">
                <UsersIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span className="text-blue-700 dark:text-blue-300">До 50 волонтёров в год</span>
              </div>
            </div>

            <button className="w-full bg-blue-600 dark:bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-400 transition-colors font-medium">
              Зарегистрироваться в программе
            </button>
          </div> */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary-100 dark:bg-blue-900/30 p-3 rounded-lg">
                <AcademicCapIcon className="h-8 w-8 text-primary-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  Трекинг молодых волонтёров
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Система развития и поддержки волонтёрского движения
                </p>
              </div>
            </div>

            {[
              ["Индивидуальный план развития", "Составление персональной траектории роста"],
              ["Ежемесячный мониторинг", "Отслеживание прогресса и достижений"],
              ["Обучающие модули", "Специализированные курсы для волонтёров"],
              ["Сертификация", "Выдача сертификатов о прохождении программ"],
            ].map(([title, desc]) => (
              <div key={title} className="flex items-start gap-3 mb-4">
                <CheckIcon className="h-5 w-5 text-primary-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{desc}</p>
                </div>
              </div>
            ))}

            <div className="bg-primary-50 dark:bg-blue-900/20 rounded-lg p-4 mt-6 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <ClockIcon className="h-5 w-5 text-primary-600 dark:text-blue-400" />
                <span className="font-semibold text-primary-800 dark:text-blue-300">
                  Продолжительность: 3–6 месяцев
                </span>
              </div>
              <div className="flex items-center gap-2">
                <UsersIcon className="h-5 w-5 text-primary-600 dark:text-blue-400" />
                <span className="text-primary-700 dark:text-blue-300">До 50 волонтёров в год</span>
              </div>
            </div>

            <button className="w-full bg-primary-600 dark:bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-primary-700 dark:hover:bg-blue-400 transition-colors font-medium">
              Зарегистрироваться в программе
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
