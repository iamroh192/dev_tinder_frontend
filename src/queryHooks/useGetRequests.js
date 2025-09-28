import { useQuery } from "@tanstack/react-query";
import { fetchRequests } from "../services/user-service";

export default function useGetRequest(){
    return useQuery({
        queryKey:["requests"],
        queryFn: fetchRequests,
        select:(res)=>res.data,
        refetchOnWindowFocus:false
    })
}