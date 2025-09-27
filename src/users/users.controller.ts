import {
    Body, Controller,
    Post, Get, Param, Query, Delete, Patch, 
    NotFoundException,
    // UseInterceptors,
    UseGuards,
    Session
} from '@nestjs/common';
import { CreatUserDTO } from './dtos/create-user.dto';
import { UpdateUserDTO } from './dtos/update-user.dto';
import { UsersService } from './users.service';
import { serialize } from 'src/interceptors/serialize.interceptor';
import { UserDTO } from './dtos/user.dto';
import { AuthService } from './auth.service';
import { CurrentUser } from './decorators/current-users.decorator';
// import { CurrentUserIntercepter } from './interceptors/current-user.interceptor';
import { User } from './user.entity';
import { AuthGuard } from 'src/guards/AuthGuard';

@Controller('auth')
@serialize(UserDTO)
// @UseInterceptors(CurrentUserIntercepter)
export class UsersController {

    constructor(private userService: UsersService, private authService:AuthService) { }
    

    @Get('/whoami')
    @UseGuards(AuthGuard)
   async whoAmI(@CurrentUser() user:User)
    {
        return user
    }

    // async whoAmI(@Session() session:any)
    // {
    //     console.log("session.userId", session.userId)
    //    return await this.userService.findOne(parseInt(session.userId))
    // }

    @Post('/signout')
    async signoutUser( @Session() session:any) {
        session.userId = null
        return "user signed out"
    }

    
    
    @Post('/signup')
    async createUser(@Body() body: CreatUserDTO, @Session() session:any) {
        const user = await this.authService.signup(body.email, body.password)
        session.userId = user.id
        return user
    }

    @Post('/signin')
    async loginUser(@Body() body: CreatUserDTO, @Session() session:any) {
        const user = await this.authService.signin(body.email, body.password)
        session.userId = user.id
        return user
    }


    @Get('/color/:color')
    setColour(@Param('color') color: string, @Session() session: any)
    {
        session.color = color;
    }

    
    @Get('/color')
    getColour( @Session() session: any)
    {
        return session.color;
    }

    @Get('/:id')
    async findUser(@Param('id') id: string) {
        const user = await this.userService.findOne(parseInt(id))
        if (!user) {
            throw new NotFoundException("User not found")
        }
        return user
    }

    @Get()
    find(@Query('email') email: string) {
        return this.userService.find(email)
    }

    @Delete('/:id')
    delete(@Param('id') id: string) {
        return this.userService.remove(parseInt(id))
    }

    @Patch('/:id')
    update(@Param('id') id: string, @Body() body: UpdateUserDTO) {
        return this.userService.update(parseInt(id), body)
    }



}
