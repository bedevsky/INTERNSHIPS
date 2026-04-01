import { Internship } from "src/modules/internships/entities/internship.entity";
import { User } from "src/modules/user/entities/user.entity";
import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
@Entity()
export class Teacher {
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    department: string;
    @Column()
    phone: string;
    @OneToOne(() => User)
    @JoinColumn({ name: "userId" })
    user: User;
    @OneToMany(() => Internship, internship => internship.teacher)
    internships: Internship[];
}
