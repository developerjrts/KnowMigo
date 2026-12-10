import api from "@/api/api";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";

interface Parameters {
  user: {
    username: string;
    password: string;
  };
  setLoading: (value: boolean) => void;
}

const signIn = async ({ user, setLoading }: Parameters): Promise<boolean> => {
  setLoading(true);

  if (!user.username || !user.password) {
    toast.error("Please fill in all fields.");
    setLoading(false);
    return false;
  }

  if (user.password.length < 8) {
    toast.error("Password must be at least 8 characters long.");
    setLoading(false);
    return false;
  }

  try {
    const { data } = await api.post("/auth/login", user);

    if (data.status) {
      toast.success("Signed in successfully!");
      return true;
    }

    toast.error(data.message || "Sign-in failed.");
    return false;
  } catch (error) {
    if (isAxiosError(error)) {
      toast.error(
        error.response?.data?.message || "An error occurred while signing in.",
      );
    } else {
      toast.error("An unexpected error occurred.");
    }

    return false;
  } finally {
    setLoading(false);
  }
};

export default signIn;
