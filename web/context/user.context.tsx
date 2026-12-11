"use client";

import api from "@/api/api";
import { User } from "@/types/user.type";
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";
import { isAxiosError } from "axios";

interface Context {
  user: User | null;
  loading: boolean;
  setUser: Dispatch<SetStateAction<User | null>>;
  refreshUser: () => Promise<void>;
  isLoggedIn: boolean;
}

const UserContext = createContext<Context | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const refreshUser = async () => {
    setLoading(true);

    try {
      const { data } = await api.get("/user/");
      setUser(data.user ?? null);
      setIsLoggedIn(!!data.user);
    } catch (error) {
      setUser(null);
      setIsLoggedIn(false);

      if (isAxiosError(error) && error.response?.status !== 401) {
        console.error("Failed to fetch user:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  return (
    <UserContext.Provider
      value={{ user, loading, setUser, refreshUser, isLoggedIn }}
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
