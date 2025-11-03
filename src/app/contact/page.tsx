"use client";

import { useState } from "react";
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";
import { BsLinkedin, BsInstagram, BsFacebook } from "react-icons/bs";

const contactInfo = {
  address: "Астана, мкр. Самал, 12",
  email: "info@sengroup.one",
  phone: "+7 (7172) 123-456",
  workingHours: "Пн-Пт: 9:00 - 18:00 (GMT+6)",
  languages: ["Русский", "Казахский", "Английский"],
};

const socialMedia = [
  {
    name: "Facebook",
    url: "https://facebook.com/ngoconsult",
    icon: <BsFacebook size={24} />,
  },
  { name: "Instagram", url: "https://instagram.com/ngoconsult", icon: <BsInstagram size={24} /> },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/company/ngoconsult",
    icon: <BsLinkedin size={24} />,
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    service: "",
    message: "",
    consent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        organization: "",
        service: "",
        message: "",
        consent: false,
      });
    }, 3000);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-500">
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-900 dark:to-primary-900 py-24 transition-colors">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Свяжитесь с нами
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-100 dark:text-primary-200 max-w-3xl mx-auto">
              Готовы помочь вашей НПО стать более эффективной? Свяжитесь с нами для бесплатной
              консультации или получения дополнительной информации.
            </p>
          </div>
        </div>
      </div>

      <div className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">
                Записаться на консультацию
              </h2>

              {isSubmitted ? (
                <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-lg p-6 text-center">
                  <CheckIcon className="h-12 w-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-green-800 dark:text-green-300 mb-2">
                    Заявка отправлена!
                  </h3>
                  <p className="text-green-700 dark:text-green-400">
                    Спасибо за обращение. Мы свяжемся с вами в течение 24 часов.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                      >
                        Имя *
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Ваше имя"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                      >
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                      >
                        Телефон
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="+7 (___) ___-__-__"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                      >
                        Организация
                      </label>
                      <input
                        type="text"
                        name="organization"
                        id="organization"
                        value={formData.organization}
                        onChange={handleInputChange}
                        className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Название НПО"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Интересующая услуга
                    </label>
                    <select
                      name="service"
                      id="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">Выберите услугу</option>
                      <option value="consulting">Консалтинг</option>
                      <option value="education">Образование</option>
                      <option value="legal">Юридическое сопровождение</option>
                      <option value="digital">Цифровизация</option>
                      <option value="international">Международные проекты</option>
                      <option value="other">Другое</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Сообщение *
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Опишите ваш запрос или вопросы..."
                    />
                  </div>

                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      name="consent"
                      id="consent"
                      required
                      checked={formData.consent}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 dark:border-gray-600 rounded mt-1 accent-primary-600"
                    />
                    <label
                      htmlFor="consent"
                      className="ml-2 text-sm text-gray-800 dark:text-gray-300 font-medium"
                    >
                      Я согласен на обработку персональных данных и получение информации об услугах
                      *
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary-600 text-white py-3 px-6 rounded-md hover:bg-primary-700 dark:hover:bg-primary-500 disabled:bg-gray-400 transition-colors flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Отправка...
                      </>
                    ) : (
                      "Отправить заявку"
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">
                Контактная информация
              </h2>

              <div className="space-y-6">
                {[
                  { icon: MapPinIcon, title: "Адрес офиса", text: contactInfo.address },
                  { icon: PhoneIcon, title: "Телефон", text: contactInfo.phone },
                  { icon: EnvelopeIcon, title: "Email", text: contactInfo.email },
                  { icon: ClockIcon, title: "Часы работы", text: contactInfo.workingHours },
                ].map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex items-start gap-4">
                    <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  Языки общения
                </h3>
                <div className="flex flex-wrap gap-2">
                  {contactInfo.languages.map(language => (
                    <span
                      key={language}
                      className="bg-primary-100 dark:bg-primary-900/40 text-primary-800 dark:text-primary-300 px-3 py-1 text-sm font-medium rounded-full"
                    >
                      {language}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  Мы в социальных сетях
                </h3>
                <div className="flex gap-4">
                  {socialMedia.map(social => (
                    <a
                      key={social.name}
                      href={social.url}
                      className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 p-3 rounded-lg transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="text-lg text-primary-600">{social.icon}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                  Как нас найти
                </h3>
                <div className="bg-gray-200 dark:bg-gray-800 h-64 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500 dark:text-gray-400">
                    <MapPinIcon className="h-12 w-12 mx-auto mb-2" />
                    <p>Карта Google Maps</p>
                    <p className="text-sm">мкр. Самал, 12, Астана</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-primary-600 dark:bg-primary-900 py-16 transition-colors">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Нужна помощь с финансами и отчётностью?
            </h2>
            <p className="mt-4 text-lg text-primary-100 dark:text-primary-200">
              Забронируйте бесплатную консультацию на 20 минут прямо сейчас
            </p>

            <div className="mt-8 flex items-center justify-center gap-x-6">
              <button className="bg-white dark:bg-gray-100 px-6 py-3 text-base font-semibold leading-7 text-primary-600 shadow-sm hover:bg-primary-50 dark:hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-lg transition-colors duration-200">
                Забронировать консультацию
              </button>
              <button className="text-base font-semibold leading-7 text-white hover:text-primary-100 dark:hover:text-primary-200 transition-colors duration-200">
                Скачать каталог услуг
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
