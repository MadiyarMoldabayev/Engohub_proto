import { ShieldCheckIcon, UserGroupIcon, LightBulbIcon } from "@heroicons/react/24/outline";

const values = [
  {
    name: "Прозрачность",
    description: "Открытость в работе и честность перед клиентами",
    icon: ShieldCheckIcon,
  },
  {
    name: "Компетентность",
    description: "Высокий уровень экспертизы в области НПО",
    icon: UserGroupIcon,
  },
  {
    name: "Инновации",
    description: "Внедрение современных методов и технологий",
    icon: LightBulbIcon,
  },
  {
    name: "Устойчивость",
    description: "Долгосрочное развитие и стабильность",
    icon: ShieldCheckIcon,
  },
  {
    name: "Партнёрство",
    description: "Сотрудничество на основе взаимного доверия",
    icon: UserGroupIcon,
  },
];

export default function AboutValues() {
  return (
    <div className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-base font-semibold text-primary-600">Наши ценности</h2>
          <p className="mt-2 text-3xl font-bold text-gray-900">Принципы нашей работы</p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-10 text-center">
          {values.map(v => {
            const Icon = v.icon;
            return (
              <div key={v.name}>
                <div className="flex justify-center mb-3">
                  <Icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900">{v.name}</h3>
                <p className="text-gray-600 mt-2 text-sm">{v.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
