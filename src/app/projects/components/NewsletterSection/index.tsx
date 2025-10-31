export default function NewsletterSection() {
  return (
    <section className="bg-primary-600 dark:bg-primary-900 py-16 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Подпишитесь на новости
        </h2>
        <p className="mt-4 text-lg text-primary-100 dark:text-primary-200">
          Получайте актуальные новости о проектах, событиях и новых публикациях
        </p>

        <form className="mt-8 flex flex-col sm:flex-row max-w-md mx-auto gap-3 sm:gap-4">
          <input
            type="email"
            placeholder="Введите ваш email"
            className="min-w-0 flex-auto rounded-md border border-white/20 bg-white/10 px-3.5 py-2 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white/80 shadow-sm sm:text-sm transition-all duration-300"
          />
          <button
            type="submit"
            className="flex-none rounded-md bg-white text-primary-600 dark:text-primary-700 px-3.5 py-2.5 text-sm font-semibold shadow-sm hover:bg-primary-50 dark:hover:bg-white/90 transition-colors duration-200"
          >
            Подписаться
          </button>
        </form>

        <p className="mt-4 text-sm text-primary-100/80 dark:text-primary-200/90">
          Мы не рассылаем спам. Отписаться можно в любой момент.
        </p>
      </div>
    </section>
  );
}
