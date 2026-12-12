export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: 1,
    question: "What is TechSupport?",
    answer: "TechSupport is a technology support platform that helps users find information and solve common technical problems."
  },
  {
    id: 2,
    question: "How can I create an account?",
    answer: "You can create an account by visiting our registration page and entering your required details."
  },
  {
    id: 3,
    question: "Is the platform free to use?",
    answer: "Yes, the basic features of our platform are available for free."
  },
  {
    id: 4,
    question: "How can I reset my password?",
    answer: "Click on Forgot Password on the login page and follow the instructions sent to your registered email."
  },
  {
    id: 5,
    question: "Can I access it on mobile?",
    answer: "Yes, our platform is designed to work on smartphones, tablets and desktop devices."
  },
  {
    id: 6,
    question: "How can I contact support?",
    answer: "You can contact our support team through the contact section of our website."
  },
  {
    id: 7,
    question: "Is my personal information secure?",
    answer: "We aim to protect user information through appropriate security practices."
  },
  {
    id: 8,
    question: "How can I delete my account?",
    answer: "You can request account deletion by contacting our support team."
  }
];