"use client";

import { useState } from "react";
import { CalculatorIcon } from "@heroicons/react/24/outline";

export default function ServicesCalculator() {
  const [organizationSize, setOrganizationSize] = useState("");
  const [projectCount, setProjectCount] = useState("");
  const [recommended, setRecommended] = useState("");

  const calculateRecommendation = () => {
    if (!organizationSize || !projectCount) return;
    let pkg = "Базовый";
    if (organizationSize === "large" || projectCount === "many") pkg = "Премиум";
    else if (organizationSize === "medium" || projectCount === "medium") pkg = "Стандарт";
    setRecommended(pkg);
  };

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* === Заголовок === */}
        <div className="max-w-2xl mx-auto text-center">
          <div className="flex items-center justify-center mb-4">
            <CalculatorIcon className="h-8 w-8 text-primary-600 dark:text-primary-400 mr-2" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Калькулятор выбора пакета
            </h2>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Ответьте на 3 вопроса и получите рекомендованный пакет услуг
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg p-8 space-y-6 transition-colors duration-300">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                1. Размер вашей организации:
              </label>
              <select
                value={organizationSize}
                onChange={e => setOrganizationSize(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary-500 transition-colors"
              >
                <option value="">Выберите размер</option>
                <option value="small">Малая (до 10 сотрудников)</option>
                <option value="medium">Средняя (10–50 сотрудников)</option>
                <option value="large">Крупная (50+ сотрудников)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                2. Количество активных проектов:
              </label>
              <select
                value={projectCount}
                onChange={e => setProjectCount(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:ring-2 focus:ring-primary-500 transition-colors"
              >
                <option value="">Выберите количество</option>
                <option value="few">Мало (1–3 проекта)</option>
                <option value="medium">Средне (4–8 проектов)</option>
                <option value="many">Много (8+ проектов)</option>
              </select>
            </div>

            <button
              onClick={calculateRecommendation}
              className="w-full bg-primary-600 dark:bg-primary-500 text-white py-3 px-6 rounded-md hover:bg-primary-700 dark:hover:bg-primary-400 flex items-center justify-center gap-2 transition-colors"
            >
              <CalculatorIcon className="h-5 w-5" />
              Рассчитать рекомендацию
            </button>

            {recommended && (
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md p-4 transition-colors">
                <h3 className="text-lg font-semibold text-green-800 dark:text-green-300 mb-2">
                  Рекомендуемый пакет: {recommended}
                </h3>
                <p className="text-green-700 dark:text-green-400">
                  Мы рекомендуем пакет <b>“{recommended}”</b> как наиболее подходящий для вашей
                  организации.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
