import { InMemoryUsersRepository } from "@/repositories/in-memory/in-memory-users-repository.js"
import { expect, describe, it, beforeEach } from "vitest"
import { hash } from "bcryptjs"
import { GetUserProfileUseCase } from "./get-user-profile.js"
import { ResourceNotFoundError } from "./erros/resource-not-found-error.js"


let usersRepository: InMemoryUsersRepository
let sut: GetUserProfileUseCase


describe('Get User Profile use case', () => {
    beforeEach(() => {
        usersRepository = new InMemoryUsersRepository()
        sut = new GetUserProfileUseCase(usersRepository)
    })

    it('should be able to get user profile', async () => {


        const createdUser = await usersRepository.create({
            name: "john Doe",
            email: "Jonhdoe@example.com",
            password_hash: await hash('123456', 6),
        })

        const { user } = await sut.execute({
            userId: createdUser.id
        })

        expect(user.id).toEqual(expect.any(String))
        expect(user.name).toEqual("john Doe")
    })

    it('should not be able to get user profile with wrong id ', async () => {


        expect(() =>
            sut.execute({
                userId:"não existe esse ID"
            })).rejects.toBeInstanceOf(ResourceNotFoundError)

    })
})