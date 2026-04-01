import { Student } from "src/modules/student/entities/student.entity";
import { Teacher } from "src/modules/teacher/entities/teacher.entity";
import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;
  @Column({ default: true })
  isFirstLogin: boolean;

  @Column()
  role: string;

  @OneToOne(() => Student, (student) => student.user)
  student: Student;
  @OneToOne(() => Teacher, (teacher) => teacher.user)
  teacher: Teacher;

}
