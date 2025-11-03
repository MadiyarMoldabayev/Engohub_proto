"use client";

import { useState, useEffect, useRef } from "react";
import {
  ArrowTrendingUpIcon,
  ClockIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

const stats = [
  { name: "НПО обслужили", value: 50, icon: UserGroupIcon, suffix: "+" },
  { name: "Проектов поддержали", value: 200, icon: ArrowTrendingUpIcon, suffix: "+" },
  { name: "Экономия времени", value: 60, icon: ClockIcon, suffix: "%" },
  { name: "Снижение расходов", value: 30, icon: CurrencyDollarIcon, suffix: "%" },
];

export default function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedStats, setAnimatedStats] = useState(stats.map(() => 0));
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      stats.forEach((stat, index) => {
        const duration = 2000;
        const steps = 60;
        const increment = stat.value / steps;
        let current = 0;

        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.value) {
            current = stat.value;
            clearInterval(timer);
          }
          setAnimatedStats(prev => {
            const newStats = [...prev];
            newStats[index] = Math.floor(current);
            return newStats;
          });
        }, duration / steps);
      });
    }
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 bg-primary-100 dark:bg-gray-900 transition-colors duration-500"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-none">
          <div className="text-center">
            <h2
              className={`text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Наши результаты
            </h2>
            <p
              className={`mt-4 text-lg leading-8 text-gray-700 dark:text-gray-300 transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Мы помогаем НПО достигать измеримых улучшений в эффективности, прозрачности и
              устойчивости.
            </p>
          </div>

          <dl
            className={`mt-16 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4 transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {stats.map((stat, index) => (
              <div
                key={stat.name}
                className="flex flex-col bg-primary-50 dark:bg-gray-800/50 p-8 hover:bg-sky-50/10 dark:hover:bg-gray-700/50 transition-colors duration-300 group"
              >
                <dt className="text-sm font-semibold leading-6 text-gray-600 dark:text-gray-300 flex items-center justify-center gap-2 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-300">
                  <stat.icon className="h-5 w-5 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform duration-300" />
                  {stat.name}
                </dt>
                <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900 dark:text-primary-400 group-hover:text-primary-600 transition-colors duration-300">
                  {animatedStats[index]}
                  {stat.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
