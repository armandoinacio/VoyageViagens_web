export class Member{
    constructor(
        public id:string,
        public name:string,
        public photo:string,
        public role:string,
        public specialty:string,
        public phone:string,
        public email:string,
        public languages:string[],
        public bio:string,      
        public createdAt:Date,
        public updatedAt:Date
    ){}
}