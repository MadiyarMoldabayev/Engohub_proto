import { Metadata } from 'next'
import { CheckIcon, UserGroupIcon, LightBulbIcon, ShieldCheckIcon } from '@heroicons/react/24/outline'

export const metadata: Metadata = {
  title: 'О нас - NGO Consult Hub',
  description: 'Узнайте о нашей миссии, видении, ценностях и команде экспертов.',
}

const team = [
  {
    name: 'Аслан Сариев',
    role: 'Финансовый директор',
    expertise: 'Финансы НПО, аудит, налоги',
    experience: '10+ лет опыта в некоммерческом секторе',
    image: '/team/aygul.jpg',
  },
  {
    name: 'Батима Мукина',
    role: 'Генеральный директор',
    expertise: 'Грантовое право, комплаенс, аудит, финансы',
    experience: '10+ лет работы с НПО',
    image: '/team/marat.jpg',
  },
  {
    name: 'Ғалия Өтеген',
    role: 'Директор по продукту',
    expertise: 'продуктовый менеджмент, проектный менеджмент, Agile, SAFe',
    experience: '10+ лет внедрения IT-решений',
    image: '/team/aizhan.jpg',
  },
   {
    name: 'Мадияр Молдабаев',
    role: 'Технический директор',
    expertise: 'аналитика данных, Fullstack разработка, DevOps, машинное обучение',
    experience: '5+ лет внедрения IT-решений',
    image: '/team/aizhan.jpg',
  },
]

const values = [
  {
    name: 'Прозрачность',
    description: 'Открытость в работе и честность перед клиентами',
    icon: ShieldCheckIcon,
  },
  {
    name: 'Компетентность',
    description: 'Высокий уровень экспертизы в области НПО',
    icon: UserGroupIcon,
  },
  {
    name: 'Инновации',
    description: 'Внедрение современных методов и технологий',
    icon: LightBulbIcon,
  },
  {
    name: 'Устойчивость',
    description: 'Долгосрочное развитие и стабильность',
    icon: ShieldCheckIcon,
  },
  {
    name: 'Партнёрство',
    description: 'Сотрудничество на основе взаимного доверия',
    icon: UserGroupIcon,
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              О нас
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-100 max-w-3xl mx-auto">
              Мы созданы в 2025 году как ответ на запрос сектора НПО на качественное 
              финансовое и организационное сопровождение. Астана, Центральная Азия, 
              работа с донорами и государственными партнёрами.
            </p>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-base font-semibold leading-7 text-primary-600">Миссия и видение</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Наша цель — развитие НПО
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
              <div className="flex flex-col">
                <div className="flex items-center gap-x-3 mb-4">
                  <CheckIcon className="h-6 w-6 text-primary-600" />
                  <h3 className="text-xl font-bold text-gray-900">Миссия</h3>
                </div>
                <p className="text-lg leading-7 text-gray-600">
                  Содействовать развитию и эффективности НПО через консалтинг, образование, 
                  юридические, финансовые и цифровые услуги.
                </p>
              </div>
              
              <div className="flex flex-col">
                <div className="flex items-center gap-x-3 mb-4">
                  <CheckIcon className="h-6 w-6 text-primary-600" />
                  <h3 className="text-xl font-bold text-gray-900">Видение</h3>
                </div>
                <p className="text-lg leading-7 text-gray-600">
                  Стать ведущим центром компетенций и инноваций для НПО Центральной Азии.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-primary-600">Наши ценности</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Принципы нашей работы
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-5">
              {values.map((value) => (
                <div key={value.name} className="flex flex-col text-center">
                  <dt className="flex items-center justify-center gap-x-3 text-base font-semibold leading-7 text-gray-900 mb-4">
                    <value.icon className="h-5 w-5 flex-none text-primary-600" aria-hidden="true" />
                    {value.name}
                  </dt>
                  <dd className="mt-2 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{value.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 className="text-base font-semibold leading-7 text-primary-600">Наша команда</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Эксперты с опытом НПО и бизнеса
            </p>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Наша команда объединяет многолетний опыт работы в некоммерческом секторе, 
              бизнесе и государственных структурах.
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {team.map((member) => (
                <div key={member.name} className="flex flex-col items-center text-center">
                  <div className="w-32 h-32 bg-gray-300 rounded-full mb-6 flex items-center justify-center">
                    <UserGroupIcon className="h-16 w-16 text-gray-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                  <p className="text-lg font-semibold text-primary-600 mt-2">{member.role}</p>
                  <p className="text-sm text-gray-600 mt-2">{member.expertise}</p>
                  <p className="text-sm text-gray-500 mt-1">{member.experience}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Strategic Goals */}
      <div className="bg-primary-600 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Стратегические цели 2025–2028
            </h2>
            <p className="mt-6 text-lg leading-8 text-primary-100">
              Повышение эффективности НПО, финансовая устойчивость, цифровая трансформация, 
              развитие человеческого капитала, международная интеграция.
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              <div className="flex flex-col text-center">
                <div className="text-4xl font-bold text-white mb-4">2025</div>
                <h3 className="text-xl font-semibold text-white mb-2">Запуск</h3>
                <p className="text-primary-100">
                  Онлайн-библиотека, базовые услуги, 30–40 клиентов
                </p>
              </div>
              
              <div className="flex flex-col text-center">
                <div className="text-4xl font-bold text-white mb-4">2026</div>
                <h3 className="text-xl font-semibold text-white mb-2">Масштабирование</h3>
                <p className="text-primary-100">
                  Полный спектр, региональные офисы, 100+ клиентов
                </p>
              </div>
              
              <div className="flex flex-col text-center">
                <div className="text-4xl font-bold text-white mb-4">2027</div>
                <h3 className="text-xl font-semibold text-white mb-2">Лидерство</h3>
                <p className="text-primary-100">
                  Центр цифровой трансформации, международные проекты, 200+ клиентов
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
