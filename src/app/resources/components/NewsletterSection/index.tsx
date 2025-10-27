export default function NewsletterSection() {
  return (
    <div className="bg-primary-600 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white">Получайте новые материалы</h2>
        <p className="mt-4 text-lg text-primary-100">
          Подпишитесь на рассылку и получайте новые шаблоны, руководства и материалы.
        </p>

        <div className="mt-8 flex max-w-md mx-auto gap-x-4">
          <input
            type="email"
            placeholder="Введите ваш email"
            className="flex-auto rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm 
                       ring-1 ring-inset ring-white/10 placeholder:text-white/50 focus:ring-2 
                       focus:ring-inset focus:ring-white sm:text-sm sm:leading-6"
          />
          <button className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary-600 shadow-sm hover:bg-primary-50">
            Подписаться
          </button>
        </div>
      </div>
    </div>
  );
}
