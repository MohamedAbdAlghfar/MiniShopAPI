import { forwardRef, Module } from "@nestjs/common";
import { UserController } from "./users.controller";
import { UserService } from "./users.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./users.entity";
import { JwtModule } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";

@Module({
    controllers: [UserController],
    providers: [UserService],
    imports: [TypeOrmModule.forFeature([User]),
     JwtModule.registerAsync({
        inject: [ConfigService],
        useFactory: (config: ConfigService) => {
            return{
                global: true,
                secret: config.get<string>("JWT_SECRET"),
                signOptions: { expiresIn: config.get<number>("JWT_EXPIRES_IN") }
            }
        }
    })],   
})
export class UserModule {}  