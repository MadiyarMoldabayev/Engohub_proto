"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import logo from "@/lib/assets/img/mark-logo.png";
import { FAQ, getFAQ } from "@/features/faq";
import FAQSection from "./FAQSection";
import ContactForm from "./ContactForm";
import styles from "./Assistent.module.scss";

export default function Assistent() {
  const pathname = usePathname();

  const [formIsOpen, setFormIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function handleToggleForm() {
    setFormIsOpen(!formIsOpen);
  }

  useEffect(() => {
    setFormIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const fetchFaqs = async () => {
      if (!formIsOpen || faqs.length > 0) {
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await getFAQ();
        setFaqs(data);
      } catch (err) {
        console.error("Failed to load FAQs:", err);
        setError("Ошибка при загрузке FAQ");
      } finally {
        setLoading(false);
      }
    };

    fetchFaqs();
  }, [formIsOpen]);

  return (
    <>
      <div className={styles.btn} onClick={handleToggleForm}>
        <Image src={logo} alt="Logo" width={32} height={32} />
      </div>

      {formIsOpen && (
        <div className={styles.contact}>
          <div className={styles.scroll}>
            {loading && (
              <div className="w-full h-80  flex justify-center items-center p-8 gap-4">
                <span className="shrink-0 h-8 w-8 border-[6px] border-t-[6px] border-white border-t-primary-600 rounded-full animate-spin"></span>
                <p className="text-md text-primary-600 font-semibold">
                  Идет загрузка часто задаваемых вопросов...
                </p>
              </div>
            )}
            {error && <p className="text-red-600 font-medium">Ошибка: {error}</p>}
            {!loading && !error && faqs.length > 0 && (
              <FAQSection activeIndex={activeIndex} setActiveIndex={setActiveIndex} faqs={faqs} />
            )}

            <ContactForm />
          </div>
        </div>
      )}
    </>
  );
}
