import AxiosConfig from './AxiosConfig'
import { BaseURL } from './BASEURL'


export const uploadFile = (data) => {
    return AxiosConfig('post', `${BaseURL}/upload`, data)
}

export const getAllFiles = () => {
    return AxiosConfig('get', `${BaseURL}/files`)
}

export const deleteFile = (id) => {
    return AxiosConfig('delete', `${BaseURL}/files/${id}`)
}