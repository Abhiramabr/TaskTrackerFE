
import axiosConfig from "./AxiosConfig"
import { BaseUrl } from "./BaseURL"

export const createTask = async(reqBody)=>{
    return await axiosConfig('post', `${BaseUrl}/createTask`,reqBody)
}

export const updateTask = async(reqBody)=>{
    return await axiosConfig('post', `${BaseUrl}/${id}`, reqBody)
}

export const getTasks = async()=>{
    return await axiosConfig('get',`${BaseUrl}/getTasks`, "")
}