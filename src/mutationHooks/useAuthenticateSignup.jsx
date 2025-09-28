import { useMutation } from "@tanstack/react-query";
import { signupService } from "../services/auth-services";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";



export default function useAuthenticateSignup(){
    const navigate = useNavigate()
    return useMutation({
        mutationFn:signupService,
        onSuccess:(res)=>{
            navigate("/login")
            toast.success("You have signup")
        },
        onError:(err)=>{
            toast.error(err.message)
        }
    })
}