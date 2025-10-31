import { type Service } from "@/features/services";

interface Props {
  services: Service[];
}

export default function ServicesList({ services }: Props) {
  return (
    <section className="bg-gray-50 dark:bg-gray-950 py-24 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 sm:text-4xl">
            Дополнительные услуги
          </h2>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-300">
            Единичные услуги по мере необходимости
          </p>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(service => (
            <div
              key={service.id}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                {service.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{service.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                  от {service.price} тг
                </span>
                <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors duration-200">
                  Заказать →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
