
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ArrowLeft, UserPlus } from "lucide-react";
import { toast } from "react-hot-toast";
import ThemeToggle from "@/components/ui/theme-toggle";
import { registerCustomer } from "@/lib/customer/customer-storage";
import type { CustomerAccount } from "@/types/customer-portal";
import { useEffect } from "react";
import { initializeCustomerPortal } from "@/lib/customer/customer-storage";

const schema = Yup.object({
    name: Yup.string().trim().min(2).required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().min(7, "Enter a valid phone").required("Phone is required"),
    company: Yup.string().required("Company name is required"),
    address: Yup.string().required("Address is required"),
    password: Yup.string().min(8, "Minimum 8 characters").required("Password is required"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match")
        .required("Confirm your password"),
});

const fieldClass =
    "mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none focus:border-[#E58A32]";

export default function CustomerRegisterPage() {
    const router = useRouter();

    useEffect(() => {
        initializeCustomerPortal();
    }, []);

    return (
        <div className="flex min-h-screen items-center justify-center bg-[var(--background)] px-5 py-12">
            <div className="fixed right-5 top-5"><ThemeToggle /></div>

            <div className="w-full max-w-2xl">
                <Link href="/customer/login" className="mb-7 inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[#E58A32]">
                    <ArrowLeft size={16} /> Back to login
                </Link>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-10">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#E58A32] text-[#111C2B]">
                        <UserPlus size={26} />
                    </div>
                    <h1 className="mt-6 text-3xl font-bold text-[var(--foreground)]">Create customer account</h1>
                    <p className="mt-3 text-sm text-[var(--muted)]">
                        Register to manage your enquiries, quotations and orders.
                    </p>

                    <Formik
                        initialValues={{
                            name: "",
                            email: "",
                            phone: "",
                            company: "",
                            address: "",
                            password: "",
                            confirmPassword: "",
                        }}
                        validationSchema={schema}
                        onSubmit={(values, helpers) => {
                            try {
                                const account: CustomerAccount = {
                                    id: `customer-${Date.now()}`,
                                    name: values.name.trim(),
                                    email: values.email.trim().toLowerCase(),
                                    phone: values.phone.trim(),
                                    company: values.company.trim(),
                                    address: values.address.trim(),
                                    role: "CUSTOMER",
                                };

                                registerCustomer(account, values.password);
                                toast.success("Account created successfully.");
                                router.replace("/customer/dashboard");
                            } catch (error) {
                                toast.error(error instanceof Error ? error.message : "Registration failed.");
                            } finally {
                                helpers.setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="mt-8 grid gap-5 sm:grid-cols-2">
                                {[
                                    ["name", "Full Name", "text"],
                                    ["email", "Email Address", "email"],
                                    ["phone", "Phone Number", "tel"],
                                    ["company", "Company Name", "text"],
                                    ["address", "Business Address", "text"],
                                    ["password", "Password", "password"],
                                    ["confirmPassword", "Confirm Password", "password"],
                                ].map(([name, label, type]) => (
                                    <div key={name} className={name === "address" ? "sm:col-span-2" : ""}>
                                        <label className="text-sm font-semibold text-[var(--foreground)]">{label} *</label>
                                        <Field name={name} type={type} className={fieldClass} />
                                        <ErrorMessage name={name} component="p" className="mt-1 text-xs text-red-500" />
                                    </div>
                                ))}

                                <div className="sm:col-span-2">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full rounded-lg bg-[#E58A32] px-6 py-4 text-sm font-bold text-[#111C2B] disabled:opacity-50"
                                    >
                                        {isSubmitting ? "Creating account..." : "Create Account"}
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>

                    <p className="mt-6 text-xs leading-6 text-[var(--muted)]">
                        Demo registration stores account details in this browser only. Password authentication is not production-secure.
                    </p>
                </div>
            </div>
        </div>
    );
}
