import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSetting } from "../../services/apiSettings";
import toast from "react-hot-toast";

export function useEditSettings(){
    const queryClient = useQueryClient()
    const {mutate: editSetting, isPending: isEditing} = useMutation({
        mutationFn:(data) => updateSetting(data),
        onSuccess:() => {
            toast.success("Settings are successfully updated"),
            queryClient.invalidateQueries({queryKey:['settings']})
        },
        onError:(err)=>{
            toast.error(err.message)
        }
    })
    return {isEditing, editSetting }
}