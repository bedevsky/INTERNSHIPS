import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/modules/user/entities/user.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { Role } from 'src/common/enums/role.enum';
import { Student } from 'src/modules/student/entities/student.entity';
import { Teacher } from 'src/modules/teacher/entities/teacher.entity';
import { comparePassword } from 'src/common/utils/compare-password';
import { hashPassword } from 'src/common/utils/hash-password';
import { generateAccessToken, generateRefreshToken } from 'src/common/utils/generate-token';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private _userRepository: Repository<User>,
    private _jwtService: JwtService,
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
    @InjectRepository(Teacher)
    private teacherRepository: Repository<Teacher>,
  ) { }

async login(dto: any) {
  const user = await this._userRepository.findOne({
    where: { username: dto.student_code }, // ✅
  });

  if (!user) {
    throw new UnauthorizedException("Invalid student code");
  }

  const isMatch = await comparePassword(dto.password, user.password);

  if (!isMatch) {
    throw new UnauthorizedException("Invalid password");
  }

  return {
    user,
    mustChangePassword: user.isFirstLogin,
  };
}

async changePassword(userId: number, newPassword: string) {
  const user = await this._userRepository.findOne({
    where: { id: userId },
  });

  if (!user) {
    throw new NotFoundException("User not found");
  }

  user.password = await hashPassword(newPassword);
  user.isFirstLogin = false;

  return await this._userRepository.save(user);
}
  async refresh(body: any) {
    try {
      const payload = this._jwtService.verify(body.refresh_token, {
        secret: 'REFRESH_SECRET'
      });

      return {
        access_token: this._jwtService.sign({
          sub: payload.sub,
          email: payload.email,
          role: payload.role
        }, {
          secret: 'ACCESS_SECRET',
          expiresIn: '15m'
        })
      };

    } catch (e) {
      throw new UnauthorizedException('invalid refresh token');
    }
  }


  async register(body: any): Promise<any> {

    if (!Object.values(Role).includes(body.role)) {
      throw new BadRequestException('role must be student or teacher');
    }

    const existingUser = await this._userRepository.findOne({
      where: { email: body.email },
    });

    if (existingUser) {
      throw new UnauthorizedException('Email already exists');
    }

    const hashedPassword = await hashPassword(body.password);

    const user = new User();
   
    user.email = body.email;
    user.password = hashedPassword;

    const savedUser = await this._userRepository.save(user);

    // student
    if (body.role === Role.USER) {

      const student = new Student();
      student.user = savedUser;
      student.student_code = body.student_code;
      student.major = body.major;
      student.academic_year = body.academic_year;
      student.phone = body.phone;

      return await this.studentRepository.save(student);
    }

    // teacher
    if (body.role === Role.ADMIN) {

      const teacher = new Teacher();
      teacher.user = savedUser;
      teacher.department = body.department;
      teacher.phone = body.phone;

      return await this.teacherRepository.save(teacher);
    }

  }
  async updateuser(id: number, body: any): Promise<User> {
    const user = await this._userRepository.findOne({ where: { id } });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    user.email = body.email;

    return await this._userRepository.save(user);
  }

  async deleteuser(id: number): Promise<User> {
    const user = await this._userRepository.findOne({ where: { id } });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return await this._userRepository.remove(user);
  }
}