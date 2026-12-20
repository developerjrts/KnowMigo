"use client";

import api from "@/api/api";
import type { User } from "@/types/user.type";

import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface Context {
  user: User | null;
  loading: boolean;
  error: string | null;
  setUser: Dispatch<SetStateAction<User | null>>;
  refreshUser: () => Promise<void>;
}

const UserContext = createContext<Context | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const mountedRef = useRef(false);

  const refreshUser = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const { data } = await api.get("/user/");

      if (!data?.status || !data?.user) {
        throw new Error(data?.message || "Unable to load your account.");
      }

      setUser(data.user);
    } catch (err: any) {
      const status = err?.response?.status;

      if (status === 401 || status === 403) {
        setUser(null);
        router.replace("/auth/sign-in");
        return;
      }

      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Unable to connect to the server. Please try again.";

      setError(message);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    mountedRef.current = true;

    refreshUser();

    return () => {
      mountedRef.current = false;
    };
  }, [refreshUser]);

  return (
    <UserContext.Provider
      value={{
        user,
        loading,
        error,
        setUser,
        refreshUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }

  return context;
};
