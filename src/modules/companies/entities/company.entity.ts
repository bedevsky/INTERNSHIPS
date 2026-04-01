import { Internship } from "src/modules/internships/entities/internship.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Company {
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    name: string;
    @Column()
    address: string;
    @Column()
    phone: string;
    @Column()
    email: string;
    @OneToMany(() => Internship, internship => internship.company)
    internships: Internship[];
}
