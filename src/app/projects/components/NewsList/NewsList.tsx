import { DocumentTextIcon } from "@heroicons/react/24/outline";
import { type News } from "@/features/news";
import { formatDate, stripHTML } from "@/lib/utils/utils";

interface Props {
  news: News[];
}

export default function NewsList({ news }: Props) {
  return (
    <section className="bg-gray-50 dark:bg-gray-950 py-24 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            Новости и события
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            Последние новости о нашей деятельности и событиях в секторе НПО
          </p>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2">
          {news.map(n => (
            <div
              key={n.id}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-md hover:shadow-xl dark:hover:shadow-primary-900/20 transition-all overflow-hidden"
            >
              <div className="h-48 bg-gray-200 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                <DocumentTextIcon className="h-16 w-16 text-gray-400 dark:text-gray-500" />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 px-2 py-1 text-sm font-medium rounded-full">
                    {n.category}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {formatDate(n.date)}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3">
                  {n.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                  {stripHTML(n.content)}
                </p>

                <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm transition-colors">
                  Читать далее →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// {n.image ? (
//                   <img src={n.image} alt={n.title} className="object-cover w-full h-full" />
//                 ) : (
//                   <DocumentTextIcon className="h-16 w-16 text-gray-400 dark:text-gray-500" />
//                 )}
