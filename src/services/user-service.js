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

export const sendRequest = async (data)=>{
    const res = await api.post(`send/${data.status}/${data.id}`)
    return res
}

export const fetchRequests = async ()=>{
    const res = await api.get("user/requests")
    return res
}

export const reviewRequest = async(data)=>{
    const res = api.post(`review/${data.status}/${data.id}`)
    return res
}

export const fetchConnections = async ()=>{
    const res = api.get("user/connections")
    return res
}
