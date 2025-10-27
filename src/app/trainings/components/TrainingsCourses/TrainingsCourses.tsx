import { AcademicCapIcon, CheckIcon, ClockIcon, UsersIcon } from "@heroicons/react/24/outline";
import { type Course, Levels } from "@/features/courses";

interface Props {
  courses: Course[];
}

export default function TrainingsCourses({ courses }: Props) {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Курсы повышения квалификации
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Глубокое погружение в профессиональные темы с практическими заданиями
          </p>
        </div>

        <div className="mt-16 grid gap-12 sm:grid-cols-2">
          {courses.map(c => (
            <div
              key={c.id}
              className={`bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ${
                c.popular ? "ring-2 ring-primary-600" : ""
              }`}
            >
              {c.popular && (
                <div className="bg-primary-600 text-white px-4 py-2 rounded-t-lg text-center text-sm font-medium">
                  Популярный курс
                </div>
              )}

              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-3 py-1 text-sm font-medium rounded-full ${
                      c.level === "beginner"
                        ? "bg-green-100 text-green-800"
                        : c.level === "intermediate"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {Levels[c.level]}
                  </span>
                  <span className="text-2xl font-bold text-primary-600">
                    {c.price.toLocaleString()} тг
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">{c.title}</h3>
                <p className="text-gray-600 mb-6">{c.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <ClockIcon className="h-4 w-4" />
                    {c.duration}
                  </div>
                  <div className="flex items-center gap-2">
                    <UsersIcon className="h-4 w-4" />
                    {c.participants}
                  </div>
                  <div className="flex items-center gap-2">
                    <AcademicCapIcon className="h-4 w-4" />
                    {c.format}
                  </div>
                  <div>Следующий: {new Date(c.nextDate).toLocaleDateString()}</div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Программа включает:</h4>
                  <ul className="space-y-2">
                    {c.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckIcon className="h-4 w-4 text-primary-600 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                    c.popular
                      ? "bg-primary-600 text-white hover:bg-primary-700"
                      : "bg-gray-200 text-gray-900 hover:bg-gray-300"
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
