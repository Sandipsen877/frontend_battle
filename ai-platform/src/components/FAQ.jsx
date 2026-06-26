import { useState } from "react";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  const faqs = [
    {
      q: "What is AI automation?",
      a: "AI automation uses intelligent systems to execute workflows without manual intervention."
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. You may cancel your subscription at any time."
    },
    {
      q: "Do you offer enterprise support?",
      a: "Enterprise plans include dedicated onboarding and priority support."
    }
  ];

  return (
    <section
      id="faq"
      className="mx-auto max-w-5xl px-6 py-28"
    >
      <div className="text-center">
        <h2 className="font-mono text-4xl font-bold md:text-5xl">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="mt-16 space-y-4">
        {faqs.map((item, index) => (
          <div
            key={item.q}
            className="rounded-2xl border border-white/10 bg-white/5"
          >
            <button
              onClick={() =>
                setOpen(
                  open === index ? -1 : index
                )
              }
              className="flex w-full items-center justify-between px-6 py-5"
            >
              <span>{item.q}</span>

              <span>
                {open === index ? "−" : "+"}
              </span>
            </button>

            {open === index && (
              <div className="px-6 pb-6 text-slate-300">
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}