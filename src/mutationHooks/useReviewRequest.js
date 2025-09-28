import { useMutation,useQueryClient } from "@tanstack/react-query";
import { reviewRequest } from "../services/user-service";
import { toast } from "react-toastify";


export default function useReviewRequest(){
    const queryClient = useQueryClient()
    console.log("in review request")
    return useMutation({
        mutationFn:reviewRequest,
        onSuccess:(res)=>{
            queryClient.invalidateQueries({queryKey:["requests"]})
            toast.success(res.message)
        }
    })
} 