
import { Test } from "@nestjs/testing";
import { AuthService } from "./auth.service";
import { UsersService } from "./users.service";
import { User } from "./user.entity";
import { BadRequestException, NotFoundException } from "@nestjs/common";



describe('Auth Services', () => {
    let service: AuthService;
    let fakeUserService: Partial<UsersService>
    let users : User[] = []
    beforeEach(async () => {
        fakeUserService = {
            find: (email:string)=>{
             const filteredUsers = users.filter(user=> user.email === email)
             return Promise.resolve(filteredUsers)
            },
            create: (email: string, password: string) =>{
                const user = { id: Math.floor(Math.random()*99999), email, password } as User
                users.push(user)
                return Promise.resolve(user)
            } 
        }
        const module = await Test.createTestingModule({
            providers: [AuthService, {
                provide: UsersService,
                useValue: fakeUserService
            }]
        }).compile()
        service = module.get(AuthService)
    })

    it('intiating the authentication service ', async () => {


        expect(service).toBeDefined()
    })

    it('tested the signup method will create the proper hash', async () => {
        const user = await service.signup("ramesh@gmial.com", "asdd")
        expect(user.password).not.toBe('asdd')
        const [salt, hash] = user.password.split('.')
        expect(salt).toBeDefined()
        expect(hash).toBeDefined()
    }
    )

    it('check already existed email', async () => {

        fakeUserService.find = () => Promise.resolve([{ id: 1, email: "ra@gami.com", password: "asdd" } as User])

        await expect(
            service.signup('asdflkj@asdlfkj.com', 'passdflkj'),
        ).rejects.toThrow(BadRequestException);

    })

    it('check signin when user not existed', async()=>{

        await expect(
            service.signin("dafadf@gamil.com", 'sadfad')
        ).rejects.toThrow(NotFoundException)
    })

    it('siging: password is not correct', async()=>{

         fakeUserService.find = () => Promise.resolve([{ id: 1, email: "ra2@gami.com", password: "asdd" } as User])

     await expect(
            service.signin('asdflkj@asdlfkj.com', 'passdflkj'),
        ).rejects.toThrow(BadRequestException);
    })

    it('siging: password is  correct', async()=>{

           await service.signup('asdflkj@asdlfkj.com', 'passdflkj')
           const user = await service.signin('asdflkj@asdlfkj.com', 'passdflkj')
           expect(user).toBeDefined()
       
    })
})

