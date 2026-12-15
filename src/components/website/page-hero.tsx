
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedContent from "@/components/website/animated-content";

interface PageHeroProps {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    breadcrumbs?: string;
}

export default function PageHero({
    eyebrow,
    title,
    description,
    image,
    imageAlt,
    breadcrumbs,
}: PageHeroProps) {
    return (
        <AnimatedContent>
            <section className="relative isolate flex min-h-[390px] items-center overflow-hidden border-b border-[var(--border)] lg:min-h-[470px]">
                <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    priority
                    sizes="100vw"
                    quality={85}
                    className="absolute inset-0 -z-20 object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1420] via-[#111C2B]/90 to-[#111C2B]/45" />

                <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
                    {breadcrumbs && (
                        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
                            Home / {breadcrumbs}
                        </p>
                    )}

                    <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#F4A34E]">
                        {eyebrow}
                    </p>
                    <h1 className="max-w-4xl text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                        {title}
                    </h1>
                    <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                        {description}
                    </p>
                    <Link
                        href="/quote"
                        className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#E58A32] px-6 py-4 text-sm font-bold text-[#111C2B] transition hover:bg-[#F4A34E]"
                    >
                        Discuss Your Requirement <ArrowRight size={17} />
                    </Link>
                </div>
            </section>
        </AnimatedContent>
    );
}
