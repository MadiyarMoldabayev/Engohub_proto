import Link from 'next/link'
import { 
  DocumentTextIcon, 
  ClipboardDocumentListIcon,
  BookOpenIcon,
  ChartBarIcon,
  CogIcon,
  PlayIcon
} from '@heroicons/react/24/outline'

const resources = [
  {
    name: 'Чек-лист финансового менеджмента НПО',
    description: 'Практическое руководство по организации финансового учёта в некоммерческих организациях.',
    icon: ClipboardDocumentListIcon,
    type: 'Чек-лист',
  },
  {
    name: 'Политика конфликтов интересов (шаблон)',
    description: 'Готовый шаблон для разработки политики управления конфликтами интересов.',
    icon: DocumentTextIcon,
    type: 'Шаблон',
  },
  {
    name: 'Руководство по грантовой отчётности',
    description: 'Подробное руководство по подготовке отчётов для доноров и грантодателей.',
    icon: BookOpenIcon,
    type: 'Руководство',
  },
  {
    name: 'Бюджет проекта: шаблон и инструкция',
    description: 'Готовая модель бюджетирования проектов с инструкцией по заполнению.',
    icon: ChartBarIcon,
    type: 'Шаблон',
  },
  {
    name: 'Настройка управленческой отчётности в Excel',
    description: 'Пошаговое руководство по созданию системы управленческого учёта.',
    icon: CogIcon,
    type: 'Руководство',
  },
  {
    name: 'Видео-разборы «красных флагов» в финансах НПО',
    description: 'Короткие видео с анализом типичных ошибок в финансовом управлении.',
    icon: PlayIcon,
    type: 'Видео',
  },
]

export default function ResourcesSection() {
  return (
    <div className="py-24 sm:py-32 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary-600">Ресурсы и обучение</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Библиотека знаний
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Практические статьи, шаблоны и чек-листы по финансам, управлению и комплаенсу. 
            Получайте бесплатные материалы и анонсы мастер-классов.
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {resources.map((resource) => (
              <div key={resource.name} className="card hover:shadow-xl transition-all duration-200">
                <div className="flex items-center gap-x-4 text-xs mb-4">
                  <span className="bg-primary-100 text-primary-600 px-2 py-1 rounded-full font-medium">
                    {resource.type}
                  </span>
                </div>
                <div className="flex items-center gap-x-3 mb-4">
                  <resource.icon className="h-6 w-6 flex-none text-primary-600" aria-hidden="true" />
                  <h3 className="text-lg font-semibold leading-7 text-gray-900">
                    {resource.name}
                  </h3>
                </div>
                <p className="text-base leading-7 text-gray-600 mb-4">
                  {resource.description}
                </p>
                <Link
                  href="/resources"
                  className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                >
                  Подробнее →
                </Link>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 flex justify-center">
          <Link
            href="/resources"
            className="btn-primary"
          >
            Перейти в библиотеку
          </Link>
        </div>
      </div>
    </div>
  )
}
