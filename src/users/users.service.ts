import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
constructor(@InjectRepository(User) private userRepo: Repository<User>)
  {

  }

  create(email:string, password:string)
  {
      const user = this.userRepo.create({email, password})
      return this.userRepo.save(user)
  }

  findOne(id:number)
  {
     if(!id)
     {
      return null
     }
     return this.userRepo.findOneBy({id})
  }

  find(email:string)
  {
    return this.userRepo.find({ where: { email } })
  }

  async update(id:number, attr : Partial<User>)
  {
      let user = await this.findOne(id)
      if(!user)
      {
        throw new Error("There is no user exist")
      }
      Object.assign(user, attr)
      return this.userRepo.save(user)
  }

  async remove(id:number)
  {
      let user = await this.findOne(id)
      if(!user)
      {
        throw new Error("There is no user exist")
      }
      return this.userRepo.remove(user)
  }

}
