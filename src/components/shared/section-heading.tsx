
interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: "left" | "center";
}

export default function SectionHeading({
    eyebrow,
    title,
    description,
    align = "left",
}: SectionHeadingProps) {
    return (
        <div className={`${align === "center" ? "text-center mx-auto" : "text-left"} max-w-3xl`}>
            {eyebrow && (
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    {eyebrow}
                </p>
            )}

            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {title}
            </h2>

            {description && (
                <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
                    {description}
                </p>
            )}
        </div>
    );
}
