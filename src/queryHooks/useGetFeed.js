import { useQuery } from "@tanstack/react-query";
import { feedService } from "../services/user-service";


export default function useGetFeed() {

  return useQuery({
    queryKey: ["feed"],
    queryFn: () => feedService(),
    select: (res) => res.data.data,
    refetchOnWindowFocus: false,
  });


}
