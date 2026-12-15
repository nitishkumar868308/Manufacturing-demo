
export default function ProductLoading() {
    return (
        <div className="mx-auto max-w-[1440px] animate-pulse px-5 py-20 sm:px-8 lg:px-12">
            <div className="h-5 w-32 rounded bg-[var(--surface)]" />
            <div className="mt-10 grid gap-12 lg:grid-cols-2">
                <div className="min-h-[400px] rounded-2xl bg-[var(--surface)]" />
                <div className="space-y-5">
                    <div className="h-4 w-36 rounded bg-[var(--surface)]" />
                    <div className="h-12 w-3/4 rounded bg-[var(--surface)]" />
                    <div className="h-24 rounded bg-[var(--surface)]" />
                    <div className="h-40 rounded bg-[var(--surface)]" />
                </div>
            </div>
        </div>
    );
}
