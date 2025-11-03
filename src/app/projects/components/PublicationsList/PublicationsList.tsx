import { type Publication } from "@/features/publications";
import { formatDate } from "@/lib/utils/utils";

interface Props {
  publications: Publication[];
}

export default function PublicationsList({ publications }: Props) {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            Публикации и аналитика
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            Исследования, руководства и аналитические материалы по развитию НПО
          </p>
        </div>
        <div className="mt-16 space-y-6">
          {publications.map(publication => (
            <div
              key={publication.id}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-md hover:shadow-xl dark:hover:shadow-primary-900/20 transition-all p-6"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 px-2 py-1 text-sm font-medium rounded-full">
                      {publication.type}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {formatDate(publication.createdAt, "month")}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
                    {publication.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-3 line-clamp-3">
                    {publication.summary}
                  </p>

                  <div className="flex items-center gap-4">
                    {/* <span className="text-sm text-gray-500 dark:text-gray-400">
                      Скачано: {publication.downloadCount} раз
                    </span> */}
                    <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm transition-colors">
                      Скачать →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
