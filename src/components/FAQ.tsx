import React, { useState } from "react";

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What kind of ShaynaComp you can give us?",
      answer:
        "We provide comprehensive construction services including residential buildings, commercial complexes, infrastructure development, and architectural design services. Our team specializes in modern construction techniques and sustainable building practices.",
    },
    {
      question: "What insurance provided for you guys?",
      answer:
        "We provide comprehensive insurance coverage including general liability, professional indemnity, workers' compensation, and project-specific insurance. All our projects are fully insured to protect both our clients and our team members.",
    },
    {
      question: "What if we have some development?",
      answer:
        "We offer ongoing development and maintenance services for all our projects. Our team provides regular inspections, maintenance schedules, and upgrade services to ensure your building remains in optimal condition throughout its lifecycle.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <section className="box-border flex gap-10 w-[1130px] max-w-[90%] mx-auto my-20 p-0 max-md:w-[95%] max-md:flex-col">
      {/* Left side - Title and Contact Button */}
      <div className="box-border flex flex-col gap-8 flex-1 max-w-[50%] max-md:max-w-full m-0 p-0 justify-center items-start">
        <h2 className="box-border text-[#080735] text-4xl font-bold leading-[45px] m-0 p-0 max-sm:text-[28px] max-sm:leading-[35px]">
          Frequently Asked <br />
          Questions
        </h2>
        <button className="box-border text-white gap-2.5 cursor-pointer transition-all duration-[0.3s] ease-[ease] bg-[#080735] m-0 px-5 py-3.5 rounded-xl hover:bg-[#1a1a2e] w-fit">
          Contact Us
        </button>
      </div>

      {/* Right side - FAQ Items */}
      <div className="box-border flex flex-col gap-5 flex-1 max-w-[50%] max-md:max-w-full m-0 p-0">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="box-border border transition-all duration-[0.3s] ease-[ease] m-0 rounded-[20px] border-solid border-[#E8EAF2] overflow-hidden bg-white"
          >
            <button
              className="box-border flex justify-between items-center w-full cursor-pointer transition-all duration-[0.3s] ease-[ease] m-0 p-[30px] text-left hover:bg-gray-50 bg-white"
              onClick={() => toggleFAQ(index)}
              aria-expanded={openIndex === index}
            >
              <h3 className="box-border text-[#080735] text-xl font-semibold m-0 p-0">
                {faq.question}
              </h3>
              <div
                className="box-border text-[#312ECB] text-2xl font-semibold m-0 p-0 transition-transform duration-300"
                style={{
                  transform:
                    openIndex === index ? "rotate(45deg)" : "rotate(0deg)",
                }}
              >
                +
              </div>
            </button>
            {openIndex === index && (
              <div className="box-border px-[30px] pb-[30px] m-0">
                <p className="box-border text-[#848FA7] text-base font-normal leading-[30px] m-0 p-0">
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
