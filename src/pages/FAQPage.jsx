import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react"; // npm install lucide-react

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What is your return policy?",
      answer: "You can return items within 30 days of purchase.",
    },
    {
      question: "How long does shipping take?",
      answer: "Shipping usually takes 3–7 business days depending on your location.",
    },
    {
      question: "Do you offer customer support?",
      answer: "Yes, our support team is available 24/7 via live chat and email.",
    },
    {
      question: "Can I track my order?",
      answer: "Absolutely! You’ll receive a tracking link once your order ships.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const expandAll = () => setActiveIndex("all");
  const collapseAll = () => setActiveIndex(null);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10 bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
          Frequently Asked Questions
        </h1>

        {/* Expand/Collapse Controls */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            className="px-4 py-2 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            onClick={expandAll}
          >
            Expand All
          </button>
          <button
            className="px-4 py-2 text-sm bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition"
            onClick={collapseAll}
          >
            Collapse All
          </button>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index || activeIndex === "all";
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-md p-6 cursor-pointer transition transform ${
                  isActive ? "shadow-lg scale-[1.01]" : "hover:scale-[1.01]"
                }`}
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {faq.question}
                  </h2>
                  {isActive ? (
                    <ChevronUp className="text-blue-600" />
                  ) : (
                    <ChevronDown className="text-gray-500" />
                  )}
                </div>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isActive ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
