export interface Generic <T>{
    create(data:T):Promise<T>
    get():Promise<T[]>
    getById(data:string):Promise<T>
    update(data:T):Promise<T>
    delete(id:string):Promise<Boolean>
}