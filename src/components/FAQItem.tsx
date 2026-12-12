
import type { FAQ } from "../data/faqs";

interface FAQItemProps {
  faq: FAQ;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ faq, isOpen, onToggle }: FAQItemProps) {
  const answerId = `faq-answer-${faq.id}`;

  return (
    <div className={`faq-item ${isOpen ? "active" : ""}`}>
      <h3 className="faq-question-heading">
        <button
          className="faq-question"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={answerId}
          type="button"
        >
          <span>{faq.question}</span>

          <span className="faq-icon" aria-hidden="true">
            {isOpen ? "−" : "+"}
          </span>
        </button>
      </h3>

      <div
        id={answerId}
        className={`faq-answer ${isOpen ? "open" : ""}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="faq-answer-content">
          {faq.answer}
        </div>
      </div>
    </div>
  );
}

export default FAQItem;
