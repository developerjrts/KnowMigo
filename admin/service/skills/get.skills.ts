import api from "@/api/api";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";

const getSkills = async ({ setLoading }: { setLoading: (loading: boolean) => void }) => {
  setLoading(true);
    try {
        const { data } = await api.get("/admin/skills");
        return data;
    } catch (error) {
        console.log(error);
        if (isAxiosError(error)) {
            const errMessage = error.response?.data?.message || "An error occurred";
            toast.error(errMessage);

        }
    }  

    finally {
        setLoading(false);
    }
};

export default getSkills;