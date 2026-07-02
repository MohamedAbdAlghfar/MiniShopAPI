import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { CreateProductDto } from "./dtos/create-product.dto";
import { UpdateProductDto } from "./dtos/update-product.dto";
import { ProductService } from "./products.service";

@Controller("api/products")
export class ProductController {

constructor(private readonly productService: ProductService){}

// Get All Products    
@Get()
public getAllProducts(){
    return this.productService.getAllProducts();
}

// Create Product
@Post()
public createProduct(@Body() body: CreateProductDto){
return this.productService.createProduct(body);
}

// Get Single Product
@Get(":id")
public getSingleProduct(@Param('id', ParseIntPipe) id: number){
return this.productService.getSingleProduct(id);
}

// Update Product
@Put(":id")
public updateProduct(@Param('id', ParseIntPipe) id: number, @Body() Body: UpdateProductDto){
return this.productService.updateProduct(id, Body);
}

// Delete Product
@Delete(":id")
public deleteProduct(@Param('id', ParseIntPipe) id: number){
return this.productService.deleteProduct(id);
}


}