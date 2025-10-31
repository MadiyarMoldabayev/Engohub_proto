export default function ResourcesHero() {
  return (
    <section
      className="bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-900 dark:to-primary-900 
                 py-24 transition-colors duration-500"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Библиотека ресурсов
        </h1>
        <p className="mt-6 text-lg leading-8 text-primary-100 dark:text-primary-200 max-w-3xl mx-auto">
          Практические материалы, шаблоны, руководства и видеоуроки для развития вашей НПО. Все
          ресурсы доступны бесплатно.
        </p>
      </div>
    </section>
  );
}
