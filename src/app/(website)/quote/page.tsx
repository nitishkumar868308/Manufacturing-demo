
import { Suspense } from "react";
import PageHero from "@/components/website/page-hero";
import SectionTitle from "@/components/website/section-title";
import InquiryForm from "@/components/website/inquiry-form";

export default function QuotePage() {
    return (
        <>
            <PageHero
                eyebrow="Request a quotation"
                title="Tell us what you need to manufacture."
                description="Share product details, estimated quantities and technical requirements to start a quotation enquiry."
                image="https://images.unsplash.com/photo-1567789884554-0b844b597180"
                imageAlt="Industrial manufacturing environment"
                breadcrumbs="Request a Quote"
            />

            <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12">
                <div>
                    <SectionTitle
                        eyebrow="Your project"
                        title="Help us understand your requirements."
                        description="For a more useful quotation discussion, include the information available to you."
                    />

                    <div className="space-y-4">
                        {[
                            ["01", "Product details", "Product name, drawing reference or application."],
                            ["02", "Quantity", "Estimated order quantity and expected frequency."],
                            ["03", "Specifications", "Material, dimensions, finish and other technical details."],
                            ["04", "Delivery", "Required delivery location and expected timeline."],
                        ].map(([number, title, description]) => (
                            <div key={number} className="flex gap-4 border-b border-[var(--border)] pb-5">
                                <span className="text-sm font-bold text-[#E58A32]">{number}</span>
                                <div>
                                    <h3 className="font-bold text-[var(--foreground)]">{title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-9">
                    <h2 className="mb-2 text-2xl font-bold text-[var(--foreground)]">
                        Quotation request form
                    </h2>
                    <p className="mb-7 text-sm text-[var(--muted)]">
                        Fields marked with * are required.
                    </p>
                    <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading form...</p>}>
                        <InquiryForm mode="quote" />
                    </Suspense>
                </div>
            </section>
        </>
    );
}
