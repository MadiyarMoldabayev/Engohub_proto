import { Metadata } from 'next'
import { CalendarIcon, UserGroupIcon, CurrencyDollarIcon, DocumentTextIcon } from '@heroicons/react/24/outline'

export const metadata: Metadata = {
  title: 'Проекты и новости - NGO Consult Hub',
  description: 'Актуальные проекты, новости и публикации о развитии НПО в Казахстане и Центральной Азии.',
}

const currentProjects = [
  {
    title: 'Цифровизация финансового учёта НПО',
    partner: 'UNDP Kazakhstan',
    duration: '2024-2025',
    budget: '150 000 USD',
    description: 'Внедрение цифровых решений для автоматизации финансового учёта в 20 НПО Казахстана',
    results: [
      '20 НПО получили доступ к цифровым инструментам',
      'Снижение времени на отчётность на 60%',
      'Повышение точности финансовых данных',
      'Обучение 50+ специалистов НПО'
    ],
    status: 'В процессе',
  },
  {
    title: 'Повышение прозрачности НПО',
    partner: 'Европейский Союз',
    duration: '2023-2025',
    budget: '200 000 EUR',
    description: 'Разработка стандартов прозрачности и подотчётности для НПО Центральной Азии',
    results: [
      'Создан стандарт прозрачности для НПО',
      'Обучено 100+ организаций',
      'Разработаны инструменты мониторинга',
      'Публичный рейтинг прозрачности НПО'
    ],
    status: 'Завершён',
  },
  {
    title: 'Финансовая устойчивость НПО',
    partner: 'USAID',
    duration: '2024-2026',
    budget: '300 000 USD',
    description: 'Развитие финансовой устойчивости некоммерческих организаций через диверсификацию источников финансирования',
    results: [
      'Разработаны стратегии устойчивости',
      'Поддержано 30 НПО',
      'Привлечено 2M USD дополнительного финансирования',
      'Создана сеть доноров'
    ],
    status: 'В процессе',
  },
]

const news = [
  {
    title: 'Новый курс "Финансовый менеджмент НПО" теперь доступен онлайн',
    date: '15 января 2025',
    category: 'Образование',
    summary: 'Мы запустили онлайн-версию популярного курса по финансовому менеджменту для НПО.',
    image: '/news/course-launch.jpg',
  },
  {
    title: 'Партнёрство с UNDP: цифровизация НПО Казахстана',
    date: '10 января 2025',
    category: 'Партнёрство',
    summary: 'Подписан меморандум о сотрудничестве с UNDP для цифровизации НПО.',
    image: '/news/undp-partnership.jpg',
  },
  {
    title: 'Мастер-класс "Подготовка к аудиту" - 1 февраля',
    date: '8 января 2025',
    category: 'События',
    summary: 'Регистрация на бесплатный мастер-класс по подготовке к аудиту открыта.',
    image: '/news/audit-masterclass.jpg',
  },
  {
    title: 'Новые шаблоны документов в библиотеке ресурсов',
    date: '5 января 2025',
    category: 'Ресурсы',
    summary: 'Добавлены новые шаблоны политик и процедур для НПО.',
    image: '/news/new-templates.jpg',
  },
]

const publications = [
  {
    title: 'Бюджетирование НПО: практическое руководство',
    type: 'Руководство',
    date: 'Декабрь 2024',
    summary: 'Подробное руководство по планированию и управлению бюджетом в НПО.',
    downloadCount: '245',
  },
  {
    title: 'Внутренний контроль в некоммерческих организациях',
    type: 'Аналитика',
    date: 'Ноябрь 2024',
    summary: 'Анализ систем внутреннего контроля и рекомендации по их улучшению.',
    downloadCount: '189',
  },
  {
    title: 'Комплаенс НПО: требования и практика',
    type: 'Исследование',
    date: 'Октябрь 2024',
    summary: 'Исследование соблюдения требований законодательства НПО Казахстана.',
    downloadCount: '156',
  },
  {
    title: 'Шаблоны финансовой отчётности',
    type: 'Шаблоны',
    date: 'Сентябрь 2024',
    summary: 'Готовые шаблоны для ведения финансовой отчётности НПО.',
    downloadCount: '312',
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Проекты и новости
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-100 max-w-3xl mx-auto">
              Актуальные проекты, новости и публикации о развитии НПО в Казахстане 
              и Центральной Азии.
            </p>
          </div>
        </div>
      </div>

      {/* Current Projects */}
      <div className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Текущие проекты
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Международные проекты по развитию потенциала НПО в регионе
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {currentProjects.map((project) => (
                <div key={project.title} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                      project.status === 'Завершён' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {project.status}
                    </span>
                    <span className="text-sm text-gray-500">{project.duration}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-sm text-primary-600 font-medium mb-3">Партнёр: {project.partner}</p>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  
                  <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
                    <CurrencyDollarIcon className="h-4 w-4" />
                    Бюджет: {project.budget}
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Достижения:</h4>
                    <ul className="space-y-1">
                      {project.results.map((result, index) => (
                        <li key={index} className="text-sm text-gray-600">• {result}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* News */}
      <div className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Новости и события
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Последние новости о нашей деятельности и важных событиях в секторе НПО
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
              {news.map((article) => (
                <div key={article.title} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="h-48 bg-gray-200 flex items-center justify-center">
                    <DocumentTextIcon className="h-16 w-16 text-gray-400" />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="bg-primary-100 text-primary-800 px-2 py-1 text-sm font-medium rounded-full">
                        {article.category}
                      </span>
                      <span className="text-sm text-gray-500">{article.date}</span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 mb-3">{article.title}</h3>
                    <p className="text-gray-600 mb-4">{article.summary}</p>
                    
                    <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                      Читать далее →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Publications */}
      <div className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Публикации и аналитика
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Исследования, руководства и аналитические материалы по развитию НПО
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="space-y-6">
              {publications.map((publication) => (
                <div key={publication.title} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-gray-100 text-gray-800 px-2 py-1 text-sm font-medium rounded-full">
                          {publication.type}
                        </span>
                        <span className="text-sm text-gray-500">{publication.date}</span>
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
        </div>
      </div>

      {/* Newsletter Subscription */}
      <div className="bg-primary-600 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Подпишитесь на новости
            </h2>
            <p className="mt-4 text-lg text-primary-100">
              Получайте актуальные новости о проектах, событиях и новых публикациях
            </p>
            
            <div className="mt-8 flex max-w-md mx-auto gap-x-4">
              <input
                type="email"
                placeholder="Введите ваш email"
                className="min-w-0 flex-auto rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 placeholder:text-white/50 focus:ring-2 focus:ring-inset focus:ring-white sm:text-sm sm:leading-6"
              />
              <button className="flex-none rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary-600 shadow-sm hover:bg-primary-50">
                Подписаться
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
