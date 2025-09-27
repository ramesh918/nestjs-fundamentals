import { NestInterceptor, ExecutionContext, Injectable, CallHandler } from "@nestjs/common";
import { UsersService } from "../users.service";



@Injectable()
export class CurrentUserIntercepter implements NestInterceptor {


    constructor(private usersService : UsersService){}

    async intercept(context: ExecutionContext, handler: CallHandler): Promise<any> {

        const request = context.switchToHttp().getRequest()
        const { userId } = request.session || {};
        console.log("Userid", userId)
        if(userId){
            const user = await this.usersService.findOne(parseInt(userId))
            request.currentUser = user
        }

    return handler.handle()
        
    }

}