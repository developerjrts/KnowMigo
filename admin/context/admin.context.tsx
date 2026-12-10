"use client";

import api from "@/api/api";
import { Admin } from "@/types/admin.type";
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
  admin: Admin | null;
  loading: boolean;
  setAdmin: Dispatch<SetStateAction<Admin | null>>;
  refreshAdmin: () => Promise<void>;
}

const AdminContext = createContext<Context | undefined>(undefined);

export const AdminProvider = ({ children }: { children: ReactNode }) => {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshAdmin = async () => {
    setLoading(true);

    try {
      const { data } = await api.get("/admin/");
      setAdmin(data.admin ?? null);
    } catch (error) {
      setAdmin(null);

      if (isAxiosError(error) && error.response?.status !== 401) {
        console.error("Failed to fetch admin:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshAdmin();
  }, []);

  return (
    <AdminContext.Provider value={{ admin, loading, setAdmin, refreshAdmin }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);

  if (!context) {
    throw new Error("useAdmin must be used within AdminProvider");
  }

  return context;
};
