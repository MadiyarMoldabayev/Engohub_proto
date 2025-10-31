export default function NewsletterSection() {
  return (
    <section className="bg-primary-600 dark:bg-primary-800 py-16 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white">Получайте новые материалы</h2>
        <p className="mt-4 text-lg text-primary-100 dark:text-primary-200">
          Подпишитесь на рассылку и получайте новые шаблоны, руководства и материалы.
        </p>

        <div className="mt-8 flex max-w-md mx-auto gap-x-4">
          <input
            type="email"
            placeholder="Введите ваш email"
            className="flex-auto rounded-md border-0 bg-white/10 dark:bg-white/5 
                       px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/20 
                       placeholder:text-white/60 focus:ring-2 focus:ring-inset focus:ring-white 
                       sm:text-sm sm:leading-6 transition-colors duration-300"
          />
          <button
            className="rounded-md bg-white text-primary-600 px-3.5 py-2.5 text-sm font-semibold 
                       shadow-sm hover:bg-primary-50 dark:hover:bg-white/90 
                       transition-colors duration-300"
          >
            Подписаться
          </button>
        </div>

        <p className="mt-4 text-sm text-primary-100 dark:text-primary-300">
          Мы не рассылаем спам и бережно храним ваши данные.
        </p>
      </div>
    </section>
  );
}
