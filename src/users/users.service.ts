import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { Repository } from "typeorm";
import { User } from "./users.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { createUserDto } from "./dtos/create-user.dto";
import { updateUserDto } from "./dtos/update-user.dto";
import bcrypt from "node_modules/bcryptjs";
import { loginDto } from "./dtos/login.dto";
import { dot } from "node:test/reporters";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class UserService {

constructor(@InjectRepository(User) private readonly userRepo: Repository<User>, 
private readonly jwtService: JwtService
){}

// Get All Users
getAllUsers(){
return this.userRepo.find();  
} 

// Create User
public createUser(dto: createUserDto){
const newUser = this.userRepo.create(dto);
return this.userRepo.save(newUser);  
}

// Get Single User
public getSingleUser(id: number){
const user = this.userRepo.findOne({where: {id}})
if(!user) throw new NotFoundException("this id not found");
return user;
}

// Update User
public async updateUser(id: number, dto: updateUserDto){
const user = await this.userRepo.findOne({where: {id}})
if(!user) throw new NotFoundException("this id not found");
user!.name = dto.name ?? user!.name;
user!.email = dto.email ?? user!.email;
user!.password = dto.password ?? user!.password;
user!.age = dto.age ?? user!.age;
return this.userRepo.save(user); 
}

// Delete User
public async deleteUser(id: number){
const user = await this.userRepo.findOne({where: {id}})
if(!user) throw new NotFoundException("this id not found");
this.userRepo.remove(user);
return {message: "user deleted successfully"};
}

// Register
public async Register(dto: createUserDto){
const {name, email, password, age} = dto;
const userInDB = await this.userRepo.findOne({where: {email}});
if(userInDB) throw new BadRequestException("this email is already exist");
const salt = await bcrypt.genSalt(10);
const newPassword = await bcrypt.hash(password, salt);
const user = this.userRepo.create({
    name,
    email,
    password: newPassword,
    age
});
this.userRepo.save(user);
const payload = {id: user.id, userType: user.userType};
const accessToken = this.generateJWTToken(payload);
return { accessToken };
}

// Login
public async Login(dto: loginDto){
const {email, password} = dto;
const userInDB = await this.userRepo.findOne({where: {email}});
if(!userInDB) throw new BadRequestException("invalid email or password");
const validPass = await bcrypt.compare(password,userInDB.password);
if(!validPass) throw new BadRequestException("invalid email or password");
const payload = {id: userInDB.id, userType: userInDB.userType};
const accessToken = this.generateJWTToken(payload);
return { accessToken };

}

// Get current User
public getCurrentUser(id: number){
const user = this.userRepo.findOne({where: {id}});
return user;
}


private generateJWTToken(payload){
return this.jwtService.sign(payload)
}


}