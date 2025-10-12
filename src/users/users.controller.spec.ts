import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { AuthService } from './auth.service';
import { User } from './user.entity';
import { NotFoundException } from '@nestjs/common';

describe('UsersController', () => {
  let controller: UsersController;
  let fakeUserService : Partial<UsersService>;
  let fakeAuthService : Partial<AuthService>;

  beforeEach(async () => {
    fakeAuthService = {
      signin : (email:string, password:string)=>{
        return Promise.resolve({id:2, email, password} as User)
      },
      // signup: ()=>{}
    }
    fakeUserService = {
      findOne : (id:number)=>{
        return Promise.resolve({id:1, email:"raem@gamil.com", password:"ewrer"} as User)
      },
      find: (email:string)=>{
        return Promise.resolve([{id:1, email:email, password:"ewrer"} as User])
      },
      // remove: ()=>{},
      // update : ()=>{}
    }
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{provide: UsersService, useValue: fakeUserService}, {provide:AuthService, useValue:fakeAuthService}]
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findalluser by the mail passed to it', async()=>{
    
    const users = await controller.find("ramesh@ram.com")
     expect(users.length).toEqual(1)
     expect(users[0].email).toEqual("ramesh@ram.com")
  })

   it('find the user by id', async()=>{
      const user  = await controller.findUser('1')
      expect(user).toBeDefined()
   })

    it('findUser throws an error if user with given id is not found', async () => {
    fakeUserService.findOne = () => null;
    await expect(controller.findUser('1')).rejects.toThrow(NotFoundException);
  });

    it('singing in update the session', async()=>{

      let session = {userId:3}

      const user = await controller.loginUser({email:"rames@gmail.com",password:"ramesh@123"}, session)

      expect(user.id).toEqual(2)
      expect(session.userId).toEqual(2)

    })
});
