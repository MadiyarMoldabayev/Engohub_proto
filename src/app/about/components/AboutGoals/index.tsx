const goals = [
  { year: "2025", title: "Запуск", desc: "Онлайн-библиотека, базовые услуги, 30–40 клиентов" },
  {
    year: "2026",
    title: "Масштабирование",
    desc: "Полный спектр, региональные офисы, 100+ клиентов",
  },
  {
    year: "2027",
    title: "Лидерство",
    desc: "Центр цифровой трансформации, международные проекты, 200+ клиентов",
  },
];

export default function AboutGoals() {
  return (
    <div className="bg-primary-600 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white">Стратегические цели 2025–2028</h2>
        <p className="mt-6 text-lg text-primary-100 max-w-3xl mx-auto">
          Повышение эффективности НПО, финансовая устойчивость, цифровая трансформация, развитие
          человеческого капитала, международная интеграция.
        </p>

        <div className="mt-16 grid sm:grid-cols-3 gap-10">
          {goals.map(goal => (
            <div key={goal.year}>
              <div className="text-4xl font-bold text-white mb-3">{goal.year}</div>
              <h3 className="text-xl font-semibold text-white mb-1">{goal.title}</h3>
              <p className="text-primary-100 text-sm">{goal.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
