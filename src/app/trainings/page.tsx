import { Metadata } from 'next'
import { CheckIcon, ClockIcon, UsersIcon, AcademicCapIcon, PlayIcon, UserGroupIcon } from '@heroicons/react/24/outline'

export const metadata: Metadata = {
  title: 'Обучение и тренинги - NGO Consult Hub',
  description: 'Профессиональные курсы и мастер-классы для НПО по финансам, управлению и цифровизации.',
}

const courses = [
  {
    title: 'Финансовый менеджмент НПО',
    description: 'Комплексный курс по ведению финансового учёта в некоммерческих организациях',
    duration: '16 часов',
    format: 'Онлайн + Офлайн',
    participants: 'До 15 человек',
    price: '25 000 тг',
    level: 'Начальный',
    features: [
      'Основы финансового учёта НПО',
      'Ведение отчётности для доноров',
      'Бюджетирование проектов',
      'Налоговое планирование',
      'Практические кейсы',
      'Сертификат о прохождении'
    ],
    nextDate: '15 февраля 2025',
    popular: true,
  },
  {
    title: 'Грантовое управление',
    description: 'Как эффективно управлять грантами и отчитываться перед донорами',
    duration: '12 часов',
    format: 'Онлайн',
    participants: 'До 20 человек',
    price: '20 000 тг',
    level: 'Средний',
    features: [
      'Поиск и подача заявок на гранты',
      'Управление грантовыми проектами',
      'Подготовка отчётов донорам',
      'Мониторинг и оценка проектов',
      'Работа с международными донорами',
      'Шаблоны документов'
    ],
    nextDate: '22 февраля 2025',
    popular: false,
  },
  {
    title: 'Цифровизация НПО',
    description: 'Внедрение IT-решений для автоматизации процессов некоммерческих организаций',
    duration: '20 часов',
    format: 'Онлайн + Практика',
    participants: 'До 12 человек',
    price: '35 000 тг',
    level: 'Продвинутый',
    features: [
      'Выбор CRM-системы',
      'Автоматизация учёта',
      'Цифровые инструменты для НПО',
      'Безопасность данных',
      'Внедрение ERP-систем',
      'Облачные решения'
    ],
    nextDate: '1 марта 2025',
    popular: false,
  },
  {
    title: 'Юридические основы НПО',
    description: 'Правовые аспекты деятельности некоммерческих организаций в Казахстане',
    duration: '10 часов',
    format: 'Онлайн',
    participants: 'До 25 человек',
    price: '15 000 тг',
    level: 'Начальный',
    features: [
      'Регистрация и лицензирование',
      'Налоговое законодательство',
      'Трудовое право для НПО',
      'Договорная работа',
      'Отчётность в госорганы',
      'Изменения в законодательстве'
    ],
    nextDate: '8 марта 2025',
    popular: false,
  },
]

const masterclasses = [
  {
    title: 'Бесплатный мастер-класс: "Красные флаги" в финансах НПО',
    description: 'Узнайте о типичных ошибках в финансовом управлении и как их избежать',
    date: '25 января 2025',
    time: '15:00 (GMT+6)',
    duration: '1.5 часа',
    format: 'Онлайн',
    instructor: 'Айгуль Нурланова',
    topics: [
      'Типичные ошибки в учёте',
      'Нарушения в отчётности',
      'Неправильное бюджетирование',
      'Проблемы с донорами'
    ],
  },
  {
    title: 'Мастер-класс: Подготовка к аудиту',
    description: 'Как правильно подготовиться к проверке доноров и аудиторам',
    date: '1 февраля 2025',
    time: '14:00 (GMT+6)',
    duration: '2 часа',
    format: 'Онлайн',
    instructor: 'Марат Кенжебаев',
    topics: [
      'Подготовка документов',
      'Взаимодействие с аудиторами',
      'Исправление ошибок',
      'Профилактика нарушений'
    ],
  },
]

