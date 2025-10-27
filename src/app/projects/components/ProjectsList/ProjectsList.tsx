import { CurrencyDollarIcon } from "@heroicons/react/24/outline";
import { type Project } from "@/features/projects";

interface Props {
  projects: Project[];
}

const stasuses = ["В процессе", "Завершён"];

export default function ProjectsList({ projects }: Props) {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Текущие проекты
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Международные проекты по развитию потенциала НПО в регионе
          </p>
        </div>

        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(p => (
            <div
              key={p.id}
              className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-8"
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`px-3 py-1 text-sm font-medium rounded-full ${
                    p.status === 2 ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {stasuses[p.status - 1] ?? stasuses[0]}
                </span>
                <span className="text-sm text-gray-500">{p.duration}</span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">{p.title}</h3>
              <p className="text-sm text-primary-600 font-medium mb-3">Партнёр: {p.partner}</p>
              <p className="text-gray-600 mb-4">{p.description}</p>

              <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
                <CurrencyDollarIcon className="h-4 w-4" />
                Бюджет: {p.budget}
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Достижения:</h4>
                <ul className="space-y-1">
                  {p.results.map((res, i) => (
                    <li key={i} className="text-sm text-gray-600">
                      • {res}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
