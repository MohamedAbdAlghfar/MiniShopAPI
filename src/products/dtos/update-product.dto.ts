import { IsNotEmpty, IsNumber, IsString, Length, IsOptional, Min } from "class-validator";

export class UpdateProductDto {
    @IsNotEmpty()
    @Length(2, 150)
    @IsString()
    @IsOptional()
    name!: string;

    @IsNotEmpty()
    @Min(0)
    @IsNumber()
    @IsOptional()
    price!: number;

    @IsString()
    @IsNotEmpty()
    @IsOptional()
    color?: string;
}