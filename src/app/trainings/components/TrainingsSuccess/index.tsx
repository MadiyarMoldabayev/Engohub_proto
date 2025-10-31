export default function TrainingsSuccess() {
  const stats = [
    {
      color: "green",
      value: "85%",
      title: "Молодых НПО",
      desc: "Успешно прошли программу менторства",
      text: "Получили регистрацию, первые гранты и стабильное финансирование",
    },
    {
      color: "blue",
      value: "92%",
      title: "Волонтёров",
      desc: "Завершили программу трекинга",
      text: "Получили навыки лидерства и продолжили работу в НПО",
    },
    {
      color: "purple",
      value: "15",
      title: "Новых проектов",
      desc: "Запущены благодаря нашим программам",
      text: "Социальные инициативы, которые изменили жизнь сообществ",
    },
  ];

  const colorMap = {
    green: {
      bg: "bg-green-100 dark:bg-green-900/30",
      text: "text-green-600 dark:text-green-400",
    },
    blue: {
      bg: "bg-blue-100 dark:bg-blue-900/30",
      text: "text-blue-600 dark:text-blue-400",
    },
    purple: {
      bg: "bg-purple-100 dark:bg-purple-900/30",
      text: "text-purple-600 dark:text-purple-400",
    },
  } as const;

  return (
    <section className="bg-gray-50 dark:bg-gray-950 py-24 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
          Истории успеха
        </h2>
        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
          Результаты наших программ менторства и трекинга
        </p>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map(s => {
            const colors = colorMap[s.color as keyof typeof colorMap];
            return (
              <div
                key={s.title}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-md hover:shadow-lg dark:hover:shadow-primary-700/20 transition-all duration-300 p-6 text-left"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${colors.bg}`}
                  >
                    <span className={`${colors.text}`}>{s.value}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">{s.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{s.desc}</p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{s.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
