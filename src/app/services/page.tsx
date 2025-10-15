'use client'

import { Metadata } from 'next'
import { useState } from 'react'
import { CheckIcon, XMarkIcon, CalculatorIcon, ArrowRightIcon } from '@heroicons/react/24/outline'

const servicePackages = [
  {
    name: 'Базовый',
    price: '50 000 тг/мес',
    description: 'Идеально для небольших НПО с базовыми потребностями в финансовом учёте.',
    icon: '📊',
    features: [
      'Бухгалтерский учёт поступлений и расходов',
      'Подготовка финансовой отчётности',
      'Консультации 1 раз в месяц',
      'Проверка договоров доноров (до 2 в месяц)',
      'Базовое налоговое консультирование',
      'Email поддержка'
    ],
    notIncluded: [
      'Бюджетирование проектов',
      'Грантовые отчёты',
      'Автоматизация процессов'
    ],
    popular: false,
  },
  {
    name: 'Стандарт',
    price: '150 000 тг/мес',
    description: 'Комплексное решение для активно развивающихся НПО.',
    icon: '📈',
    features: [
      'Всё из пакета "Базовый"',
      'Бюджетирование и планирование проектов',
      'Сопровождение грантовых отчётов',
      'Полная налоговая поддержка',
      'Разработка внутренних регламентов',
      'Консультации 2 раза в месяц',
      'Приоритетная поддержка'
    ],
    notIncluded: [
      'Аудит готовности к проверкам',
      'Автоматизация ERP/CRM',
      'Обучение команды'
    ],
    popular: true,
  },
  {
    name: 'Премиум',
    price: '350 000 тг/мес',
    description: 'Полный пакет услуг для крупных НПО с международными проектами.',
    icon: '⭐',
    features: [
      'Всё из пакета "Стандарт"',
      'Аудит готовности к донорским проверкам',
      'Настройка управленческой отчётности',
      'Автоматизация процессов (ERP/CRM)',
      'Обучение и развитие команды',
      'Персональный менеджер',
      '24/7 поддержка',
      'Международная отчётность'
    ],
    notIncluded: [
      'Разработка стратегии развития',
      'Поиск новых доноров'
    ],
    popular: false,
  },
  {
    name: 'Специальные услуги',
    price: 'от 100 000 тг',
    description: 'Индивидуальные решения для особых потребностей.',
    icon: '🔧',
    features: [
      'Разработка устава и политик',
      'Подготовка к грантовым конкурсам',
      'Независимая финансовая диагностика',
      'Внедрение цифровых решений',
      'Консультации по стратегии развития',
      'Поддержка при аудитах'
    ],
    notIncluded: [
      'Регулярное ведение учёта',
      'Постоянное сопровождение'
    ],
    popular: false,
  },
]

const additionalServices = [
  {
    name: 'Грантовая отчётность',
    description: 'Подготовка отчётов для доноров и грантодателей',
    price: 'от 25 000 тг',
  },
  {
    name: 'Налоговое сопровождение',
    description: 'Полное ведение налогового учёта и отчётности',
    price: 'от 30 000 тг',
  },
  {
    name: 'Политики и процедуры',
    description: 'Разработка внутренних документов НПО',
    price: 'от 50 000 тг',
  },
  {
    name: 'Финансовый мониторинг',
    description: 'Контроль финансовых показателей проектов',
    price: 'от 20 000 тг',
  },
  {
    name: 'Настройка 1С/QuickBooks',
    description: 'Автоматизация учёта в популярных программах',
    price: 'от 40 000 тг',
  },
  {
    name: 'Обучение/тренинги',
    description: 'Повышение квалификации команды НПО',
    price: 'от 15 000 тг',
  },
]

