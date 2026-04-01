import { Module } from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../user/entities/user.entity';
import { Student } from './entities/student.entity';
import { Internship } from '../internships/entities/internship.entity';
import { Teacher } from '../teacher/entities/teacher.entity';
import { Company } from '../companies/entities/company.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Student,User,Company,Teacher,Internship]),
  ],
  controllers: [StudentController],
  providers: [StudentService],
})
export class StudentModule {}
