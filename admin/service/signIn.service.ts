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

export const signIn = async ({ user, setLoading }: Parameter) => {
  if (!user) {
    alert("All fields are required.");
    return;
  }

  setLoading(true);

  try {
    const { data } = await api.post("/auth/admin/login", user);

    console.log(data);
    toast.success(data.message);
  } catch (error) {
    console.log(error);
    if (isAxiosError(error)) {
      const errMessage = error.response?.data.message;
      toast.error(errMessage || "An error occurred while signing in.");
    }
  } finally {
    setLoading(false);
  }
};
