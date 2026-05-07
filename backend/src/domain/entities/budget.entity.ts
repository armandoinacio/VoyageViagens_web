export class Budget{
    constructor(
          public readonly id:string,
          public name: string,
          public email:string,
          public destination:string,
          public phone:string,
          public travel_date:string,
          public budget:string,
          public message:string,
          public travelers:string,
          public segment:string,
          public created_at:Date,
          public updated_at:Date
    ){}
}
