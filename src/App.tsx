import FAQAccordion from "./components/FAQAccordion";
import { faqs } from "./data/faqs";
import "./App.css";

function App() {
  return (
    <div className="app">

      <header className="faq-header">
        <span className="faq-label">HELP CENTER</span>

        <h1>Frequently Asked Questions</h1>

        <p>
          Everything you need to know about TechSupport.
          Can't find your answer? Contact our support team.
        </p>
      </header>

      <main className="faq-container">
        <FAQAccordion
          faqs={faqs}
          allowMultiple={false}
        />
      </main>

      <footer className="faq-footer">
        <p>Still have questions?</p>
        <span>Our support team is always ready to help you.</span>
      </footer>

    </div>
  );
}

export default App;