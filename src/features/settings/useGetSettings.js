import { useQuery } from "@tanstack/react-query"
import { getSettings } from "../../services/apiSettings"

export function useGetSettings(){
    const { data, isLoading, error} = useQuery({
        queryKey:["settings"],
        queryFn: getSettings
      })
    return {isLoading, data, error}
}