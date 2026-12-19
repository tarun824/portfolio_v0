import { FAQ_ITEMS } from "@/lib/faq";

function FAQComponent() {
  return (
    <div className="mx-2 sm:mx-20">
      <div className="grid grid-cols-1 gap-3">
        {FAQ_ITEMS.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl border-2 border-[#2B2B2B] bg-linear-to-br from-[#2d2d2d] p-5 open:border-[#4FC3F7]/60"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-inter-sans text-base font-semibold text-white sm:text-lg [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="shrink-0 text-2xl leading-none text-[#4FC3F7] transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 font-inter-sans text-sm leading-relaxed text-[#D4D4D4] sm:text-base">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}

export default FAQComponent;
