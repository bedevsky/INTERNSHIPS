import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn, OneToMany, ManyToOne } from "typeorm";
import { User } from "src/modules/user/entities/user.entity";
import { Internship } from "src/modules/internships/entities/internship.entity";
import { Major } from "src/modules/major/entities/major.entity";

@Entity()
export class Student {

  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  student_code: string;
  @Column()
  firstname: string;
  @Column()
  lastname: string;

  @Column()
  class: string;

  @Column()
  academic_year: number;

  @Column()
  phone: string;
  @OneToMany(() => Internship, internship => internship.student)
  internships: Internship[];
  @OneToOne(() => User, { cascade: true })
  @JoinColumn()
  user: User;
  @ManyToOne(() => Major, major => major.students)
  major: Major;

}