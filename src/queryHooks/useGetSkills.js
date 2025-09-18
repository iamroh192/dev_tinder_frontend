import { useQuery } from "@tanstack/react-query";
import { fetchSkills } from "../services/user-service";

export default function useGetSkills(){
    return useQuery({
        queryKey:["skills"],
        queryFn: fetchSkills,
        select: (res) => res.data.data.skills,
        refetchOnWindowFocus: false,        
    })
}