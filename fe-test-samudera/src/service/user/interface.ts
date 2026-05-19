export interface IBaseResponse<T=unknown>{
    success: boolean
    message?: string
    data: T
}
export interface IUser{
    name: string
    location:string
    email:string
    age: number
    phone: string
    cell: string
    pictures: string[]
}

export type IResponseGetFormattedUser = IBaseResponse<IUser[]>