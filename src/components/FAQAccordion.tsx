import { useState } from "react";
import type { FAQ } from "../data/faqs";
import FAQItem from "./FAQItem";

interface FAQAccordionProps {
  faqs: FAQ[];
  allowMultiple?: boolean;
}

function FAQAccordion({
  faqs,
  allowMultiple = false
}: FAQAccordionProps) {

  const [openIds, setOpenIds] = useState<number[]>([]);

  function handleToggle(id: number) {
    setOpenIds((previousIds) => {
      if (previousIds.includes(id)) {
        return previousIds.filter((itemId) => itemId !== id);
      }

      if (allowMultiple) {
        return [...previousIds, id];
      }

      return [id];
    });
  }

  if (faqs.length === 0) {
    return <p>No frequently asked questions available.</p>;
  }

  return (
    <div className="faq-list">
      {faqs.map((faq) => (
        <FAQItem
          key={faq.id}
          faq={faq}
          isOpen={openIds.includes(faq.id)}
          onToggle={() => handleToggle(faq.id)}
        />
      ))}
    </div>
  );
}

export default FAQAccordion;