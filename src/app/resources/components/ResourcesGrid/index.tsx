import {
  DocumentTextIcon,
  ClipboardDocumentListIcon,
  BookOpenIcon,
  ChartBarIcon,
  CogIcon,
  PlayIcon,
} from "@heroicons/react/24/outline";
import type { Resource } from "@/features/resources";
import { formatFileSize } from "@/lib/utils/utils";

const icons = [
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  BookOpenIcon,
  ChartBarIcon,
  CogIcon,
  PlayIcon,
];

export default function ResourcesGrid({ resources }: { resources: Resource[] }) {
  if (!resources.length) {
    return (
      <div className="text-center py-12 transition-colors duration-500">
        <DocumentTextIcon className="h-16 w-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
          Материалы не найдены
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Попробуйте изменить параметры поиска или фильтры
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 transition-colors duration-500">
      {resources.map((r, index) => {
        const Icon = icons[index % icons.length];

        return (
          <div
            key={r.id}
            className={`bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 
                        rounded-lg shadow-md hover:shadow-lg dark:hover:shadow-primary-900/20 
                        transition-all duration-300 ${
                          r.featured ? "ring-2 ring-primary-200 dark:ring-primary-700" : ""
                        }`}
          >
            {r.featured && (
              <div className="bg-primary-600 text-white px-3 py-1 text-xs font-medium text-center rounded-t-lg">
                Рекомендуемый
              </div>
            )}

            <div className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <Icon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 px-2 py-1 text-xs font-medium rounded-full">
                      {r.type}
                    </span>
                    <span className="bg-primary-50 text-primary-600 dark:bg-gray-950 dark:text-primary-400 px-2 py-1 text-xs font-medium rounded-full">
                      {r.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
                    {r.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{r.description}</p>

                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-4">
                    <span>
                      {r.format.toUpperCase()}• {formatFileSize(r.size)}
                    </span>
                    <span>⭐ {r.rating}</span>
                  </div>

                  <div className="flex items-center justify-end">
                    <a
                      href={r.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary-600 text-white px-4 py-2 rounded-md 
                                 hover:bg-primary-700 dark:hover:bg-primary-500 
                                 transition-colors text-sm font-medium"
                    >
                      Скачать
                    </a>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {r.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 
                                   px-2 py-1 text-xs rounded transition-colors"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
