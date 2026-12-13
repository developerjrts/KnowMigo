"use client";

import api from "@/api/api";
import { Category } from "@/types/category.type";
import { isAxiosError } from "axios";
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
  categories: Category[];
  subCategories: Category[];
  loading: boolean;
  setCategories: Dispatch<SetStateAction<Category[]>>;
}

const CategoryContext = createContext<Context | undefined>(undefined);

export const CategoryProvider = ({ children }: { children: ReactNode }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [subCategories, setSubCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const getCategories = async () => {
    try {
      const { data } = await api.get("/categories");
      setCategories(data.categories);
      setSubCategories(data.subCategories);
      console.log(data.categories);
    } catch (error) {
      console.log(error);
      if (isAxiosError(error)) {
        const errMessage = error.response?.data.message;
        toast.error(errMessage);
      }
      throw error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <CategoryContext.Provider
      value={{ categories, subCategories, loading, setCategories }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategories = () => {
  const context = useContext(CategoryContext);

  if (!context) {
    throw new Error("useCategory must be used within CategoryProvider");
  }

  return context;
};
