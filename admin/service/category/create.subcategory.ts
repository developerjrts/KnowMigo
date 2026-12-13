import { isAxiosError } from "axios";
import api from "../../api/api";
import { toast } from "react-hot-toast";

interface Params {
  name: string;
  description: string;
  icon: string;
  slug: string;
  category: string;
  status: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const createSubCategory = async ({
  name,
  description,
  icon,
  slug,
  category,
  status,
  setLoading,
  setOpen,
}: Params) => {
  setLoading(true);
  try {
    console.log(status ? "active" : "inactive");

    const { data } = await api.post("/subcategories/create", {
      name: name,
      description: description,
      icon: icon,
      slug: slug,
      category,
      status: status ? "active" : "inactive",
    });

    toast.success(data.message);
    setOpen(false);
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

export default createSubCategory;
