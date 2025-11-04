import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "@heroicons/react/24/outline";
import { Pricing } from "@/features/pricing";

interface Props {
  services: Pricing[];
}

export default function ServicesSection({ services }: Props) {
  return (
    <section className="py-24 sm:py-32 bg-gray-50 dark:bg-gray-950 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary-600 dark:text-primary-400">
            Наши услуги
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            Пакеты услуг
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            Выберите подходящий пакет услуг для вашей НПО. Мы предлагаем гибкие решения для
            организаций любого размера.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <div
                key={service.name}
                className={`
                  card relative group hover:scale-105 transition-all duration-300
                  bg-white dark:bg-gray-900
                  text-gray-900 dark:text-gray-100
                  shadow-sm hover:shadow-xl dark:hover:shadow-primary-700/30
                  rounded-2xl p-6 border border-gray-200 dark:border-gray-800
                  ${service.popular ? "ring-2 ring-primary-600" : ""}
                `}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 animate-pulse">
                    <span className="bg-primary-600 text-white px-3 py-1 text-sm font-medium rounded-full shadow-lg">
                      Популярный
                    </span>
                  </div>
                )}

                <div className="text-center">
                  <div className="group-hover:scale-110 transition-transform duration-300">
                    <Image
                      src={service.icon}
                      alt={service.name}
                      width={32}
                      height={32}
                      className="h-8 w-8 mx-auto mb-4"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                    {service.name}
                  </h3>
                  <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 mt-2 group-hover:scale-105 transition-transform duration-300">
                    {index !== services.length - 1
                      ? `${service.price} тг/мес`
                      : `от ${service.price} тг`}
                  </p>
                </div>

                <p className="mt-4 text-sm text-gray-600 dark:text-gray-300 text-center group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-300">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm text-gray-600 dark:text-gray-300 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-300"
                    >
                      <CheckIcon className="h-4 w-4 text-primary-600 dark:text-primary-400 mr-2 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className={`w-full text-center block py-2 px-4 rounded-lg font-medium transition-all duration-300 hover:shadow-md ${
                      service.popular
                        ? "bg-primary-600 text-white hover:bg-primary-700 dark:hover:bg-primary-500"
                        : "bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700"
                    }`}
                  >
                    Выбрать пакет
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/services"
            className="btn-primary dark:bg-primary-500 dark:hover:bg-primary-400"
          >
            Смотреть все пакеты
          </Link>
        </div>
      </div>
    </section>
  );
}
