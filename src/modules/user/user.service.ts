import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm/repository/Repository';
import { InjectRepository } from '@nestjs/typeorm';
import { hashPassword } from 'src/common/utils/hash-password';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}
async createAdmin( createUserDto: CreateUserDto) {
  // 🔍 check ซ้ำ
  const existing = await this.userRepo.findOne({
    where: { username: "admin" },
  });

  if (existing) {
    return {
      message: "Admin already exists",
      user: existing,
    };
  }

  // 🔐 hash password
  const hashedPassword = await hashPassword("admin123");

  // 👤 create admin
  const newAdmin = this.userRepo.create({
    username: "admin",
    password: hashedPassword,
    role: "admin",
    isFirstLogin: false,
  });

  return await this.userRepo.save(newAdmin);
}

  findAll() {
    return `This action returns all user`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
