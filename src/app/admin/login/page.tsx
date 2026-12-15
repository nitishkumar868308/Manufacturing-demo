
"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import { Factory, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { loginAdmin } from "@/lib/admin/admin-auth";
import ThemeToggle from "@/components/ui/theme-toggle";

const LoginSchema = Yup.object({
    email: Yup.string()
        .email("Enter a valid email address")
        .required("Email is required"),
    password: Yup.string().required("Password is required"),
});

export default function AdminLoginPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--background)] px-4 py-10">
            <div className="absolute right-5 top-5">
                <ThemeToggle />
            </div>

            <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl lg:grid-cols-2">
                <section className="relative hidden min-h-[600px] flex-col justify-between overflow-hidden bg-[#111C2B] p-10 text-white lg:flex">
                    <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full border border-white/10" />
                    <div className="absolute -bottom-40 -left-24 h-[450px] w-[450px] rounded-full border border-white/10" />
                    <div className="absolute bottom-10 right-10 h-64 w-64 rounded-full bg-[#E58A32]/10 blur-3xl" />

                    <div className="relative z-10 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E58A32] text-[#111C2B]">
                            <Factory size={26} />
                        </div>
                        <div>
                            <p className="font-bold tracking-wider">INDUSTRIAL</p>
                            <p className="text-[10px] tracking-[0.25em] text-slate-400">
                                MANUFACTURING PLATFORM
                            </p>
                        </div>
                    </div>

                    <div className="relative z-10">
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#E58A32]">
                            Operations Control Centre
                        </p>
                        <h1 className="max-w-md text-4xl font-bold leading-tight">
                            Manage your manufacturing operations with clarity.
                        </h1>
                        <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
                            Monitor procurement, inventory, production, quality, sales and
                            dispatch from one connected administration workspace.
                        </p>
                    </div>

                    <p className="relative z-10 text-xs text-slate-500">
                        DEMO ADMINISTRATION PORTAL
                    </p>
                </section>

                <section className="flex items-center justify-center p-6 sm:p-10">
                    <div className="w-full max-w-md">
                        <div className="mb-8 lg:hidden">
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E58A32] text-[#111C2B]">
                                <Factory size={25} />
                            </div>
                            <h1 className="text-xl font-bold">Industrial Admin</h1>
                        </div>

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58A32]">
                            Administrator Access
                        </p>
                        <h2 className="mt-2 text-3xl font-bold text-[var(--foreground)]">
                            Welcome back
                        </h2>
                        <p className="mt-2 text-sm text-[var(--muted)]">
                            Sign in to manage your manufacturing operations.
                        </p>

                        <Formik
                            initialValues={{ email: "admin@demo.com", password: "Admin@123" }}
                            validationSchema={LoginSchema}
                            onSubmit={(values) => {
                                setSubmitting(true);

                                const success = loginAdmin(values.email, values.password);

                                if (success) {
                                    toast.success("Welcome to Admin Portal");
                                    router.replace("/admin/dashboard");
                                } else {
                                    toast.error("Invalid email or password");
                                    setSubmitting(false);
                                }
                            }}
                        >
                            {() => (
                                <Form className="mt-8 space-y-5">
                                    <div>
                                        <label className="mb-2 block text-sm font-medium">
                                            Email Address
                                        </label>
                                        <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4">
                                            <Mail size={18} className="text-[var(--muted)]" />
                                            <Field
                                                name="email"
                                                type="email"
                                                autoComplete="username"
                                                placeholder="admin@company.com"
                                                className="h-12 w-full bg-transparent text-sm outline-none"
                                            />
                                        </div>
                                        <ErrorMessage
                                            name="email"
                                            component="p"
                                            className="mt-1 text-xs text-red-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm font-medium">
                                            Password
                                        </label>
                                        <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4">
                                            <LockKeyhole size={18} className="text-[var(--muted)]" />
                                            <Field
                                                name="password"
                                                type={showPassword ? "text" : "password"}
                                                autoComplete="current-password"
                                                placeholder="Enter password"
                                                className="h-12 w-full bg-transparent text-sm outline-none"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword((value) => !value)}
                                                className="text-[var(--muted)]"
                                                aria-label="Toggle password visibility"
                                            >
                                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                        </div>
                                        <ErrorMessage
                                            name="password"
                                            component="p"
                                            className="mt-1 text-xs text-red-500"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="flex h-12 w-full items-center justify-center rounded-xl bg-[#E58A32] font-semibold text-[#111C2B] transition hover:bg-[#f0a34f] disabled:opacity-60"
                                    >
                                        {submitting ? "Signing in..." : "Sign In to Admin"}
                                    </button>
                                </Form>
                            )}
                        </Formik>

                        <div className="mt-7 rounded-xl border border-dashed border-[var(--border)] p-4">
                            <p className="text-xs font-semibold text-[var(--muted)]">
                                DEMO LOGIN CREDENTIALS
                            </p>
                            <p className="mt-2 text-sm">Email: admin@demo.com</p>
                            <p className="text-sm">Password: Admin@123</p>
                        </div>

                        <p className="mt-6 text-center text-xs text-[var(--muted)]">
                            Demo environment · Do not use real business credentials
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
