import { isAxiosError } from "axios";
import api from "../../api/api";
import { toast } from "react-hot-toast";
import { Category } from "../../types/category.type";

interface Params {
  readonly setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

const getCategories = async ({ setLoading }: Params) => {
  try {
    setLoading(true);
    const { data } = await api.get("/categories");
    console.log(data.categories);
    return data.categories as Category[];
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

export default getCategories;
