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
import toast from "react-hot-toast";

interface Context {
  admin: Admin | null;
  loading: boolean;
  setAdmin: Dispatch<SetStateAction<Admin | null>>;
}

const AdminContext = createContext<Context | undefined>(undefined);

export const AdminProvider = ({ children }: { children: ReactNode }) => {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState(true);

  const getAdmin = async () => {
    try {
      const { data } = await api.get("/admin/");

      setAdmin(data.admin);
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAdmin();
  }, []);

  return (
    <AdminContext.Provider value={{ admin, loading, setAdmin }}>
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
