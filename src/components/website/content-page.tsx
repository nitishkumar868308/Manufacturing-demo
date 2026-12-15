
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/website/page-hero";
import SectionTitle from "@/components/website/section-title";

export interface ContentCard {
    title: string;
    description: string;
    image?: string;
    points?: string[];
}

export default function ContentPage({
    eyebrow,
    title,
    description,
    image,
    imageAlt,
    breadcrumb,
    sectionTitle,
    sectionDescription,
    cards,
}: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    breadcrumb: string;
    sectionTitle: string;
    sectionDescription: string;
    cards: ContentCard[];
}) {
    return (
        <>
            <PageHero
                eyebrow={eyebrow}
                title={title}
                description={description}
                image={image}
                imageAlt={imageAlt}
                breadcrumbs={breadcrumb}
            />

            <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
                <SectionTitle
                    eyebrow="Our approach"
                    title={sectionTitle}
                    description={sectionDescription}
                />

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {cards.map((card, index) => (
                        <article
                            key={card.title}
                            className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                        >
                            {card.image && (
                                <div className="relative h-56">
                                    <Image
                                        src={card.image}
                                        alt={card.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        className="object-cover"
                                    />
                                </div>
                            )}
                            <div className="p-7">
                                <p className="mb-4 text-xs font-bold tracking-widest text-[#E58A32]">
                                    0{index + 1}
                                </p>
                                <h3 className="text-xl font-bold text-[var(--foreground)]">
                                    {card.title}
                                </h3>
                                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                                    {card.description}
                                </p>
                                {card.points && (
                                    <ul className="mt-5 space-y-3">
                                        {card.points.map((point) => (
                                            <li
                                                key={point}
                                                className="flex items-start gap-2 text-sm text-[var(--muted)]"
                                            >
                                                <CheckCircle2
                                                    size={16}
                                                    className="mt-0.5 shrink-0 text-[#E58A32]"
                                                />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 md:flex-row md:items-center md:p-10">
                    <div>
                        <h3 className="text-2xl font-bold text-[var(--foreground)]">
                            Have a manufacturing requirement?
                        </h3>
                        <p className="mt-3 text-sm text-[var(--muted)]">
                            Share your drawings, specifications or project details with our team.
                        </p>
                    </div>
                    <Link
                        href="/quote"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#E58A32] px-6 py-4 text-sm font-bold text-[#111C2B]"
                    >
                        Request a Quote <ArrowUpRight size={16} />
                    </Link>
                </div>
            </section>
        </>
    );
}
