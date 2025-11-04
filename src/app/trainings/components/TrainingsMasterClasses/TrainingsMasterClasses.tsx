import { CheckIcon, ClockIcon, PlayIcon, UsersIcon } from "@heroicons/react/24/outline";
import { type MasterClass } from "@/features/masterClasses";

interface Props {
  masterСlasses: MasterClass[];
}

export default function TrainingsMasterClasses({ masterСlasses }: Props) {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            Бесплатные мастер-классы
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            Регулярные бесплатные вебинары по актуальным темам для НПО
          </p>
        </div>

        <div className="mt-16 grid gap-12 sm:grid-cols-2">
          {masterСlasses.map(m => (
            <div
              key={m.id}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm hover:shadow-xl dark:hover:shadow-primary-700/30 transition-all duration-300 p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <PlayIcon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                <span className="bg-primary-50 text-primary-600 dark:bg-gray-950 dark:text-primary-400 px-2 py-1 text-sm font-medium rounded-full">
                  Бесплатно
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">{m.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{m.description}</p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <ClockIcon className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                  {new Date(m.datetime).toLocaleString("ru-RU", {
                    dateStyle: "long",
                    timeStyle: "short",
                  })}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <ClockIcon className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                  Продолжительность: {m.duration}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <UsersIcon className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                  Ведущий: {m.instructor}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Темы:</h4>
                <ul className="space-y-1">
                  {m.topics.map((topic, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300"
                    >
                      <CheckIcon className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>

              <button className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400 transition-colors">
                Зарегистрироваться
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
