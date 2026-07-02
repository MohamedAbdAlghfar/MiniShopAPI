import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator";

export class createUserDto {

@IsString()
@IsNotEmpty()    
name!: string;

@IsString()
@IsNotEmpty()
@IsEmail()
email!: string;

@IsString()
@IsNotEmpty()
password!: string;

@IsNumber()
@IsNotEmpty()
@Min(0)
@IsOptional()
age!: number;
 










}