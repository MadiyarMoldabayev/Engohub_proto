export default function TrainingsCorporate() {
  return (
    <section className="bg-primary-600 dark:bg-primary-900 py-24 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        {/* === Заголовок === */}
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Корпоративное обучение
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100 dark:text-primary-200">
          Индивидуальные программы обучения для команд НПО. Адаптированные курсы под специфику вашей
          организации.
        </p>

        {/* === Кнопки === */}
        <div className="mt-10 flex items-center justify-center gap-x-6 flex-wrap">
          <button className="bg-white dark:bg-gray-100 px-6 py-3 text-base font-semibold leading-7 text-primary-600 dark:text-primary-700 shadow-sm hover:bg-primary-50 dark:hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-lg transition-colors duration-200">
            Заказать корпоративное обучение
          </button>
          <button className="text-base font-semibold leading-7 text-white hover:text-primary-100 dark:hover:text-primary-200 transition-colors duration-200">
            Скачать каталог курсов
          </button>
        </div>
      </div>
    </section>
  );
}
