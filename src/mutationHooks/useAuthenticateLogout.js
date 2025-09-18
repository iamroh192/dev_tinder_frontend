import { useMutation, useQueryClient } from "@tanstack/react-query";
import {logoutService} from "../services/auth-services"
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


export default function AuthLogout(){
    const navigate = useNavigate()

    return useMutation({
        mutationFn: logoutService,
        onSuccess: (res) => {
            localStorage.clear();
            toast.success("You have logged out!")
            navigate("/login")
        },
        onError: (error) => {
        console.error("Login failed:", error);
        },
    });
}