import { type Publication } from "@/features/publications";
import { formatDate } from "@/shared/utils";

interface Props {
  publications: Publication[];
}

export default function PublicationsList({ publications }: Props) {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Публикации и аналитика
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Исследования, руководства и аналитические материалы по развитию НПО
          </p>
        </div>

        <div className="mt-16 space-y-6">
          {publications.map(publication => (
            <div
              key={publication.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-gray-100 text-gray-800 px-2 py-1 text-sm font-medium rounded-full">
                      {publication.type}
                    </span>
                    <span className="text-sm text-gray-500">
                      {formatDate(publication.createdAt, "month")}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{publication.title}</h3>
                  <p className="text-gray-600 mb-3">{publication.summary}</p>

                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-500">
                      Скачано: {publication.downloadCount} раз
                    </span>
                    <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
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
