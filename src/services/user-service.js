import api from "../axios/axios"

export const feedService = async ()=>{
    const res = await api.get("feed")
    return res
}

export const editProfile = async (data)=>{
    const res = await api.patch("profile/edit",data)
    return res
}

export const fetchSkills = async ()=>{
    const res = await api.get("skills")
    return res
}
