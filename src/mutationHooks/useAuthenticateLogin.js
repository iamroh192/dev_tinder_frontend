import { useMutation, useQueryClient } from "@tanstack/react-query";
import {loginService} from "../services/auth-services"
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


export default function AuthLogin(){
    const navigate = useNavigate()

    return useMutation({
        mutationFn: loginService,
        onSuccess: (res) => {
            console.log("Login successful:", res);
            localStorage.setItem("user", JSON.stringify(res.data.data));
            navigate("/feed")
            toast.success("You have logged in")
        },
        onError: (error) => {
        console.error("Login failed:", error);
        toast.error(error)
        },
    });
}