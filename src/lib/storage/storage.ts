
export function getStorage<T>(
    key: string,
    fallback: T
): T {
    if (typeof window === "undefined") return fallback;

    try {
        const value = localStorage.getItem(key);
        return value ? (JSON.parse(value) as T) : fallback;
    } catch {
        return fallback;
    }
}

export function setStorage<T>(
    key: string,
    value: T
): void {
    if (typeof window === "undefined") return;

    try {
        localStorage.setItem(key, JSON.stringify(value));

        window.dispatchEvent(
            new CustomEvent("industrial-storage", {
                detail: { key },
            })
        );
    } catch (error) {
        console.error("LocalStorage write failed:", error);
        throw new Error("Unable to save demo data.");
    }
}

export function removeStorage(key: string): void {
    if (typeof window === "undefined") return;

    localStorage.removeItem(key);

    window.dispatchEvent(
        new CustomEvent("industrial-storage", {
            detail: { key },
        })
    );
}

export function clearDemoSession(): void {
    removeStorage("industrial-current-user");
}

export function generateId(prefix: string): string {
    return `${prefix}_${Date.now()}_${Math.random()
        .toString(36)
        .slice(2, 8)}`;
}

export function generateReference(prefix: string): string {
    return `${prefix}-${Date.now().toString().slice(-8)}`;
}
