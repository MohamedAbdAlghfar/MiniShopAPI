import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put, Req, UseGuards } from "@nestjs/common";
import { UserService } from "./users.service";
import { createUserDto } from "./dtos/create-user.dto";
import { updateUserDto } from "./dtos/update-user.dto";
import { loginDto } from "./dtos/login.dto";
import { AuthGuard } from "./guards/current-user.guard";
import { CurrentUser } from "./decorators/current-user.decoratoe";

@Controller("api/users")
export class UserController {

constructor(private readonly userService: UserService ){}

// Get All Users
@Get()
getAllUsers(){
return this.userService.getAllUsers();  
} 

// Create User
@Post()
public createUser(@Body() body: createUserDto){
return this.userService.createUser(body);  
}

// Update User
@Put(":id")
public async updateUser(@Param("id", ParseIntPipe) id: number, @Body() body: updateUserDto){
return this.userService.updateUser(id, body); 
}

// Delete User
@Delete(":id")
public async deleteUser(@Param("id", ParseIntPipe) id: number){
return this.userService.deleteUser(id);
}

// Register
@Post("auth/register")
public Register(@Body() body: createUserDto){
return this.userService.Register(body);
}

// Get current User
@Get("current-user")
@UseGuards(AuthGuard)
public getCurrentUser(@CurrentUser() payload){
return this.userService.getCurrentUser(payload.id);
}

// Login
@Post("auth/login")
@HttpCode(HttpStatus.OK)
public Login(@Body() body: loginDto){
return this.userService.Login(body);
}

// Get Single User
@Get(":id")
public getSingleUser(@Param("id", ParseIntPipe) id: number){
return this.userService.getSingleUser(id);
}

}