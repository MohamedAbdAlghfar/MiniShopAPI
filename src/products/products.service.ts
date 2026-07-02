import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProductDto } from "./dtos/create-product.dto";
import { UpdateProductDto } from "./dtos/update-product.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Product } from "./products.entity";
import { Repository } from "typeorm";

@Injectable()
export class ProductService {

constructor(@InjectRepository(Product) private readonly productRepo: Repository<Product> ){}

// Get All Products    
public getAllProducts(){
    return this.productRepo.find();
}

// Create Product
public createProduct(dto: CreateProductDto){
const newProduct = this.productRepo.create(dto);
return this.productRepo.save(newProduct);  
}

// Get Single Product
public getSingleProduct(id: number){
const product = this.productRepo.findOne({where: {id}})
if(!product) throw new NotFoundException("this id not found");
return product;
}

// Update Product
public async updateProduct(id: number, dto: UpdateProductDto){
const product = await this.productRepo.findOne({where: {id}})
if(!product) throw new NotFoundException("this id not found");
product!.name = dto.name ?? product!.name;
product!.color = dto.color ?? product!.color;
product!.price = dto.price ?? product!.price;
return this.productRepo.save(product); 
}

// Delete Product
public async deleteProduct(id: number){
const product = await this.productRepo.findOne({where: {id}})
if(!product) throw new NotFoundException("this id not found");
this.productRepo.remove(product);
return {message: "product deleted successfully"};
}


}