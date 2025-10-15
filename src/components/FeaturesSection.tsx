import { 
  ArrowTrendingUpIcon, 
  ClockIcon, 
  CurrencyDollarIcon, 
  UserGroupIcon 
} from '@heroicons/react/24/outline'

const stats = [
  { name: 'НПО обслужили', value: '50+', icon: UserGroupIcon },
  { name: 'Проектов поддержали', value: '200+', icon: ArrowTrendingUpIcon },
  { name: 'Экономия времени', value: '60%', icon: ClockIcon },
  { name: 'Снижение расходов', value: '30%', icon: CurrencyDollarIcon },
]

export default function FeaturesSection() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-none">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Наши результаты
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Мы помогаем НПО достигать измеримых улучшений в эффективности, 
              прозрачности и устойчивости.
            </p>
          </div>
          
          <dl className="mt-16 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.name} className="flex flex-col bg-gray-400/5 p-8">
                <dt className="text-sm font-semibold leading-6 text-gray-600 flex items-center justify-center gap-2">
                  <stat.icon className="h-5 w-5 text-primary-600" />
                  {stat.name}
                </dt>
                <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
