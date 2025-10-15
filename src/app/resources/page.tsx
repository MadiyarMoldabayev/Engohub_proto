'use client'

import { Metadata } from 'next'
import { useState } from 'react'
import { 
  DocumentTextIcon, 
  ClipboardDocumentListIcon,
  BookOpenIcon,
  ChartBarIcon,
  CogIcon,
  PlayIcon,
  MagnifyingGlassIcon,
  FunnelIcon
} from '@heroicons/react/24/outline'

const resources = [
  {
    id: 1,
    title: 'Чек-лист финансового менеджмента НПО',
    description: 'Практическое руководство по организации финансового учёта в некоммерческих организациях',
    type: 'Чек-лист',
    category: 'Финансы',
    format: 'PDF',
    size: '2.3 MB',
    downloads: 1247,
    rating: 4.8,
    icon: ClipboardDocumentListIcon,
    tags: ['финансы', 'учёт', 'отчётность', 'НПО'],
    featured: true,
  },
  {
    id: 2,
    title: 'Политика конфликтов интересов (шаблон)',
    description: 'Готовый шаблон для разработки политики управления конфликтами интересов в НПО',
    type: 'Шаблон',
    category: 'Управление',
    format: 'DOC',
    size: '1.8 MB',
    downloads: 892,
    rating: 4.6,
    icon: DocumentTextIcon,
    tags: ['политики', 'управление', 'конфликты', 'шаблон'],
    featured: false,
  },
  {
    id: 3,
    title: 'Руководство по грантовой отчётности',
    description: 'Подробное руководство по подготовке отчётов для доноров и грантодателей',
    type: 'Руководство',
    category: 'Гранты',
    format: 'PDF',
    size: '4.1 MB',
    downloads: 1563,
    rating: 4.9,
    icon: BookOpenIcon,
    tags: ['гранты', 'отчётность', 'доноры', 'проекты'],
    featured: true,
  },
  {
    id: 4,
    title: 'Бюджет проекта: шаблон и инструкция',
    description: 'Готовая модель бюджетирования проектов с подробной инструкцией по заполнению',
    type: 'Шаблон',
    category: 'Финансы',
    format: 'XLS',
    size: '1.2 MB',
    downloads: 2341,
    rating: 4.7,
    icon: ChartBarIcon,
    tags: ['бюджет', 'проекты', 'планирование', 'Excel'],
    featured: true,
  },
  {
    id: 5,
    title: 'Настройка управленческой отчётности в Excel',
    description: 'Пошаговое руководство по созданию системы управленческого учёта в Excel',
    type: 'Руководство',
    category: 'IT',
    format: 'PDF',
    size: '3.2 MB',
    downloads: 987,
    rating: 4.5,
    icon: CogIcon,
    tags: ['Excel', 'отчётность', 'автоматизация', 'управление'],
    featured: false,
  },
  {
    id: 6,
    title: 'Видео-разборы «красных флагов» в финансах НПО',
    description: 'Короткие видео с анализом типичных ошибок в финансовом управлении НПО',
    type: 'Видео',
    category: 'Обучение',
    format: 'MP4',
    size: '156 MB',
    downloads: 2341,
    rating: 4.8,
    icon: PlayIcon,
    tags: ['видео', 'ошибки', 'финансы', 'обучение'],
    featured: false,
  },
  {
    id: 7,
    title: 'Политика внутреннего контроля НПО',
    description: 'Шаблон политики внутреннего контроля для некоммерческих организаций',
    type: 'Шаблон',
    category: 'Управление',
    format: 'DOC',
    size: '2.1 MB',
    downloads: 654,
    rating: 4.4,
    icon: DocumentTextIcon,
    tags: ['контроль', 'управление', 'политики', 'внутренний контроль'],
    featured: false,
  },
  {
    id: 8,
    title: 'Руководство по налогообложению НПО',
    description: 'Актуальная информация о налогообложении некоммерческих организаций в Казахстане',
    type: 'Руководство',
    category: 'Налоги',
    format: 'PDF',
    size: '2.8 MB',
    downloads: 1789,
    rating: 4.7,
    icon: BookOpenIcon,
    tags: ['налоги', 'НПО', 'законодательство', 'Казахстан'],
    featured: true,
  },
]

const categories = ['Все', 'Финансы', 'Управление', 'Гранты', 'IT', 'Обучение', 'Налоги']
const types = ['Все', 'Чек-лист', 'Шаблон', 'Руководство', 'Видео']
const formats = ['Все', 'PDF', 'DOC', 'XLS', 'MP4']

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Все')
  const [selectedType, setSelectedType] = useState('Все')
  const [selectedFormat, setSelectedFormat] = useState('Все')
  const [showFeatured, setShowFeatured] = useState(false)

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'Все' || resource.category === selectedCategory
    const matchesType = selectedType === 'Все' || resource.type === selectedType
    const matchesFormat = selectedFormat === 'Все' || resource.format === selectedFormat
    const matchesFeatured = !showFeatured || resource.featured

    return matchesSearch && matchesCategory && matchesType && matchesFormat && matchesFeatured
  })

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Библиотека ресурсов
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-100 max-w-3xl mx-auto">
              Практические материалы, шаблоны, руководства и видеоуроки для развития 
              вашей НПО. Все ресурсы доступны бесплатно.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-50 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
              {/* Search */}
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Поиск
                </label>
                <div className="relative">
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Поиск по названию, описанию или тегам..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Категория
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Тип
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {types.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Format */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Формат
                </label>
                <select
                  value={selectedFormat}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {formats.map(format => (
                    <option key={format} value={format}>{format}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Featured Filter */}
            <div className="mt-4 flex items-center">
              <input
                type="checkbox"
                id="featured"
                checked={showFeatured}
                onChange={(e) => setShowFeatured(e.target.checked)}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="featured" className="ml-2 text-sm text-gray-800 font-medium">
                Показать только рекомендуемые материалы
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Найдено материалов: {filteredResources.length}
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FunnelIcon className="h-4 w-4" />
              Фильтры применены
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((resource) => (
              <div key={resource.id} className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 ${resource.featured ? 'ring-2 ring-primary-200' : ''}`}>
                {resource.featured && (
                  <div className="bg-primary-600 text-white px-3 py-1 text-xs font-medium text-center rounded-t-lg">
                    Рекомендуемый
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <resource.icon className="h-8 w-8 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-gray-100 text-gray-800 px-2 py-1 text-xs font-medium rounded-full">
                          {resource.type}
                        </span>
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 text-xs font-medium rounded-full">
                          {resource.category}
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{resource.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{resource.description}</p>
                      
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                        <span>{resource.format} • {resource.size}</span>
                        <span>⭐ {resource.rating}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">
                          Скачано: {resource.downloads} раз
                        </span>
                        <button className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors text-sm">
                          Скачать
                        </button>
                      </div>
                      
                      <div className="mt-3 flex flex-wrap gap-1">
                        {resource.tags.map((tag, index) => (
                          <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 text-xs rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <DocumentTextIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Материалы не найдены</h3>
              <p className="text-gray-600">Попробуйте изменить параметры поиска или фильтры</p>
            </div>
          )}
        </div>
      </div>

      {/* Newsletter Subscription */}
      <div className="bg-primary-600 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Получайте новые материалы
            </h2>
            <p className="mt-4 text-lg text-primary-100">
              Подпишитесь на рассылку и получайте новые шаблоны, руководства и материалы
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
