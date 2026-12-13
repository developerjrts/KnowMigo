import api from "@/api/api";
import { isAxiosError } from "axios";
import { Dispatch, SetStateAction } from "react";
import toast from "react-hot-toast";

const createSkill = async ({
  name,
  description,
  icon,
  slug,
  status,
  setLoading,
  category,
  subCategory,
  setOpen,
}: {
  name: string;
  description: string;
  icon: string;
  slug: string;
  status: boolean;
  category: string;
  subCategory: string;
  setLoading: Dispatch<SetStateAction<boolean>>;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  try {
    setLoading(true);

    const { data } = await api.post("/skills/new", {
      name,
      description,
      icon,
      slug,
      category,
      subCategory,
      status: status ? "approved" : "pending",
    });

    toast.success(data.message || "Skill created successfully");
    return data;
  } catch (error) {
    console.log(error);
    if (isAxiosError(error)) {
      const errMessage = error.response?.data?.message || "An error occurred";
      toast.error(errMessage);
    }
  } finally {
    setLoading(false)
  }
};

export default createSkill;
