export default function NewsletterSection() {
  return (
    <section className="bg-primary-600 dark:bg-primary-900 transition-colors duration-500">
      <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Подписка на рассылку
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100 dark:text-primary-200">
            Получайте бесплатные материалы и анонсы мастер-классов. Новые шаблоны и гайды 2 раза в
            месяц.
          </p>

          <form className="mt-10 flex max-w-md mx-auto gap-x-4">
            <label htmlFor="email-address" className="sr-only">
              Email address
            </label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="min-w-0 flex-auto rounded-md border-0 bg-white/10 dark:bg-gray-900/20 px-3.5 py-2 text-white placeholder:text-white/50 shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-white sm:text-sm sm:leading-6 transition-colors duration-300"
              placeholder="Введите ваш email"
            />
            <button
              type="submit"
              className="flex-none rounded-md bg-white dark:bg-gray-100 px-3.5 py-2.5 text-sm font-semibold text-primary-600 dark:text-primary-700 shadow-sm hover:bg-primary-50 dark:hover:bg-white transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Подписаться
            </button>
          </form>

          <p className="mt-4 text-sm text-primary-100 dark:text-primary-200">
            Мы уважаем вашу конфиденциальность и не передаём email третьим лицам.
          </p>
        </div>
      </div>
    </section>
  );
}
