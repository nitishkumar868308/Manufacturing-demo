
import PageHero from "@/components/website/page-hero";
import SectionTitle from "@/components/website/section-title";

const faqs = [
    {
        question: "Can I request a custom-manufactured product?",
        answer: "Yes. You can submit your product requirements, drawings, specifications and expected quantities through the quotation form. Actual manufacturing feasibility must be confirmed by the company.",
    },
    {
        question: "How can I request a product quotation?",
        answer: "Open the Request a Quote page, provide your contact information and describe the product, quantity and technical requirements.",
    },
    {
        question: "Can I submit technical drawings?",
        answer: "The current demo form does not support file uploads. Drawing upload functionality can be connected when the backend and document storage are implemented.",
    },
    {
        question: "Can I track my customer order?",
        answer: "The planned customer portal will show quotation, order, production, dispatch and delivery progress. This public demo website does not currently provide live order tracking.",
    },
    {
        question: "How is production progress managed?",
        answer: "The planned manufacturing system includes production orders, material issue, production stages, quality inspection and finished goods records.",
    },
    {
        question: "Can I enquire about bulk orders?",
        answer: "Yes. Select Bulk Order in the enquiry form and include your estimated quantity, specifications and expected delivery requirements.",
    },
    {
        question: "Are the products shown on this website final specifications?",
        answer: "No. Current product entries are sample catalogue content. Actual specifications, materials, finishes and availability must be confirmed by the company.",
    },
    {
        question: "Are the contact details and company credentials final?",
        answer: "No. Placeholder contact details and sample content must be replaced with verified company information before the website is published.",
    },
];

export default function FAQsPage() {
    return (
        <>
            <PageHero
                eyebrow="Frequently asked questions"
                title="Find answers to common manufacturing enquiries."
                description="Information about product enquiries, custom manufacturing, quotations and order workflows."
                image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
                imageAlt="Modern commercial building"
                breadcrumbs="FAQs"
            />

            <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8 lg:py-24">
                <SectionTitle
                    eyebrow="Help centre"
                    title="Frequently asked questions"
                    description="Browse the answers below. For a specific requirement, contact our team."
                    centered
                />

                <div className="mt-12 space-y-4">
                    {faqs.map((faq, index) => (
                        <details
                            key={faq.question}
                            className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-[var(--foreground)]">
                                <span>{faq.question}</span>
                                <span className="text-xl text-[#E58A32] transition-transform group-open:rotate-45">
                                    +
                                </span>
                            </summary>
                            <p className="mt-5 border-t border-[var(--border)] pt-5 text-sm leading-7 text-[var(--muted)]">
                                {faq.answer}
                            </p>
                        </details>
                    ))}
                </div>
            </section>
        </>
    );
}
