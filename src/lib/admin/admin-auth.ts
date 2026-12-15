
const ADMIN_SESSION_KEY = "industrial_admin_session";

export type AdminSession = {
    email: string;
    name: string;
    role: "ADMIN";
    loggedInAt: string;
};

export function getAdminSession(): AdminSession | null {
    if (typeof window === "undefined") return null;

    try {
        const raw = localStorage.getItem(ADMIN_SESSION_KEY);
        return raw ? (JSON.parse(raw) as AdminSession) : null;
    } catch {
        return null;
    }
}

export function loginAdmin(email: string, password: string): boolean {
    if (
        email.trim().toLowerCase() !== "admin@demo.com" ||
        password !== "Admin@123"
    ) {
        return false;
    }

    const session: AdminSession = {
        email: "admin@demo.com",
        name: "System Administrator",
        role: "ADMIN",
        loggedInAt: new Date().toISOString(),
    };

    localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
    return true;
}

export function logoutAdmin() {
    if (typeof window !== "undefined") {
        localStorage.removeItem(ADMIN_SESSION_KEY);
    }
}
