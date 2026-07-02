import { IsNotEmpty, IsNumber, IsString, Length, length, Min } from "class-validator";

export class CreateProductDto {
    @IsNotEmpty()
    @Length(2, 150)
    @IsString()
    name!: string; 

    @IsNotEmpty()
    @Min(0)
    @IsNumber()
    price!: number;

    @IsString()
    @IsNotEmpty()
    color!: string;
}