
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { websiteProducts } from "@/data/website/products";

export function generateStaticParams() {
    return websiteProducts.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const product = websiteProducts.find((item) => item.slug === slug);

    if (!product) notFound();

    return (
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
            <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] hover:text-[#E58A32]"
            >
                <ArrowLeft size={16} /> Back to Products
            </Link>

            <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:items-start">
                <div className="relative min-h-[350px] overflow-hidden rounded-2xl sm:min-h-[520px]">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>

                <div className="py-3">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58A32]">
                        {product.category} / {product.code}
                    </p>
                    <h1 className="mt-5 text-4xl font-bold leading-tight text-[var(--foreground)] sm:text-5xl">
                        {product.name}
                    </h1>
                    <p className="mt-6 text-base leading-8 text-[var(--muted)]">
                        {product.description}
                    </p>

                    <div className="mt-10 border-t border-[var(--border)] pt-8">
                        <h2 className="text-xl font-bold text-[var(--foreground)]">
                            Product specifications
                        </h2>
                        <div className="mt-5 divide-y divide-[var(--border)]">
                            {product.specifications.map(([label, value]) => (
                                <div
                                    key={label}
                                    className="flex justify-between gap-4 py-4 text-sm"
                                >
                                    <span className="text-[var(--muted)]">{label}</span>
                                    <span className="text-right font-semibold text-[var(--foreground)]">
                                        {value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-9">
                        <h2 className="text-lg font-bold text-[var(--foreground)]">
                            Typical applications
                        </h2>
                        <ul className="mt-4 space-y-3">
                            {product.applications.map((application) => (
                                <li
                                    key={application}
                                    className="flex items-center gap-3 text-sm text-[var(--muted)]"
                                >
                                    <CheckCircle2 size={17} className="text-[#E58A32]" />
                                    {application}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <Link
                        href={`/quote?product=${product.slug}`}
                        className="mt-10 inline-flex items-center gap-3 rounded-lg bg-[#E58A32] px-7 py-4 text-sm font-bold text-[#111C2B]"
                    >
                        Request Product Quote <ArrowUpRight size={17} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
