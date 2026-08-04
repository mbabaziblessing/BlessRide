import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  {
    question: "What is BlessRide?",
    answer:
      "BlessRide is a ride-hailing and delivery platform that lets you book boda rides, taxis, deliveries, and make secure digital payments from one app.",
  },
  {
    question: "Which payment methods are supported?",
    answer:
      "You can pay using MTN MoMo, Airtel Money, your BlessRide Wallet, and bank cards as they become available.",
  },
  {
    question: "How do I become a driver?",
    answer:
      "Create a driver account, submit the required verification documents, and wait for approval before accepting ride requests.",
  },
  {
    question: "Can I track my ride?",
    answer:
      "Yes. Every ride and delivery includes real-time GPS tracking so you can monitor the journey from pickup to destination.",
  },
  {
    question: "Is BlessRide available 24/7?",
    answer:
      "Yes. BlessRide is designed to operate around the clock, subject to driver availability in your area.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-gray-600">
            Find answers to the most common questions about BlessRide.
          </p>
        </div>

        <div className="mt-14 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="rounded-xl bg-white shadow"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className="font-semibold text-lg">
                  {faq.question}
                </span>

                {openIndex === index ? (
                  <FaChevronUp />
                ) : (
                  <FaChevronDown />
                )}
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 text-gray-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}