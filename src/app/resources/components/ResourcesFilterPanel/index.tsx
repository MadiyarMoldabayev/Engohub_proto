"use client";

import { useState } from "react";
import { MagnifyingGlassIcon, FunnelIcon } from "@heroicons/react/24/outline";
import type { Resource } from "@/features/resources";
import ResourcesGrid from "../ResourcesGrid";

interface Props {
  resources: Resource[];
  categories: string[];
  types: string[];
  formats: string[];
}

export default function ResourcesFilterPanel({ resources, categories, types, formats }: Props) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Все");
  const [selectedType, setSelectedType] = useState("Все");
  const [selectedFormat, setSelectedFormat] = useState("Все");
  const [showFeatured, setShowFeatured] = useState(false);

  const filteredResources = resources.filter(r => {
    const matchesSearch =
      r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = selectedCategory === "Все" || r.category === selectedCategory;
    const matchesType = selectedType === "Все" || r.type === selectedType;
    const matchesFormat = selectedFormat === "Все" || r.format === selectedFormat;
    const matchesFeatured = !showFeatured || r.featured;

    return matchesSearch && matchesCategory && matchesType && matchesFormat && matchesFeatured;
  });

  return (
    <div className="bg-gray-50 dark:bg-gray-950 py-12 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-800">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Поиск
              </label>
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500" />
                <input
                  type="text"
                  placeholder="Поиск по названию, описанию или тегам..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-700 
                             rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 
                             focus:ring-2 focus:ring-primary-500 transition-colors duration-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Категория
              </label>
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-700 
                           rounded-md px-3 py-2 bg-white dark:bg-gray-800 
                           text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500"
              >
                {categories.map(category => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Тип
              </label>
              <select
                value={selectedType}
                onChange={e => setSelectedType(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-700 
                           rounded-md px-3 py-2 bg-white dark:bg-gray-800 
                           text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500"
              >
                {types.map(type => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Формат
              </label>
              <select
                value={selectedFormat}
                onChange={e => setSelectedFormat(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-700 
                           rounded-md px-3 py-2 bg-white dark:bg-gray-800 
                           text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500"
              >
                {formats.map(format => (
                  <option key={format}>{format === "Все" ? format : format.toUpperCase()}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              id="featured"
              checked={showFeatured}
              onChange={e => setShowFeatured(e.target.checked)}
              className="h-4 w-4 text-primary-600 border-gray-300 dark:border-gray-600 rounded 
                         bg-white dark:bg-gray-800 focus:ring-primary-500 accent-primary-600"
            />
            <label
              htmlFor="featured"
              className="ml-2 text-sm text-gray-800 dark:text-gray-200 font-medium"
            >
              Показать только рекомендуемые материалы
            </label>
          </div>
        </div>

        <div className="mt-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Найдено материалов: {filteredResources.length}
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <FunnelIcon className="h-4 w-4" />
              Фильтры применены
            </div>
          </div>

          <ResourcesGrid resources={filteredResources} />
        </div>
      </div>
    </div>
  );
}
