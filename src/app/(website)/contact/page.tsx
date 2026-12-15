
import { Suspense } from "react";
import PageHero from "@/components/website/page-hero";
import SectionTitle from "@/components/website/section-title";
import InquiryForm from "@/components/website/inquiry-form";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
    return (
        <>
            <PageHero
                eyebrow="Contact our team"
                title="Let's discuss your manufacturing requirements."
                description="Share your questions, product requirements or project details using the enquiry form."
                image="https://images.unsplash.com/photo-1497366754035-f200968a6e72"
                imageAlt="Professional business workspace"
                breadcrumbs="Contact"
            />

            <section className="mx-auto grid max-w-[1440px] gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:px-12">
                <div>
                    <SectionTitle
                        eyebrow="Get in touch"
                        title="Connect with our team."
                        description="Use the enquiry form for product questions, custom manufacturing discussions and general business enquiries."
                    />

                    <div className="space-y-5">
                        {[
                            { icon: Mail, title: "Email", detail: "Add official business email" },
                            { icon: Phone, title: "Phone", detail: "Add official contact number" },
                            { icon: MapPin, title: "Address", detail: "Add registered business address" },
                        ].map((item) => {
                            const Icon = item.icon;
                            return (
                                <div key={item.title} className="flex items-start gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                                    <span className="rounded-lg bg-[#E58A32]/10 p-3 text-[#E58A32]">
                                        <Icon size={20} />
                                    </span>
                                    <div>
                                        <h3 className="font-bold text-[var(--foreground)]">{item.title}</h3>
                                        <p className="mt-1 text-sm text-[var(--muted)]">{item.detail}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-9">
                    <h2 className="mb-7 text-2xl font-bold text-[var(--foreground)]">
                        Send an enquiry
                    </h2>
                    <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading form...</p>}>
                        <InquiryForm mode="contact" />
                    </Suspense>
                </div>
            </section>
        </>
    );
}
