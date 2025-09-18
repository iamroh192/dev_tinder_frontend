import api from "../axios/axios"

export const loginService = async({emailId,password})=>{
    const res = await api.post("login",{emailId,password})
    return res
}

export const logoutService = async ()=>{
    const res = await api.post("logout")
    return res
}

export const signupService = async (data)=>{
    const res = await api.post("signup",data)
    return res
}