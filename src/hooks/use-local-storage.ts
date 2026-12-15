
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getStorage, setStorage } from "@/lib/storage/storage";

export function useLocalStorage<T>(key: string, initialValue: T) {
    const [value, setValueState] = useState<T>(initialValue);
    const valueRef = useRef<T>(initialValue);
    const [ready, setReady] = useState(false);

    const refresh = useCallback(() => {
        const stored = getStorage<T>(key, initialValue);
        valueRef.current = stored;
        setValueState(stored);
    }, [key, initialValue]);

    useEffect(() => {
        refresh();
        setReady(true);

        const handleStorage = (event: Event) => {
            const customEvent = event as CustomEvent<{ key: string }>;
            if (customEvent.detail?.key === key) refresh();
        };

        const handleExternalStorage = (event: StorageEvent) => {
            if (event.key === key) refresh();
        };

        window.addEventListener("industrial-storage", handleStorage);
        window.addEventListener("storage", handleExternalStorage);

        return () => {
            window.removeEventListener("industrial-storage", handleStorage);
            window.removeEventListener("storage", handleExternalStorage);
        };
    }, [key, refresh]);

    const setValue = useCallback(
        (next: T | ((previous: T) => T)) => {
            const updated =
                typeof next === "function"
                    ? (next as (previous: T) => T)(valueRef.current)
                    : next;

            valueRef.current = updated;
            setValueState(updated);
            setStorage(key, updated);
        },
        [key]
    );

    return { value, setValue, ready, refresh };
}
