
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { Teacher } from './entities/teacher.entity';
import { Repository } from 'typeorm/repository/Repository';
import { User } from '../user/entities/user.entity';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { hashPassword } from 'src/common/utils/hash-password';
import { PaginationParams } from 'src/common/paginations/pagination.param';
import { getPagination } from 'src/common/paginations/pagination';

@Injectable()
export class TeacherService {
  constructor(
    @InjectRepository(Teacher)
    private teacherRepository: Repository<Teacher>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) { }
  async create(createTeacherDto: any): Promise<Teacher> {

    const existingUser = await this.userRepository.findOne({
      where: { email: createTeacherDto.email }
    });

    if (existingUser) {
      throw new NotFoundException('Email already exists');
    }

    const hashedPassword = await hashPassword(createTeacherDto.password);

    const Newuser = this.userRepository.create({
      email: createTeacherDto.email,
      password: hashedPassword,
      role: 'user',

    });

    const savedUser = await this.userRepository.save(Newuser);

    const teacher = this.teacherRepository.create({
      department: createTeacherDto.department,
      phone: createTeacherDto.phone,
      user: savedUser
    });

    return await this.teacherRepository.save(teacher);
  }

  async findAll(query: PaginationParams) {

    const { page, limit, skip } = getPagination(query);

    const [teachers, total] = await this.teacherRepository.findAndCount({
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
      data: teachers,
    };
  }
  async findOne(id: number) {
    const teacher = await this.teacherRepository.findOne({ where: { id }, relations: ['user'] });
    return teacher;
  }

  async update(id: number, updateTeacherDto: UpdateTeacherDto) {
    const teacher = await this.teacherRepository.findOne({ where: { id }, relations: ['user'] });
    if (!teacher) {
      throw new NotFoundException('Teacher not found');
    }
    return this.teacherRepository.save({ ...teacher, ...updateTeacherDto });
  }

  async remove(id: number) {
    const teacher = await this.teacherRepository.findOne({ where: { id }, relations: ['user'] });
    if (!teacher) {
      throw new NotFoundException('Teacher not found');
    }
    return this.teacherRepository.remove(teacher);
  }
}
