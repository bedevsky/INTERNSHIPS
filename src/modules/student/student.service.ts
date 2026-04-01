import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { UpdateStudentDto } from './dto/update-student.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../user/entities/user.entity';
import { Repository } from 'typeorm/repository/Repository';
import { Student } from './entities/student.entity';
import { hashPassword } from 'src/common/utils/hash-password';
import { PaginationParams } from 'src/common/paginations/pagination.param';
import { getPagination } from 'src/common/paginations/pagination';
import { CreateStudentDto } from './dto/create-student.dto';
import { Company } from '../companies/entities/company.entity';
import { Teacher } from '../teacher/entities/teacher.entity';
import { Internship } from '../internships/entities/internship.entity';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Company)
    private companyRepository: Repository<Company>,
    @InjectRepository(Teacher)
    private teacherRepository: Repository<Teacher>,
    @InjectRepository(Internship)
    private internshipRepository: Repository<Internship>,
  ) { }
async create(dto: CreateStudentDto): Promise<Student> {
  const existingUser = await this.userRepository.findOne({
    where: { email: dto.student_code },
  });

  if (existingUser) {
    throw new BadRequestException("Student already exists");
  }

  // 🔐 password เริ่มต้น = student_code
  const hashedPassword = await hashPassword(dto.student_code);

  const user = this.userRepository.create({
    email: dto.student_code,
    password: hashedPassword,
    role: "student",
    isFirstLogin: true, // ✅ สำคัญมาก
  });

  const savedUser = await this.userRepository.save(user);

  const student = this.studentRepository.create({
    student_code: dto.student_code,
    firstname: dto.firstName,
    lastname: dto.lastName,
    class: dto.class,
    academic_year: dto.academic_year,
    phone: dto.phone,
    user: savedUser,
    major: { id: dto.majorId },
  });

  return await this.studentRepository.save(student);
}
  async findAll(query: PaginationParams) {

    const { page, limit, skip } = getPagination(query);
    const [students, total] = await this.studentRepository.findAndCount({
      relations: ['user'],
      skip,
      take: limit,
      order: {
        id: 'DESC',
      },
    });

    return {
      meta: {
        total,
        page,
        limit,
        totalPage: Math.ceil(total / limit),
      },
      data: students,
    };
  }
  async getProfile(user: any) {

    const student = await this.studentRepository.findOne({
      where: { user: { id: user.id } },
      relations: ['user'],
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    return student;
  }

  async findOne(id: number) {
    const student = await this.studentRepository.findOne(
      { where: { id }, relations: ['user'] });
    if (!student) {
      throw new NotFoundException('Student not found');
    }
    return student;
  }

  async update(id: number, updateStudentDto: UpdateStudentDto) {
    const student = await this.studentRepository.findOne(
      { where: { id }, relations: ['user'] });
    if (!student) {
      throw new NotFoundException('Student not found');
    }
    return this.studentRepository.save({ ...student, ...updateStudentDto });
  }

  async remove(id: number) {
    const student = await this.studentRepository.findOne({ where: { id } });
    if (!student) {
      throw new NotFoundException('Student not found');
    }
    return this.studentRepository.remove(student);
  }
}
