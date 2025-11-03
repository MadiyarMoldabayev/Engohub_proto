import {
  UserGroupIcon,
  CogIcon,
  CurrencyDollarIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";

const advantages = [
  {
    name: "Эксперты с опытом НПО и бизнеса",
    description:
      "Наша команда имеет многолетний опыт работы как в некоммерческом секторе, так и в бизнесе.",
    icon: UserGroupIcon,
  },
  {
    name: "Полный спектр услуг «под ключ»",
    description: "От финансового учёта до цифровизации — мы покрываем все аспекты работы НПО.",
    icon: CogIcon,
  },
  {
    name: "Доступные пакеты",
    description: "Гибкая система тарифов позволяет выбрать оптимальное решение для любой НПО.",
    icon: CurrencyDollarIcon,
  },
  {
    name: "Русский/Казахский/Английский",
    description: "Работаем на трёх языках для максимального удобства наших клиентов.",
    icon: GlobeAltIcon,
  },
];

export default function WhyUsSection() {
  return (
    <section className="py-24 sm:py-32 bg-primary-100 dark:bg-gray-900 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary-600 dark:text-primary-400">
            Почему мы
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            Наши преимущества
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-700 dark:text-gray-300">
            Мы создаём ценность для НПО через глубокую экспертизу, комплексный подход и понимание
            специфики работы в Центральной Азии.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {advantages.map(advantage => (
              <div
                key={advantage.name}
                className="flex flex-col bg-primary-50 dark:bg-gray-800/40 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900 dark:text-gray-100">
                  <advantage.icon
                    className="h-5 w-5 flex-none text-primary-600 dark:text-primary-400"
                    aria-hidden="true"
                  />
                  {advantage.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-700 dark:text-gray-300">
                  <p className="flex-auto">{advantage.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
