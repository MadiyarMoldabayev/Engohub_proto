import {
  AcademicCapIcon,
  CheckIcon,
  ClockIcon,
  UserGroupIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";

export default function TrainingsMentorship() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Менторство и трекинг
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Поддержка молодых НПО и волонтёров через персональное менторство и систематический
            трекинг развития
          </p>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2">
          <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-green-100 p-3 rounded-lg">
                <UserGroupIcon className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Менторство для молодых НПО</h3>
                <p className="text-sm text-gray-600">Программа поддержки новых организаций</p>
              </div>
            </div>

            {[
              ["Персональный ментор", "Назначение опытного ментора из сферы НПО"],
              ["Еженедельные встречи", "Регулярные консультации и обсуждение проблем"],
              ["Помощь с документацией", "Поддержка в регистрации, лицензировании, отчётности"],
              ["Поиск финансирования", "Помощь в поиске доноров и написании заявок"],
            ].map(([title, desc]) => (
              <div key={title} className="flex items-start gap-3 mb-4">
                <CheckIcon className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">{title}</h4>
                  <p className="text-sm text-gray-600">{desc}</p>
                </div>
              </div>
            ))}

            <div className="bg-green-50 rounded-lg p-4 mt-6 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <ClockIcon className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-green-800">
                  Продолжительность: 6–12 месяцев
                </span>
              </div>
              <div className="flex items-center gap-2">
                <UsersIcon className="h-5 w-5 text-green-600" />
                <span className="text-green-700">До 10 молодых НПО в год</span>
              </div>
            </div>

            <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium">
              Подать заявку на менторство
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-100 p-3 rounded-lg">
                <AcademicCapIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Трекинг молодых волонтёров</h3>
                <p className="text-sm text-gray-600">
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
                <CheckIcon className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">{title}</h4>
                  <p className="text-sm text-gray-600">{desc}</p>
                </div>
              </div>
            ))}

            <div className="bg-blue-50 rounded-lg p-4 mt-6 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <ClockIcon className="h-5 w-5 text-blue-600" />
                <span className="font-semibold text-blue-800">Продолжительность: 3–6 месяцев</span>
              </div>
              <div className="flex items-center gap-2">
                <UsersIcon className="h-5 w-5 text-blue-600" />
                <span className="text-blue-700">До 50 волонтёров в год</span>
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Зарегистрироваться в программе
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
