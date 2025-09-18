import { useMutation } from "@tanstack/react-query";
import { editProfile } from "../services/user-service";

export default function useEditProfile(){
    return useMutation({
        mutationFn:editProfile,
        onSuccess:(res)=>{
            toast.success("Profile update successful")
        }
    })
} 