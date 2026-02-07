// FAQ page

import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function FAQ() {
    const { t } = useTranslation();
    const [search, setSearch] = useState("");

    const faqs = [
        { question: t("faq_q1", "How can I contact support?"), answer: t("faq_a1", "You can contact support via the Support page or email us.") },
        { question: t("faq_q2", "What services do you offer?"), answer: t("faq_a2", "We offer web, mobile, and UI/UX development services.") },
        { question: t("faq_q3", "Do you provide custom solutions?"), answer: t("faq_a3", "Yes, all our services are tailored to client needs.") },
        { question: t("faq_q4", "How do I get a quote?"), answer: t("faq_a4", "You can request a quote via our Contact page or send us an email.") },
        { question: t("faq_q5", "What payment methods are accepted?"), answer: t("faq_a5", "We accept credit cards, PayPal, and bank transfers.") },
    ];

    // Filter FAQs based on search input
    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container py-5">

            {/* ===== FAQ Header ===== */}
            <h2 className="mb-4 text-center">{t("faq")}</h2>

            {/* ===== Search FAQs ===== */}
            <div className="mb-4 text-center">
                <div className="input-group w-50 mx-auto">
                    <span className="input-group-text bg-primary-subtle border-end-0">
                        <i className="bi bi-search"></i>
                    </span>
                    <input
                        type="text"
                        className="form-control border-start-0"
                        placeholder={t("search_faqs", "Search FAQs...")}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>


            {/* ===== Accordion ===== */}
            <div className="accordion" id="faqAccordion">
                {filteredFaqs.length > 0 ? (
                    filteredFaqs.map((faq, index) => (
                        <div className="accordion-item" key={index}>
                            <h2 className="accordion-header" id={`heading${index}`}>
                                <button
                                    className="accordion-button collapsed"
                                    type="button"
                                    data-bs-toggle="collapse"
                                    data-bs-target={`#collapse${index}`}
                                    aria-expanded="false"
                                    aria-controls={`collapse${index}`}
                                >
                                    {faq.question}
                                </button>
                            </h2>
                            <div
                                id={`collapse${index}`}
                                className="accordion-collapse collapse"
                                aria-labelledby={`heading${index}`}
                                data-bs-parent="#faqAccordion"
                            >
                                <div className="accordion-body">{faq.answer}</div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center mt-3">{t("no_results", "No FAQs found.")}</p>
                )}
            </div>

            {/* ===== Contact CTA Section ===== */}
            <section className="text-center py-5 bg-primary text-white rounded mt-5">
                <h4>{t("faq_cta_title", "Still Have Questions?")}</h4>
                <p>{t("faq_cta_text", "If you can’t find an answer here, contact our support team.")}</p>
                <button className="btn btn-light btn-lg">{t("contact_us", "Contact Us")}</button>
            </section>

        </div>
    );
}
