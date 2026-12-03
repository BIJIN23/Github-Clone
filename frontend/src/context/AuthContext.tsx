import { createContext, useContext } from "react";
import type { User } from "../types/user"

interface AuthContextType {
    user: User | null;
    loading: boolean;
    error: string | null
    loginSuccess: (user: User) => void;
    logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
}