import { Module } from '@nestjs/common';
import { ProductModule } from './products/products.module';
import { UserModule } from './users/users.module';
import { ReviewModule } from './reviews/reviews.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './products/products.entity';
import { User } from './users/users.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Review } from './reviews/reviews.entity';


@Module({
    imports: [ProductModule, UserModule, ReviewModule, TypeOrmModule.forRootAsync({
    inject: [ConfigService],
    useFactory: (config: ConfigService) => {
        return {
        type: 'postgres',
        database: config.get<string>("DB_DATABASE"),
        host: 'localhost',
        port: config.get<number>("DB_PORT"), 
        username: config.get<string>("DB_USERNAME"),
        password: config.get<string>("DB_PASSWORD"),
        synchronize: process.env.NODE_ENV !== 'production',
        entities: [Product, User, Review],

        }
    }
    }),
ConfigModule.forRoot({
    isGlobal: true,
    envFilePath: '.env.development'
})]
})
export class AppModule {}
