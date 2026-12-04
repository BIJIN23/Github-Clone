import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { getCurrentUser, logoutUser } from "../api/auth";
import type { ReactNode } from 'react'
import type { User } from "../types/user";
import { useQueryClient } from "@tanstack/react-query";

interface AuthProviderProps {
    children: ReactNode
}

export default function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const queryClient = useQueryClient();

    useEffect(() => {
        let active = true;

        getCurrentUser().then((data) => {
            if (active) { setUser(data) }
        }).catch((err: unknown) => {
            if (active) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Session verification failed"
                );
            }
        })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });
        return () => {
            active = false
        }
    }, [])

    function loginSuccess(loggedInUser: User): void {
        setUser(loggedInUser);
    }
    async function logout(): Promise<void> {
        await logoutUser();
        await queryClient.cancelQueries();
        queryClient.clear();
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, loading, error, loginSuccess, logout }}> {children}</AuthContext.Provider>
    )
}