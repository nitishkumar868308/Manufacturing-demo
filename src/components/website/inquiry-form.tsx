
"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { useSearchParams } from "next/navigation";
import { STORAGE_KEYS } from "@/lib/storage/keys";

const validationSchema = Yup.object({
    name: Yup.string().trim().min(2, "Enter your full name").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().trim().min(7, "Enter a valid phone number").required("Phone is required"),
    company: Yup.string().trim(),
    subject: Yup.string().trim().required("Please select a subject"),
    message: Yup.string().trim().min(10, "Please provide at least 10 characters").required("Message is required"),
});

const inputClass =
    "mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3.5 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[#E58A32]";

export default function InquiryForm({
    mode = "contact",
}: {
    mode?: "contact" | "quote";
}) {
    const searchParams = useSearchParams();
    const selectedProduct = searchParams.get("product") || "";

    return (
        <Formik
            initialValues={{
                name: "",
                email: "",
                phone: "",
                company: "",
                subject: mode === "quote" ? "Product Quotation" : "General Enquiry",
                message: selectedProduct
                    ? `I am interested in ${selectedProduct.replaceAll("-", " ")}. Please contact me with more details.`
                    : "",
            }}
            validationSchema={validationSchema}
            onSubmit={(values, helpers) => {
                try {
                    const key = STORAGE_KEYS.enquiries || "industrial_enquiries";
                    const existing = JSON.parse(localStorage.getItem(key) || "[]");

                    const record = {
                        id: `WEB-${Date.now()}`,
                        reference: `WEB-${Date.now()}`,
                        ...values,
                        type: mode === "quote" ? "QUOTE_REQUEST" : "CONTACT_ENQUIRY",
                        status: "NEW",
                        createdAt: new Date().toISOString(),
                    };

                    localStorage.setItem(key, JSON.stringify([record, ...existing]));
                    toast.success("Your enquiry has been saved successfully.");
                    helpers.resetForm();
                } catch {
                    toast.error("Unable to save your enquiry. Please try again.");
                } finally {
                    helpers.setSubmitting(false);
                }
            }}
        >
            {({ isSubmitting }) => (
                <Form className="space-y-6">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className="text-sm font-semibold text-[var(--foreground)]">Full Name *</label>
                            <Field name="name" placeholder="Enter your name" className={inputClass} />
                            <ErrorMessage name="name" component="p" className="mt-1 text-xs text-red-500" />
                        </div>
                        <div>
                            <label className="text-sm font-semibold text-[var(--foreground)]">Email Address *</label>
                            <Field name="email" type="email" placeholder="name@company.com" className={inputClass} />
                            <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-500" />
                        </div>
                        <div>
                            <label className="text-sm font-semibold text-[var(--foreground)]">Phone Number *</label>
                            <Field name="phone" placeholder="Enter contact number" className={inputClass} />
                            <ErrorMessage name="phone" component="p" className="mt-1 text-xs text-red-500" />
                        </div>
                        <div>
                            <label className="text-sm font-semibold text-[var(--foreground)]">Company</label>
                            <Field name="company" placeholder="Company name (optional)" className={inputClass} />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-semibold text-[var(--foreground)]">Enquiry Type *</label>
                        <Field as="select" name="subject" className={inputClass}>
                            <option value="General Enquiry">General Enquiry</option>
                            <option value="Product Quotation">Product Quotation</option>
                            <option value="Custom Manufacturing">Custom Manufacturing</option>
                            <option value="Bulk Order">Bulk Order</option>
                            <option value="Partnership">Partnership</option>
                            <option value="Other">Other</option>
                        </Field>
                        <ErrorMessage name="subject" component="p" className="mt-1 text-xs text-red-500" />
                    </div>

                    <div>
                        <label className="text-sm font-semibold text-[var(--foreground)]">
                            {mode === "quote" ? "Product / Project Requirements *" : "Your Message *"}
                        </label>
                        <Field
                            as="textarea"
                            name="message"
                            rows={6}
                            placeholder="Describe your requirements, product details, quantity, specifications or questions..."
                            className={`${inputClass} resize-y`}
                        />
                        <ErrorMessage name="message" component="p" className="mt-1 text-xs text-red-500" />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex w-full items-center justify-center rounded-lg bg-[#E58A32] px-7 py-4 text-sm font-bold text-[#111C2B] transition hover:bg-[#F4A34E] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                        {isSubmitting
                            ? "Submitting..."
                            : mode === "quote"
                                ? "Submit Quote Request"
                                : "Submit Enquiry"}
                    </button>

                    <p className="text-xs leading-6 text-[var(--muted)]">
                        Demo form only. Do not submit confidential information or sensitive documents.
                    </p>
                </Form>
            )}
        </Formik>
    );
}
