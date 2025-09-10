export class UserAlreadyExistsError extends Error{
    constructor (){
        super('Esse Email ja existe')
    }
}