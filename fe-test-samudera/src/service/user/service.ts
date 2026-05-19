import axios from "axios"
import { IResponseGetFormattedUser } from "./interface"

export const getUserFormatted = async (payload: {results: number, page:number}) => {
    const res = await axios.get<IResponseGetFormattedUser>('http://localhost:8080/api/user/get-formatted-user',{
        params: payload
    })

    return res?.data
}