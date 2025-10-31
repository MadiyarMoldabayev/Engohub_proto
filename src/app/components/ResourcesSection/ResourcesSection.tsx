import Link from "next/link";
import {
  DocumentTextIcon,
  ClipboardDocumentListIcon,
  BookOpenIcon,
  ChartBarIcon,
  CogIcon,
  PlayIcon,
} from "@heroicons/react/24/outline";
import { Resource } from "@/features/resources";

const icons = [
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  BookOpenIcon,
  ChartBarIcon,
  CogIcon,
  PlayIcon,
];

interface Props {
  resources: Resource[];
}

export default function ResourcesSection({ resources }: Props) {
  return (
    <section className="py-24 sm:py-32 bg-gray-50 dark:bg-gray-950 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary-600 dark:text-primary-400">
            Ресурсы и обучение
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            Библиотека знаний
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            Практические статьи, шаблоны и чек-листы по финансам, управлению и комплаенсу. Получайте
            бесплатные материалы и анонсы мастер-классов.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {resources.slice(0, 6).map((resource, index) => {
              const Icon = icons[index % icons.length];
              return (
                <div
                  key={resource.title}
                  className="card bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-xl dark:hover:shadow-primary-700/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-x-4 text-xs mb-4">
                    <span className="bg-primary-100 text-primary-600 dark:bg-gray-950 dark:text-primary-400 px-2 py-1 rounded-full font-medium">
                      {resource.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-x-3 mb-4">
                    <Icon
                      className="h-6 w-6 flex-none text-primary-600 dark:text-primary-400"
                      aria-hidden="true"
                    />
                    <h3 className="text-lg font-semibold leading-7 text-gray-900 dark:text-gray-100">
                      {resource.title}
                    </h3>
                  </div>

                  <p className="text-base leading-7 text-gray-600 dark:text-gray-300 mb-4">
                    {resource.description}
                  </p>

                  <Link
                    href="/resources"
                    className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm transition-colors duration-200"
                  >
                    Подробнее →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/resources"
            className="btn-primary dark:bg-primary-500 dark:hover:bg-primary-400"
          >
            Перейти в библиотеку
          </Link>
        </div>
      </div>
    </section>
  );
}
