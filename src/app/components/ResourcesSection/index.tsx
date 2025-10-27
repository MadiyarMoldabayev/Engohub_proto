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
    <div className="py-24 sm:py-32 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary-600">Ресурсы и обучение</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Библиотека знаний
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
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
                  className="card hover:shadow-xl transition-all duration-200"
                >
                  <div className="flex items-center gap-x-4 text-xs mb-4">
                    <span className="bg-primary-100 text-primary-600 px-2 py-1 rounded-full font-medium">
                      {resource.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-x-3 mb-4">
                    <Icon className="h-6 w-6 flex-none text-primary-600" aria-hidden="true" />
                    <h3 className="text-lg font-semibold leading-7 text-gray-900">
                      {resource.title}
                    </h3>
                  </div>

                  <p className="text-base leading-7 text-gray-600 mb-4">{resource.description}</p>

                  <Link
                    href="/resources"
                    className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                  >
                    Подробнее →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <Link href="/resources" className="btn-primary">
            Перейти в библиотеку
          </Link>
        </div>
      </div>
    </div>
  );
}
