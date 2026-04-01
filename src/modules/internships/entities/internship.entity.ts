import { Entity, Column, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Company } from "src/modules/companies/entities/company.entity";
import { Student } from "src/modules/student/entities/student.entity";
import { Teacher } from "src/modules/teacher/entities/teacher.entity";

@Entity()
export class Internship {

  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Student, student => student.internships)
  @JoinColumn({ name: 'student_id' })
  student: Student;

  @ManyToOne(() => Company, company => company.internships)
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @ManyToOne(() => Teacher, teacher => teacher.internships)
  @JoinColumn({ name: 'teacher_id' })
  teacher: Teacher;

  @Column({ type: 'date' })
  start_date: Date;

  @Column({ type: 'date' })
  end_date: Date;
}