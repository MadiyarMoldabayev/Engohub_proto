import { AcademicCapIcon, CheckIcon, ClockIcon, UsersIcon } from "@heroicons/react/24/outline";
import { type Course, Levels } from "@/features/courses";

interface Props {
  courses: Course[];
}

export default function TrainingsCourses({ courses }: Props) {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            Курсы повышения квалификации
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            Глубокое погружение в профессиональные темы с практическими заданиями
          </p>
        </div>

        <div className="mt-16 grid gap-12 sm:grid-cols-2">
          {courses.map(c => (
            <div
              key={c.id}
              className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm hover:shadow-xl dark:hover:shadow-primary-700/30 transition-all duration-300 ${
                c.popular ? "ring-2 ring-primary-600 dark:ring-primary-400" : ""
              }`}
            >
              {c.popular && (
                <div className="bg-primary-600 dark:bg-primary-500 text-white px-4 py-2 rounded-t-lg text-center text-sm font-medium">
                  Популярный курс
                </div>
              )}

              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-3 py-1 text-sm font-medium rounded-full ${
                      c.level === "beginner"
                        ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300"
                        : c.level === "intermediate"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300"
                        : "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300"
                    }`}
                  >
                    {Levels[c.level]}
                  </span>
                  <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    {c.price.toLocaleString()} тг
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                  {c.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">{c.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-gray-600 dark:text-gray-300">
                  <div className="flex items-center gap-2">
                    <ClockIcon className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                    {c.duration}
                  </div>
                  <div className="flex items-center gap-2">
                    <UsersIcon className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                    {c.participants}
                  </div>
                  <div className="flex items-center gap-2">
                    <AcademicCapIcon className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                    {c.format}
                  </div>
                  <div>Следующий: {new Date(c.nextDate).toLocaleDateString()}</div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                    Программа включает:
                  </h4>
                  <ul className="space-y-2">
                    {c.features.map((f, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300"
                      >
                        <CheckIcon className="h-4 w-4 text-primary-600 dark:text-primary-400 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                    c.popular
                      ? "bg-primary-600 text-white hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-400"
                      : "bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  Записаться на курс
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
