"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowRightIcon, PlayIcon } from "@heroicons/react/24/outline";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative isolate px-6 pt-14 lg:px-8 overflow-hidden bg-gradient-to-b from-blue-50 to-white">
      {/* Light Background */}
      <div
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        aria-hidden="true"
      >
        <div
          className={`relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-100 to-indigo-100 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem] transition-all duration-1000 ${
            isVisible ? "animate-pulse" : ""
          }`}
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-4xl py-32 sm:py-48 lg:py-56">
        <div className="text-center">
          {/* Animated Title */}
          <h1
            className={`text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="block animate-pulse bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              Поддержка НПО
            </span>
            <span
              className={`block transition-all duration-1000 delay-500 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              Развитие. Устойчивость.
            </span>
          </h1>

          {/* Animated Description */}
          <p
            className={`mt-6 text-lg leading-8 text-gray-600 max-w-3xl mx-auto transition-all duration-1000 delay-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Мы помогаем НПО Казахстана и Центральной Азии быть прозрачными, устойчивыми и
            эффективными: финансы, право, управление, цифровизация.
          </p>

          {/* Animated Buttons */}
          <div
            className={`mt-10 flex items-center justify-center gap-x-6 transition-all duration-1000 delay-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Link
              href="/services"
              className="btn-primary inline-flex items-center gap-2 hover:scale-105 hover:shadow-lg transition-all duration-300 group"
            >
              Услуги
              <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="/contact"
              className="btn-secondary inline-flex items-center gap-2 hover:scale-105 hover:shadow-lg transition-all duration-300 group"
            >
              <PlayIcon className="h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
              Связаться
            </Link>
          </div>
        </div>
      </div>

      {/* Light Floating Elements */}
      <div className="absolute inset-0 -z-10">
        <div
          className={`absolute top-1/4 left-1/4 w-4 h-4 bg-blue-300 rounded-full opacity-40 animate-bounce transition-all duration-1000 delay-1200 ${
            isVisible ? "opacity-40" : "opacity-0"
          }`}
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className={`absolute top-1/3 right-1/3 w-6 h-6 bg-indigo-300 rounded-full opacity-30 animate-bounce transition-all duration-1000 delay-1400 ${
            isVisible ? "opacity-30" : "opacity-0"
          }`}
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className={`absolute bottom-1/3 left-1/3 w-3 h-3 bg-blue-400 rounded-full opacity-40 animate-bounce transition-all duration-1000 delay-1600 ${
            isVisible ? "opacity-40" : "opacity-0"
          }`}
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        aria-hidden="true"
      >
        <div
          className={`relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-blue-100 to-indigo-100 opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem] transition-all duration-1000 delay-500 ${
            isVisible ? "animate-pulse" : ""
          }`}
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
    </div>
  );
}
