import { useMutation } from "@tanstack/react-query";
import { editProfile } from "../services/user-service";
import { toast } from "react-toastify";


export default function useEditProfile(){
    return useMutation({
        mutationFn:editProfile,
        onSuccess:(res)=>{
            console.log("res",res)
            localStorage.setItem("user",JSON.stringify(res.data.data))
            toast.success("Profile update successful")
        }
    })
} 