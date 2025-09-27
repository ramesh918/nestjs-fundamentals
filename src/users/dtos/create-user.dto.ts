import { IsEmail, IsString } from "class-validator";

export class CreatUserDTO {
    @IsEmail()
    email: string;

    @IsString() 
    password: string
}