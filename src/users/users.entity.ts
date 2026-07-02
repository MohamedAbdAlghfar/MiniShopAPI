import { Product } from "src/products/products.entity";
import { Review } from "src/reviews/reviews.entity";
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

enum userType {
    ADMIN = 'admin',
    USER = 'user',
}

@Entity({name: "users"})
export class User {

@PrimaryGeneratedColumn()  
id!: number;

@Column()
name!: string; 

@Column()
email!: string;

@Column()
password!: string;

@Column()
age!: number;

@Column({type: 'enum', default: userType.USER, enum: userType})
userType!: userType;

@Column({default: false})
isaccountVerified!: boolean; 

@CreateDateColumn({type: "timestamp", default: () => "CURRENT_TIMESTAMP(6)"})
createdAt!: Date;


@UpdateDateColumn({type: "timestamp", default: () => "CURRENT_TIMESTAMP(6)", onUpdate: "CURRENT_TIMESTAMP(6)"})
updatedAt!: Date;

@OneToMany(() => Review, (review) => review.user)
reviews!: Review[];

@OneToMany(() => Product, (product) => product.user)
products!: Product[];

}