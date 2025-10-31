import { CheckIcon } from "@heroicons/react/24/outline";

export default function AboutMissionVision() {
  return (
    <section className="py-24 sm:py-32 bg-white dark:bg-gray-950 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-base font-semibold leading-7 text-primary-600 dark:text-primary-400">
            Миссия и видение
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            Наша цель — развитие НПО
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl lg:max-w-none grid gap-16 sm:grid-cols-2">
          {/* === Миссия === */}
          <div className="flex flex-col bg-gray-50 dark:bg-gray-900/40 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center gap-x-3 mb-4">
              <CheckIcon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">Миссия</h3>
            </div>
            <p className="text-lg leading-7 text-gray-600 dark:text-gray-300">
              Содействовать развитию и эффективности НПО через консалтинг, образование, юридические,
              финансовые и цифровые услуги.
            </p>
          </div>

          <div className="flex flex-col bg-gray-50 dark:bg-gray-900/40 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center gap-x-3 mb-4">
              <CheckIcon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">Видение</h3>
            </div>
            <p className="text-lg leading-7 text-gray-600 dark:text-gray-300">
              Стать ведущим центром компетенций и инноваций для НПО Центральной Азии.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
