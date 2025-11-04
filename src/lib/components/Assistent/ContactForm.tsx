"use client";
import { useState, useRef } from "react";

interface FieldError {
  key: string;
  value: string;
}

export default function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [question, setQuestion] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessages, setErrorMessages] = useState<FieldError[]>([]);

  const formRef = useRef<HTMLDivElement | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setIsSuccess(false);

    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !organization.trim() ||
      !question.trim()
    ) {
      alert("Пожалуйста, заполните все поля перед отправкой.");
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          organization,
          question,
        }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        let errorData: any;

        try {
          errorData = JSON.parse(JSON.parse(errorText).details);
        } catch {
          errorData = { error: errorText };
        }

        if (res.status === 422 && Array.isArray(errorData?.errors)) {
          const mapped = errorData.errors.map((err: any) => ({
            key: err.path || "general",
            value: err.msg,
          }));
          setErrorMessages(mapped);
          throw new Error("Validation errors");
        }

        const err = new Error(errorData.error || "Неизвестная ошибка");
        (err as any).status = res.status;
        throw err;
      }

      setIsSuccess(true);
      setFullName("");
      setEmail("");
      setPhone("");
      setOrganization("");
      setQuestion("");
    } catch (error) {
      console.error("Ошибка при отправке:", error);
      alert("Произошла ошибка при отправке формы. Попробуйте снова.");
      console.log(errorMessages);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setIsSuccess(false);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  function getError(field: string) {
    return errorMessages.find(e => e.key === field)?.value;
  }
  return (
    <div ref={formRef} className="max-w-xl mt-8 bg-white dark:bg-gray-900 rounded-lg space-y-4">
      {!isSuccess ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <h4 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 text-center">
            Форма заявки
          </h4>

          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1"
            >
              Ваше имя
            </label>
            <input
              type="text"
              id="fullName"
              required
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              placeholder="Введите ваше имя"
              className={`w-full border ${
                getError("fullName") ? "border-red-500" : "border-gray-300 dark:border-gray-700"
              } bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                getError("fullName") ? "focus:ring-red-500" : "focus:ring-primary-500"
              } transition-all`}
            />
            {getError("fullName") && (
              <p className="text-sm text-red-600 mt-1">{getError("fullName")}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1"
            >
              Ваш e-mail
            </label>
            <input
              type="email"
              id="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Введите ваш e-mail"
              className={`w-full border ${
                getError("email") ? "border-red-500" : "border-gray-300 dark:border-gray-700"
              } bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                getError("email") ? "focus:ring-red-500" : "focus:ring-primary-500"
              } transition-all`}
            />
            {getError("email") && <p className="text-sm text-red-600 mt-1">{getError("email")}</p>}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1"
            >
              Телефон
            </label>
            <input
              type="tel"
              id="phone"
              required
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="+7 (___) ___-__-__"
              className={`w-full border ${
                getError("phone") ? "border-red-500" : "border-gray-300 dark:border-gray-700"
              } bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                getError("phone") ? "focus:ring-red-500" : "focus:ring-primary-500"
              } transition-all`}
            />
            {getError("phone") && <p className="text-sm text-red-600 mt-1">{getError("phone")}</p>}
          </div>

          <div>
            <label
              htmlFor="organization"
              className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1"
            >
              Организация
            </label>
            <input
              type="text"
              id="organization"
              required
              value={organization}
              onChange={e => setOrganization(e.target.value)}
              placeholder="Введите название организации"
              className={`w-full border ${
                getError("organization") ? "border-red-500" : "border-gray-300 dark:border-gray-700"
              } bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                getError("organization") ? "focus:ring-red-500" : "focus:ring-primary-500"
              } transition-all`}
            />
            {getError("organization") && (
              <p className="text-sm text-red-600 mt-1">{getError("organization")}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="question"
              className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1"
            >
              Ваш вопрос
            </label>
            <textarea
              id="question"
              rows={4}
              required
              value={question}
              onChange={e => setQuestion(e.target.value)}
              placeholder="Введите ваш вопрос..."
              className={`w-full border resize-none ${
                getError("question") ? "border-red-500" : "border-gray-300 dark:border-gray-700"
              } bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                getError("question") ? "focus:ring-red-500" : "focus:ring-primary-500"
              } transition-all`}
            ></textarea>
            {getError("question") && (
              <p className="text-sm text-red-600 mt-1">{getError("question")}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary-600 text-white py-3 px-6 rounded-md hover:bg-primary-700 dark:hover:bg-primary-500 disabled:bg-gray-400 transition-colors flex items-center justify-center gap-3"
          >
            {isSubmitting ? (
              <>
                <span className="h-6 w-6 border-[3px] border-t-[3px] border-white border-t-gray-400 rounded-full animate-spin"></span>
                Отправка...
              </>
            ) : (
              "Отправить"
            )}
          </button>
        </form>
      ) : (
        <div className="text-center space-y-4 animate-fadeIn">
          <p className="border border-green-600 bg-green-50 dark:bg-green-900/30 rounded-lg py-4 px-4 text-green-700 dark:text-green-300 font-medium">
            Ваш запрос был успешно отправлен и будет обработан в ближайшее время!
          </p>
          <button
            onClick={handleReset}
            className="bg-primary-600 text-white py-2 px-5 rounded-md hover:bg-primary-700 dark:hover:bg-primary-500 transition-colors"
          >
            Есть ещё вопросы?
          </button>
        </div>
      )}
    </div>
  );
}
