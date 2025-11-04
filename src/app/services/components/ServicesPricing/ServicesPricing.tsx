import Image from "next/image";
import { CheckIcon, XMarkIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { type Pricing } from "@/features/pricing";

interface Props {
  pricing: Pricing[];
}

export default function ServicesPricing({ pricing }: Props) {
  return (
    <section className="py-24 bg-white dark:bg-gray-950 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 sm:text-4xl">
            Пакеты услуг
          </h2>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-300">
            Выберите подходящий пакет или закажите индивидуальные услуги
          </p>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 xl:grid-cols-4">
          {pricing.map((item, index) => (
            <div
              key={item.id}
              className={`relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ${
                item.popular ? "ring-2 ring-primary-600 dark:ring-primary-500 scale-105" : ""
              }`}
            >
              {item.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary-600 dark:bg-primary-500 text-white px-3 py-1 text-sm font-medium rounded-full shadow-md">
                    Популярный
                  </span>
                </div>
              )}

              <div className="p-6">
                <div className="text-center mb-6">
                  <Image
                    src={item.icon}
                    width={32}
                    height={32}
                    className="h-8 w-8 mx-auto text-primary-600 dark:text-primary-400 mb-4"
                    alt={item.name}
                  />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                    {item.name}
                  </h3>
                  <p className="text-2xl font-bold text-primary-600 dark:text-primary-400 mt-2">
                    {index !== pricing.length - 1 ? `${item.price} тг/мес` : `от ${item.price} тг`}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    {item.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                      Включает:
                    </h4>
                    <ul className="space-y-2">
                      {item.features.map((feature, i) => (
                        <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-300">
                          <CheckIcon className="h-4 w-4 text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {item.notIncluded.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        Не включает:
                      </h4>
                      <ul className="space-y-2">
                        {item.notIncluded.map((feature, i) => (
                          <li
                            key={i}
                            className="flex gap-2 text-sm text-gray-500 dark:text-gray-400"
                          >
                            <XMarkIcon className="h-4 w-4 text-red-400 dark:text-red-500 mt-0.5" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <button
                  className={`w-full mt-6 py-3 px-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors duration-200 ${
                    item.popular
                      ? "bg-primary-600 dark:bg-primary-500 text-white hover:bg-primary-700 dark:hover:bg-primary-400"
                      : "bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-700"
                  }`}
                >
                  Выбрать пакет <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
