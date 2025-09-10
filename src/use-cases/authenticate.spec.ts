import { InMemoryUsersRepository } from "@/repositories/in-memory/in-memory-users-repository.js"
import { expect, describe, it, beforeEach } from "vitest"
import { hash } from "bcryptjs"
import { AuthenticateUseCase } from "./authenticate.js"
import { InvalidCredentialsError } from "./erros/invalid-credentials-error.js"


let usersRepository: InMemoryUsersRepository
let sut: AuthenticateUseCase


describe('Authenticate use case', () => {
    beforeEach(()=>{
        usersRepository = new InMemoryUsersRepository()
        sut = new AuthenticateUseCase(usersRepository)
    })
    
    it('should be able to authenticate ', async () => {


        await usersRepository.create({
            name: "john Doe",
            email: "Jonhdoe@example.com",
            password_hash: await hash('123456', 6),
        })

        const { user } = await sut.execute({
            email: "Jonhdoe@example.com",
            password: "123456"
        })

        expect(user.id).toEqual(expect.any(String))
    })

    it('should not be able to authenticate with wrong email ', async () => {


        expect(() =>
            sut.execute({
                email: "Jonhdoe@example.com",
                password: "123456"
            })).rejects.toBeInstanceOf(InvalidCredentialsError)
        
        })

    it('should not be able to authenticate with wrong password ', async () => {

        await usersRepository.create({
            name: "john Doe",
            email: "Jonhdoe@example.com",
            password_hash: await hash('123963', 6),
        })

        expect(() =>
            sut.execute({
                email: "Jonhdoe@example.com",
                password: "123456"
            })).rejects.toBeInstanceOf(InvalidCredentialsError)
        
        })        
})