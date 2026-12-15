
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Factory, ArrowLeft, LockKeyhole } from "lucide-react";
import { toast } from "react-hot-toast";
import ThemeToggle from "@/components/ui/theme-toggle";
import {
    getCustomerSession,
    initializeCustomerPortal,
    loginCustomer,
} from "@/lib/customer/customer-storage";

const schema = Yup.object({
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
});

const fieldClass =
    "mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3.5 text-sm text-[var(--foreground)] outline-none focus:border-[#E58A32]";

export default function CustomerLoginPage() {
    const router = useRouter();
    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        initializeCustomerPortal();
        setInitialized(true);
        if (getCustomerSession()) router.replace("/customer/dashboard");
    }, [router]);

    return (
        <div className="flex min-h-screen items-center justify-center bg-[var(--background)] px-5 py-12">
            <div className="fixed right-5 top-5"><ThemeToggle /></div>

            <div className="w-full max-w-[470px]">
                <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[#E58A32]">
                    <ArrowLeft size={16} /> Back to website
                </Link>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-xl sm:p-10">
                    <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E58A32] text-[#111C2B]">
                        <Factory size={27} />
                    </div>

                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58A32]">
                        Customer access
                    </p>
                    <h1 className="mt-3 text-3xl font-bold text-[var(--foreground)]">
                        Welcome back
                    </h1>
                    <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                        Sign in to view your quotations, orders and delivery updates.
                    </p>

                    <Formik
                        initialValues={{ email: "customer@demo.com", password: "Customer@123" }}
                        validationSchema={schema}
                        onSubmit={(values, helpers) => {
                            const customer = loginCustomer(values.email, values.password);
                            if (!customer) {
                                toast.error("Invalid email or password.");
                                helpers.setSubmitting(false);
                                return;
                            }
                            toast.success("Welcome to your customer portal.");
                            router.replace("/customer/dashboard");
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="mt-8 space-y-5">
                                <div>
                                    <label className="text-sm font-semibold text-[var(--foreground)]">Email Address</label>
                                    <Field name="email" type="email" className={fieldClass} />
                                    <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-500" />
                                </div>
                                <div>
                                    <label className="text-sm font-semibold text-[var(--foreground)]">Password</label>
                                    <Field name="password" type="password" className={fieldClass} />
                                    <ErrorMessage name="password" component="p" className="mt-1 text-xs text-red-500" />
                                </div>

                                <button
                                    type="submit"
                                    disabled={!initialized || isSubmitting}
                                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E58A32] px-5 py-4 text-sm font-bold text-[#111C2B] disabled:opacity-50"
                                >
                                    <LockKeyhole size={17} />
                                    {isSubmitting ? "Signing in..." : "Sign In"}
                                </button>
                            </Form>
                        )}
                    </Formik>

                    <div className="mt-7 rounded-lg border border-[var(--border)] bg-[var(--background)] p-4">
                        <p className="text-xs font-bold text-[var(--foreground)]">Demo login credentials</p>
                        <p className="mt-2 text-xs text-[var(--muted)]">Email: customer@demo.com</p>
                        <p className="mt-1 text-xs text-[var(--muted)]">Password: Customer@123</p>
                    </div>

                    <p className="mt-7 text-center text-sm text-[var(--muted)]">
                        New customer?{" "}
                        <Link href="/customer/register" className="font-bold text-[#E58A32]">
                            Create an account
                        </Link>
                    </p>
                </div>
                <p className="mt-5 text-center text-xs text-[var(--muted)]">
                    Demo portal only. Do not use real passwords or sensitive information.
                </p>
            </div>
        </div>
    );
}
