import Link from "next/link";
import { ArrowRightIcon, PhoneIcon } from "@heroicons/react/24/outline";

export default function CTASection() {
  return (
    <section className="bg-primary-600 dark:bg-primary-900 transition-colors duration-500">
      <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Нужна помощь с финансами и отчётностью?
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-100 dark:text-primary-200">
            Забронируйте бесплатную консультацию на 20 минут. Мы поможем решить ваши вопросы по
            финансам, управлению и цифровизации НПО.
          </p>

          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/contact"
              className="bg-white dark:bg-gray-100 px-6 py-3 text-base font-semibold leading-7 text-primary-600 dark:text-primary-700 shadow-sm hover:bg-primary-50 dark:hover:bg-white rounded-lg transition-colors duration-300 inline-flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Забронировать консультацию
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <Link
              href="/contact"
              className="text-base font-semibold leading-7 text-white hover:text-primary-100 dark:hover:text-primary-200 transition-colors duration-300 inline-flex items-center gap-2"
            >
              <PhoneIcon className="h-4 w-4" />
              Связаться с нами
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
