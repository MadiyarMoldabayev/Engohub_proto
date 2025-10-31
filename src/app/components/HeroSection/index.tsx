"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRightIcon, PlayIcon } from "@heroicons/react/24/outline";

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="relative isolate px-6 pt-14 lg:px-8 overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950 transition-colors duration-500">
      <div
        className="absolute inset-0 -z-10 overflow-hidden blur-3xl opacity-20"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-[-10rem] w-[60rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-100 to-indigo-100 dark:from-indigo-900 dark:to-blue-900 rounded-full"></div>
        <div className="absolute left-1/2 bottom-[-15rem] w-[60rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-indigo-100 to-blue-100 dark:from-blue-900 dark:to-indigo-900 rounded-full"></div>
      </div>

      <div className="mx-auto max-w-4xl py-32 sm:py-48 lg:py-56 text-center">
        <h1
          className={`text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-6xl transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="block bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-400 dark:to-primary-600 bg-clip-text text-transparent">
            Поддержка НПО
          </span>
          <span className="block">Развитие. Устойчивость.</span>
        </h1>

        <p
          className={`mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300 max-w-3xl mx-auto transition-opacity duration-700 delay-100 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          Мы помогаем НПО Казахстана и Центральной Азии быть прозрачными, устойчивыми и
          эффективными: финансы, право, управление, цифровизация.
        </p>

        <div
          className={`mt-10 flex items-center justify-center gap-x-6 transition-opacity duration-700 delay-200 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <Link
            href="/services"
            className="btn-primary inline-flex items-center gap-2 hover:scale-105 hover:shadow-lg transition-transform dark:hover:shadow-primary-700/30"
          >
            Услуги
            <ArrowRightIcon className="h-4 w-4" />
          </Link>

          <Link
            href="/contact"
            className="btn-secondary inline-flex items-center gap-2 hover:scale-105 hover:shadow-lg transition-transform dark:hover:shadow-gray-700/30"
          >
            <PlayIcon className="h-4 w-4" />
            Связаться
          </Link>
        </div>
      </div>
    </section>
  );
}
