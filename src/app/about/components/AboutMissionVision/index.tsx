import { CheckIcon } from "@heroicons/react/24/outline";

export default function AboutMissionVision() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-base font-semibold leading-7 text-primary-600">Миссия и видение</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Наша цель — развитие НПО
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl lg:max-w-none grid gap-16 sm:grid-cols-2">
          <div className="flex flex-col">
            <div className="flex items-center gap-x-3 mb-4">
              <CheckIcon className="h-6 w-6 text-primary-600" />
              <h3 className="text-xl font-bold text-gray-900">Миссия</h3>
            </div>
            <p className="text-lg leading-7 text-gray-600">
              Содействовать развитию и эффективности НПО через консалтинг, образование, юридические,
              финансовые и цифровые услуги.
            </p>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-x-3 mb-4">
              <CheckIcon className="h-6 w-6 text-primary-600" />
              <h3 className="text-xl font-bold text-gray-900">Видение</h3>
            </div>
            <p className="text-lg leading-7 text-gray-600">
              Стать ведущим центром компетенций и инноваций для НПО Центральной Азии.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
