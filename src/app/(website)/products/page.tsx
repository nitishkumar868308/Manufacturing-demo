
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/website/page-hero";
import SectionTitle from "@/components/website/section-title";
import { websiteProducts } from "@/data/website/products";

export default function ProductsPage() {
    return (
        <>
            <PageHero
                eyebrow="Our product catalogue"
                title="Products engineered around your application."
                description="Explore our sample industrial product catalogue. Product specifications, materials and manufacturing requirements can be customized for each project."
                image="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122"
                imageAlt="Industrial manufacturing products"
                breadcrumbs="Products"
            />

            <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
                <SectionTitle
                    eyebrow="Product range"
                    title="Explore our products"
                    description="Select a product to view its sample specifications and submit your requirements."
                />

                <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {websiteProducts.map((product) => (
                        <article
                            key={product.id}
                            className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                        >
                            <div className="relative h-64">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-7">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E58A32]">
                                    {product.category}
                                </p>
                                <h2 className="mt-3 text-xl font-bold text-[var(--foreground)]">
                                    {product.name}
                                </h2>
                                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                                    {product.description}
                                </p>
                                <Link
                                    href={`/products/${product.slug}`}
                                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#E58A32]"
                                >
                                    View Product Details <ArrowUpRight size={16} />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </>
    );
}
