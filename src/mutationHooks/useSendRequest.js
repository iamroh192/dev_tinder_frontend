import { useMutation,useQueryClient } from "@tanstack/react-query";
import { sendRequest } from "../services/user-service";
import { toast } from "react-toastify";


export default function useSendRequest (){
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: sendRequest,
        onSuccess:(res)=>{
            queryClient.invalidateQueries({queryKey:["feed"]})
            toast.success("Request sent successfully")
        }
    })
}