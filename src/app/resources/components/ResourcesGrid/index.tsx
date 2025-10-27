import {
  DocumentTextIcon,
  ClipboardDocumentListIcon,
  BookOpenIcon,
  ChartBarIcon,
  CogIcon,
  PlayIcon,
} from "@heroicons/react/24/outline";
import type { Resource } from "@/features/resources";
import { formatFileSize } from "@/shared/utils";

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
      <div className="text-center py-12">
        <DocumentTextIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Материалы не найдены</h3>
        <p className="text-gray-600">Попробуйте изменить параметры поиска или фильтры</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {resources.map((r, index) => {
        const Icon = icons[index % icons.length];

        return (
          <div
            key={r.id}
            className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 ${
              r.featured ? "ring-2 ring-primary-200" : ""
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
                  <Icon className="h-8 w-8 text-primary-600" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-gray-100 text-gray-800 px-2 py-1 text-xs font-medium rounded-full">
                      {r.type}
                    </span>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 text-xs font-medium rounded-full">
                      {r.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{r.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{r.description}</p>

                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <span>
                      {r.format.toUpperCase()} • {formatFileSize(r.size)}
                    </span>
                    <span>⭐ {r.rating}</span>
                  </div>

                  <div className="flex items-center justify-end">
                    {/* <span className="text-sm text-gray-600">Скачано: {r.downloads} раз</span> */}
                    <a
                      href={r.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors text-sm"
                    >
                      Скачать
                    </a>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {r.tags.map((tag, i) => (
                      <span key={i} className="bg-gray-100 text-gray-700 px-2 py-1 text-xs rounded">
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
