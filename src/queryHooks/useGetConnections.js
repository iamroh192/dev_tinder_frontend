import { useQuery } from "@tanstack/react-query";
import { fetchConnections } from "../services/user-service";


export default function useGetConnections(){
    return useQuery({
        queryKey:["connections"],
        queryFn:fetchConnections,
        select:(res)=>res.data,
        refetchOnWindowFocus:false
    })
}