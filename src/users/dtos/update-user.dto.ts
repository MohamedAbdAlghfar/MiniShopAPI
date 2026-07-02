import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator";

export class updateUserDto {

@IsString()
@IsNotEmpty()   
@IsOptional() 
name?: string;

@IsString()
@IsNotEmpty()
@IsOptional()
email?: string;

@IsString()
@IsNotEmpty()
@IsOptional()
password?: string;

@IsNumber()
@IsNotEmpty()
@Min(0)
@IsOptional()
age?: number;



}