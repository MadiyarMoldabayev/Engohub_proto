import { type Service } from "@/features/services";

interface Props {
  services: Service[];
}

export default function ServicesList({ services }: Props) {
  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Дополнительные услуги</h2>
          <p className="mt-6 text-lg text-gray-600">Единичные услуги по мере необходимости</p>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(service => (
            <div key={service.id} className="bg-white rounded-lg shadow-md hover:shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.name}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-primary-600">от {service.price} тг</span>
                <button className="text-primary-600 hover:text-primary-700 font-medium">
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
