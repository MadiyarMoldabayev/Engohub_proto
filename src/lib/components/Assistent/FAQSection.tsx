"use client";
import { FAQ } from "@/features/faq";
import { FiPlus } from "react-icons/fi";

interface Props {
  faqs: FAQ[];
  activeIndex: number | null;
  setActiveIndex: (state: number | null) => void;
}

export default function FAQSection({ faqs, activeIndex, setActiveIndex }: Props) {
  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-center font-bold text-xl">Часто задаваемые вопросы</h2>
      <div className="flex flex-col gap-4">
        {faqs.map((item, idx) => (
          <div
            key={idx}
            className={`border px-4 py-3 rounded-lg transition-all duration-300 ${
              activeIndex === idx ? "bg-primary-50  border-primary-600" : "border-gray-300"
            }`}
          >
            <div className="flex justify-between cursor-pointer" onClick={() => toggleFAQ(idx)}>
              <h6
                className={`text-md text-gray-900 font-bold ${
                  activeIndex === idx && "text-primary-600"
                }`}
              >
                {item.question}
              </h6>
              <button className="transition-transform duration-300">
                <FiPlus
                  size={20}
                  className={`transform transition-transform duration-300`}
                  style={{ transform: `rotate(${activeIndex === idx ? "45" : 0}deg)` }}
                />
              </button>
            </div>
            <div className={`mt-3 ${activeIndex !== idx && "hidden"}`}>
              <p className="text-md  text-gray-700 ">{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