export default function ServicesPage() {
  const [selectedPackage, setSelectedPackage] = useState('')
  const [organizationSize, setOrganizationSize] = useState('')
  const [projectCount, setProjectCount] = useState('')
  const [recommendedPackage, setRecommendedPackage] = useState('')

  const calculateRecommendation = () => {
    if (!organizationSize || !projectCount) return

    let recommendation = 'Базовый'
    
    if (organizationSize === 'large' || projectCount === 'many') {
      recommendation = 'Премиум'
    } else if (organizationSize === 'medium' || projectCount === 'medium') {
      recommendation = 'Стандарт'
    }

    setRecommendedPackage(recommendation)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Наши услуги
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-100 max-w-3xl mx-auto">
              Комплексные решения для НПО: от базового учёта до полной цифровизации. 
              Выберите подходящий пакет или закажите индивидуальные услуги.
            </p>
          </div>
        </div>
      </div>

      {/* Calculator Section */}
      <div className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <div className="flex items-center justify-center mb-4">
              <CalculatorIcon className="h-8 w-8 text-primary-600 mr-2" />
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Калькулятор выбора пакета
              </h2>
            </div>
            <p className="text-lg leading-8 text-gray-600">
              Ответьте на 3 вопроса и получите рекомендованный пакет услуг
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    1. Размер вашей организации:
                  </label>
                  <select 
                    value={organizationSize} 
                    onChange={(e) => setOrganizationSize(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Выберите размер</option>
                    <option value="small">Малая (до 10 сотрудников)</option>
                    <option value="medium">Средняя (10-50 сотрудников)</option>
                    <option value="large">Крупная (50+ сотрудников)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    2. Количество активных проектов:
                  </label>
                  <select 
                    value={projectCount} 
                    onChange={(e) => setProjectCount(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Выберите количество</option>
                    <option value="few">Мало (1-3 проекта)</option>
                    <option value="medium">Средне (4-8 проектов)</option>
                    <option value="many">Много (8+ проектов)</option>
                  </select>
                </div>
                
                <button
                  onClick={calculateRecommendation}
                  className="w-full bg-primary-600 text-white py-3 px-6 rounded-md hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
                >
                  <CalculatorIcon className="h-5 w-5" />
                  Рассчитать рекомендацию
                </button>
                
                {recommendedPackage && (
                  <div className="bg-green-50 border border-green-200 rounded-md p-4">
                    <h3 className="text-lg font-semibold text-green-800 mb-2">
                      Рекомендуемый пакет: {recommendedPackage}
                    </h3>
                    <p className="text-green-700">
                      На основе ваших ответов мы рекомендуем пакет "{recommendedPackage}" 
                      как наиболее подходящий для вашей организации.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Packages */}
      <div className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Пакеты услуг
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Выберите подходящий пакет или закажите индивидуальные услуги
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2 xl:grid-cols-4">
              {servicePackages.map((pkg) => (
                <div key={pkg.name} className={`relative bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ${pkg.popular ? 'ring-2 ring-primary-600 scale-105' : ''}`}>
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary-600 text-white px-3 py-1 text-sm font-medium rounded-full">
                        Популярный
                      </span>
                    </div>
                  )}
                  
                  <div className="p-6">
                    <div className="text-center mb-6">
                      <div className="text-4xl mb-4">{pkg.icon}</div>
                      <h3 className="text-xl font-bold text-gray-900">{pkg.name}</h3>
                      <p className="text-2xl font-bold text-primary-600 mt-2">{pkg.price}</p>
                      <p className="text-sm text-gray-600 mt-2">{pkg.description}</p>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Включает:</h4>
                        <ul className="space-y-2">
                          {pkg.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                              <CheckIcon className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {pkg.notIncluded.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Не включает:</h4>
                          <ul className="space-y-2">
                            {pkg.notIncluded.map((feature, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm text-gray-500">
                                <XMarkIcon className="h-4 w-4 text-red-400 mt-0.5 flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    
                    <button className={`w-full mt-6 py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                      pkg.popular 
                        ? 'bg-primary-600 text-white hover:bg-primary-700' 
                        : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                    }`}>
                      Выбрать пакет
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Services */}
      <div className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Дополнительные услуги
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Единичные услуги по мере необходимости
            </p>
          </div>
          
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {additionalServices.map((service) => (
                <div key={service.name} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.name}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary-600">{service.price}</span>
                    <button className="text-primary-600 hover:text-primary-700 font-medium">
                      Заказать →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
