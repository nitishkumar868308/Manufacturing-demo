
"use client";

import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import CustomerPageHeading from "@/components/customer/customer-page-heading";
import { getCustomerSession, writeCustomerStorage } from "@/lib/customer/customer-storage";
import { STORAGE_KEYS } from "@/lib/storage/keys";
import type { CustomerAccount } from "@/types/customer-portal";

const schema = Yup.object({
    name: Yup.string().min(2).required("Name is required"),
    email: Yup.string().email().required("Email is required"),
    phone: Yup.string().min(7).required("Phone is required"),
    company: Yup.string().required("Company is required"),
    address: Yup.string().required("Address is required"),
});

const fieldClass =
    "mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3.5 text-sm text-[var(--foreground)] outline-none focus:border-[#E58A32]";

export default function CustomerProfilePage() {
    const [customer, setCustomer] = useState<CustomerAccount | null>(null);

    useEffect(() => {
        setCustomer(getCustomerSession());
    }, []);

    return (
        <>
            <CustomerPageHeading
                title="My Profile"
                description="Manage your company and contact information."
            />

            {!customer ? (
                <div className="h-60 animate-pulse rounded-xl bg-[var(--surface)]" />
            ) : (
                <div className="max-w-3xl rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
                    <Formik
                        enableReinitialize
                        initialValues={{
                            name: customer.name,
                            email: customer.email,
                            phone: customer.phone,
                            company: customer.company,
                            address: customer.address,
                        }}
                        validationSchema={schema}
                        onSubmit={(values, helpers) => {
                            try {
                                const updated: CustomerAccount = { ...customer, ...values };
                                const profiles = JSON.parse(
                                    localStorage.getItem(STORAGE_KEYS.customerProfiles) || "[]",
                                ) as CustomerAccount[];

                                writeCustomerStorage(
                                    STORAGE_KEYS.customerProfiles,
                                    profiles.map((item) => item.id === updated.id ? updated : item),
                                );
                                writeCustomerStorage(STORAGE_KEYS.customerSessions, updated);
                                setCustomer(updated);
                                toast.success("Profile updated successfully.");
                            } catch {
                                toast.error("Unable to update profile.");
                            } finally {
                                helpers.setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="grid gap-5 sm:grid-cols-2">
                                {[
                                    ["name", "Full Name"],
                                    ["email", "Email Address"],
                                    ["phone", "Phone Number"],
                                    ["company", "Company Name"],
                                    ["address", "Business Address"],
                                ].map(([name, label]) => (
                                    <div key={name} className={name === "address" ? "sm:col-span-2" : ""}>
                                        <label className="text-sm font-semibold text-[var(--foreground)]">{label}</label>
                                        <Field name={name} className={fieldClass} />
                                        <ErrorMessage name={name} component="p" className="mt-1 text-xs text-red-500" />
                                    </div>
                                ))}

                                <div className="sm:col-span-2">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="rounded-lg bg-[#E58A32] px-7 py-3.5 text-sm font-bold text-[#111C2B] disabled:opacity-50"
                                    >
                                        {isSubmitting ? "Saving..." : "Save Changes"}
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            )}
        </>
    );
}