export default function TrainingsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Обучение и тренинги
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-100 max-w-3xl mx-auto">
              Профессиональное развитие команд НПО через качественное образование. 
              Курсы, мастер-классы и индивидуальное консультирование.
            </p>
          </div>
        </div>
      </div>

      {/* Free Masterclasses */}
      <div className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Бесплатные мастер-классы
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Регулярные бесплатные вебинары по актуальным темам для НПО
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
              {masterclasses.map((masterclass) => (
                <div key={masterclass.title} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <PlayIcon className="h-6 w-6 text-primary-600" />
                    <span className="bg-green-100 text-green-800 px-2 py-1 text-sm font-medium rounded-full">
                      Бесплатно
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{masterclass.title}</h3>
                  <p className="text-gray-600 mb-4">{masterclass.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <ClockIcon className="h-4 w-4" />
                      {masterclass.date} в {masterclass.time}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <ClockIcon className="h-4 w-4" />
                      Продолжительность: {masterclass.duration}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <UsersIcon className="h-4 w-4" />
                      Ведущий: {masterclass.instructor}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-2">Темы:</h4>
                    <ul className="space-y-1">
                      {masterclass.topics.map((topic, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckIcon className="h-4 w-4 text-primary-600" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <button className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 transition-colors">
                    Зарегистрироваться
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Courses */}
      <div className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Курсы повышения квалификации
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Глубокое погружение в профессиональные темы с практическими заданиями
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
              {courses.map((course) => (
                <div key={course.title} className={`bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ${course.popular ? 'ring-2 ring-primary-600' : ''}`}>
                  {course.popular && (
                    <div className="bg-primary-600 text-white px-4 py-2 rounded-t-lg text-center text-sm font-medium">
                      Популярный курс
                    </div>
                  )}
                  
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                        course.level === 'Начальный' ? 'bg-green-100 text-green-800' :
                        course.level === 'Средний' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {course.level}
                      </span>
                      <span className="text-2xl font-bold text-primary-600">{course.price}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{course.title}</h3>
                    <p className="text-gray-600 mb-6">{course.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <ClockIcon className="h-4 w-4" />
                        {course.duration}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <UsersIcon className="h-4 w-4" />
                        {course.participants}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <AcademicCapIcon className="h-4 w-4" />
                        {course.format}
                      </div>
                      <div className="text-sm text-gray-600">
                        Следующий: {course.nextDate}
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Программа включает:</h4>
                      <ul className="space-y-2">
                        {course.features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                            <CheckIcon className="h-4 w-4 text-primary-600 mt-0.5 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <button className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                      course.popular 
                        ? 'bg-primary-600 text-white hover:bg-primary-700' 
                        : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                    }`}>
                      Записаться на курс
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mentorship & Tracking */}
      <div className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Менторство и трекинг
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Поддержка молодых НПО и волонтёров через персональное менторство и систематический трекинг развития
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
              {/* Young NGOs Mentorship */}
              <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <UserGroupIcon className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Менторство для молодых НПО</h3>
                    <p className="text-sm text-gray-600">Программа поддержки новых организаций</p>
                  </div>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <CheckIcon className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Персональный ментор</h4>
                      <p className="text-sm text-gray-600">Назначение опытного ментора из сферы НПО</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckIcon className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Еженедельные встречи</h4>
                      <p className="text-sm text-gray-600">Регулярные консультации и обсуждение проблем</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckIcon className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Помощь с документацией</h4>
                      <p className="text-sm text-gray-600">Поддержка в регистрации, лицензировании, отчётности</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckIcon className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Поиск финансирования</h4>
                      <p className="text-sm text-gray-600">Помощь в поиске доноров и написании заявок</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-green-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <ClockIcon className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-green-800">Продолжительность: 6-12 месяцев</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <UsersIcon className="h-5 w-5 text-green-600" />
                    <span className="text-green-700">До 10 молодых НПО в год</span>
                  </div>
                </div>
                
                <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium">
                  Подать заявку на менторство
                </button>
              </div>
              
              {/* Young Volunteers Tracking */}
              <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <AcademicCapIcon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Трекинг молодых волонтёров</h3>
                    <p className="text-sm text-gray-600">Система развития и поддержки волонтёрского движения</p>
                  </div>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <CheckIcon className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Индивидуальный план развития</h4>
                      <p className="text-sm text-gray-600">Составление персональной траектории роста</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckIcon className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Ежемесячный мониторинг</h4>
                      <p className="text-sm text-gray-600">Отслеживание прогресса и достижений</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckIcon className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Обучающие модули</h4>
                      <p className="text-sm text-gray-600">Специализированные курсы для волонтёров</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CheckIcon className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Сертификация</h4>
                      <p className="text-sm text-gray-600">Выдача сертификатов о прохождении программ</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <ClockIcon className="h-5 w-5 text-blue-600" />
                    <span className="font-semibold text-blue-800">Продолжительность: 3-6 месяцев</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <UsersIcon className="h-5 w-5 text-blue-600" />
                    <span className="text-blue-700">До 50 волонтёров в год</span>
                  </div>
                </div>
                
                <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Зарегистрироваться в программе
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <div className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Истории успеха
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Результаты наших программ менторства и трекинга
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold">85%</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Молодых НПО</h3>
                    <p className="text-sm text-gray-600">Успешно прошли программу менторства</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  Получили регистрацию, первые гранты и стабильное финансирование
                </p>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold">92%</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Волонтёров</h3>
                    <p className="text-sm text-gray-600">Завершили программу трекинга</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  Получили навыки лидерства и продолжили работу в НПО
                </p>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-bold">15</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Новых проектов</h3>
                    <p className="text-sm text-gray-600">Запущены благодаря нашим программам</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  Социальные инициативы, которые изменили жизнь сообществ
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Corporate Training */}
      <div className="bg-primary-600 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Корпоративное обучение
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100">
              Индивидуальные программы обучения для команд НПО. 
              Адаптированные курсы под специфику вашей организации.
            </p>
            
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <button className="bg-white px-6 py-3 text-base font-semibold leading-7 text-primary-600 shadow-sm hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-lg transition-colors duration-200">
                Заказать корпоративное обучение
              </button>
              <button className="text-base font-semibold leading-7 text-white hover:text-primary-100 transition-colors duration-200">
                Скачать каталог курсов
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
