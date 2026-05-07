export abstract class  UseCase<RepositoryType=any ,InputType=void,OutPutTYpe=any>{
     constructor(protected readonly repo:RepositoryType,
     ){}
     abstract execute(data?:InputType):Promise<OutPutTYpe>
}