import Link from "next/link";
import { CheckIcon } from "@heroicons/react/24/outline";

const keyDirections = [
  {
    name: "Консалтинг",
    description: "Экспертное сопровождение по финансам, управлению и стратегии развития НПО.",
  },
  {
    name: "Образование",
    description: "Обучение команд НПО современным методам финансового управления и отчётности.",
  },
  {
    name: "Менторство",
    description: "Персональное наставничество для молодых НПО и трекинг развития волонтёров.",
  },
  {
    name: "Юридическое сопровождение",
    description: "Помощь в правовых вопросах, разработка политик и процедур.",
  },
  {
    name: "Цифровизация",
    description: "Внедрение современных IT-решений для автоматизации процессов НПО.",
  },
  {
    name: "Международные проекты",
    description: "Сопровождение международных грантов и проектов с донорами.",
  },
];

export default function AboutSection() {
  return (
    <section className="py-24 sm:py-32 bg-primary-100 dark:bg-gray-900 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0 text-center lg:text-left">
          <h2 className="text-base font-semibold leading-7 text-primary-600 dark:text-primary-400">
            О нас
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            Коротко о нас
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-700 dark:text-gray-300">
            SEN Group — общественный фонд из Астаны. Мы объединяем экспертизу в финансах, праве и
            управлении, обучаем командам и цифровизируем процессы НПО. Наша цель — повысить
            результативность и доверие к сектору.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <h3 className="text-2xl font-bold text-center mb-12 text-gray-900 dark:text-gray-100">
            Ключевые направления
          </h3>

          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {keyDirections.map(direction => (
              <div
                key={direction.name}
                className="flex flex-col text-center bg-primary-50 dark:bg-gray-800/40 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <dt className="flex items-center justify-center gap-x-3 text-base font-semibold leading-7 text-gray-900 dark:text-gray-100 mb-4">
                  <CheckIcon
                    className="h-5 w-5 flex-none text-primary-600 dark:text-primary-400"
                    aria-hidden="true"
                  />
                  {direction.name}
                </dt>
                <dd className="flex flex-auto flex-col text-base leading-7 text-gray-700 dark:text-gray-300">
                  <p className="flex-auto">{direction.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/about"
            className="btn-primary dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700 dark:hover:bg-gray-700"
          >
            Подробнее о нас
          </Link>
        </div>
      </div>
    </section>
  );
}
