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

  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Истории успеха
        </h2>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          Результаты наших программ менторства и трекинга
        </p>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map(s => (
            <div key={s.title} className="bg-white rounded-lg shadow-md p-6 text-left">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`w-12 h-12 bg-${s.color}-100 rounded-full flex items-center justify-center`}
                >
                  <span className={`text-${s.color}-600 font-bold`}>{s.value}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{s.title}</h3>
                  <p className="text-sm text-gray-600">{s.desc}</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
