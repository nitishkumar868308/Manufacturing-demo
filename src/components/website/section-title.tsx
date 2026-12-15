
export default function SectionTitle({
    eyebrow,
    title,
    description,
    centered = false,
}: {
    eyebrow: string;
    title: string;
    description?: string;
    centered?: boolean;
}) {
    return (
        <div className={`mb-10 ${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#E58A32]">
                {eyebrow}
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl">
                {title}
            </h2>
            {description && (
                <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-base">
                    {description}
                </p>
            )}
        </div>
    );
}
