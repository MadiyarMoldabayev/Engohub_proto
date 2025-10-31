export default function ProjectsHero() {
  return (
    <section className="bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-900 dark:to-primary-900 py-24 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white drop-shadow-md">
          Проекты и новости
        </h1>

        <p className="mt-6 text-lg leading-8 text-primary-100 dark:text-primary-200 max-w-3xl mx-auto">
          Актуальные проекты, новости и публикации о развитии НПО в Казахстане и Центральной Азии.
        </p>

        <div className="mt-8 h-1 w-24 mx-auto rounded-full bg-white/40 dark:bg-white/30" />
      </div>
    </section>
  );
}
