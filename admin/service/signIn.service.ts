import api from "@/api/api";
import { isAxiosError } from "axios";
import { toast } from "react-hot-toast";

interface Parameter {
  user: {
    username: string;
    password: string;
  };
  setLoading: (value: boolean) => void;
}

export const signIn = async ({
  user,
  setLoading,
}: Parameter): Promise<boolean> => {
  if (!user.username || !user.password) {
    toast.error("All fields are required.");
    return false;
  }

  setLoading(true);

  try {
    const { data } = await api.post("/auth/admin/login", user);

    if (data.status) {
      toast.success(data.message || "Signed in successfully.");
      return true;
    }

    toast.error(data.message || "Sign-in failed.");
    return false;
  } catch (error) {
    if (isAxiosError(error)) {
      const errMessage = error.response?.data?.message;
      toast.error(errMessage || "An error occurred while signing in.");
    } else {
      toast.error("An unexpected error occurred.");
    }

    return false;
  } finally {
    setLoading(false);
  }
};
