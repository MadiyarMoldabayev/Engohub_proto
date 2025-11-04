"use client";

import { useState } from "react";
import cn from "classnames";
import Link from "next/link";
import Image from "next/image";
import { Bars3Icon, XMarkIcon, Cog8ToothIcon } from "@heroicons/react/24/outline";
import { EyeIcon, EyeSlashIcon, CheckIcon } from "@heroicons/react/24/solid";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import { RootState } from "@/lib/redux/store";
import {
  toggleAccessibility,
  setFontSize,
  setTheme,
  toggleImages,
  FontSize,
  Theme,
} from "@/lib/redux/slices/accessibilitySlice";
import logo from "@/lib/assets/img/mark-logo.png";
import darkModeLogo from "@/lib/assets/img/white-mark-logo.png";
import styles from "./Header.module.scss";

const navigation = [
  { name: "О нас", href: "/about" },
  { name: "Услуги", href: "/services" },
  { name: "Обучение", href: "/trainings" },
  { name: "Проекты", href: "/projects" },
  { name: "Ресурсы", href: "/resources" },
  { name: "Контакты", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState(true);
  const dispatch = useAppDispatch();
  const accessibility = useAppSelector((state: RootState) => state.accessibility);

  function toggleAccessibilityMode() {
    dispatch(toggleAccessibility());
  }

  function changeFontSize(newSize: FontSize) {
    dispatch(setFontSize(newSize));
  }

  function changeTheme(newTheme: Theme) {
    dispatch(setTheme(newTheme));
  }

  function toggleShowImages() {
    dispatch(toggleImages());
  }

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 transition-colors duration-500">
      {accessibility.enabled && (
        <div
          className={cn(styles.accessibility, {
            [styles.dark]: accessibility.theme === "dark",
          })}
        >
          <div className={styles.accessibility__header}>
            <p className={styles.accessibility__title}>Настройки доступности</p>
            <button
              className={styles.accessibility__toggle}
              onClick={() => setIsAccessibilityOpen(!isAccessibilityOpen)}
            >
              <Cog8ToothIcon width={20} />
              {isAccessibilityOpen ? "Скрыть" : "Показать"}
            </button>
          </div>

          {isAccessibilityOpen && (
            <div className={styles.accessibility__container}>
              <div className={styles.block}>
                <p className={styles.label}>Размер шрифта:</p>
                <div className={styles.font__list}>
                  {(["sm", "md", "lg"] as FontSize[]).map(size => (
                    <button
                      key={size}
                      className={cn(styles.font, styles[`font__${size}`], {
                        [styles.font__active]: accessibility.fontSize === size,
                      })}
                      onClick={() => changeFontSize(size)}
                    >
                      {size === "sm" ? "A" : "+A"}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.block}>
                <p className={styles.label}>Цвет сайта:</p>
                <div className={styles.theme__list}>
                  {(["bw", "dark", "default"] as Theme[]).map(theme => (
                    <button
                      key={theme}
                      className={cn(styles.theme, styles[`theme__${theme}`], {
                        [styles.theme__active]: accessibility.theme === theme,
                      })}
                      onClick={() => changeTheme(theme)}
                    >
                      Ц
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.block}>
                <p className={styles.label}>Показывать изображения:</p>
                <div
                  className={cn(styles.checkbox, {
                    [styles.checkbox__active]: accessibility.showImages,
                  })}
                  onClick={toggleShowImages}
                >
                  {accessibility.enabled && accessibility.showImages && (
                    <CheckIcon width={20} height={20} color="#fff" />
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <nav className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-gray-800 transition-colors duration-500">
        <div
          className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
          aria-label="Global"
        >
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5">
              <Image
                src={accessibility.enabled && accessibility.theme === "dark" ? darkModeLogo : logo}
                height={48}
                width={48}
                alt="SEN Group"
              />
            </Link>
          </div>

          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 dark:text-gray-200"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
          </div>

          <div className="hidden lg:flex lg:gap-x-12">
            {navigation.map(item => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-semibold leading-6 text-gray-900 dark:text-gray-100 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex lg:flex-1 lg:justify-end gap-8">
            <button type="button" onClick={toggleAccessibilityMode}>
              {accessibility.enabled ? (
                <EyeSlashIcon width={24} className="text-gray-500 dark:text-gray-300" />
              ) : (
                <EyeIcon width={24} className="text-gray-500 dark:text-gray-300" />
              )}
            </button>
            <Link
              href="/contact"
              className="btn-primary dark:bg-primary-500 dark:hover:bg-primary-600 transition-colors"
            >
              Связаться
            </Link>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden">
            <div className="fixed inset-0 z-50 bg-black/30 dark:bg-black/50 backdrop-blur-sm" />
            <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white dark:bg-gray-900 px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 dark:sm:ring-gray-700 transition-colors">
              <div className="flex items-center justify-between">
                <Link href="/" className="-m-1.5 p-1.5">
                  <Image
                    src={
                      accessibility.enabled && accessibility.theme === "dark" ? darkModeLogo : logo
                    }
                    height={40}
                    width={100}
                    alt="SEN Group"
                  />
                </Link>
                <button
                  type="button"
                  className="-m-2.5 rounded-md p-2.5 text-gray-700 dark:text-gray-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="mt-6 flow-root">
                <div className="-my-6 divide-y divide-gray-200 dark:divide-gray-700">
                  <div className="space-y-2 py-6">
                    {navigation.map(item => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}

                    <button
                      className="mt-4 w-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-semibold py-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        toggleAccessibilityMode();
                      }}
                    >
                      Версия для слабовидящих
                    </button>
                  </div>

                  <div className="py-6">
                    <Link
                      href="/contact"
                      className="btn-primary w-full text-center dark:bg-primary-500 dark:hover:bg-primary-600 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Связаться
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
