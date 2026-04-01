import { BadRequestException, Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { AuthService } from './auth/auth.service';
import { User } from './modules/user/entities/user.entity';
import { Roles } from './common/decorators/roles.decorator';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';
import { Student } from './modules/student/entities/student.entity';

@Controller("user")
export class AppController {
  constructor(
    private readonly authService: AuthService
  ) { }

  @Post('login')
  login(@Body() body: any) {
    return this.authService.login(body);
  }
   @Post('refresh')
  refresh(@Body() body: any) {
    return this.authService.refresh(body);
  }

  @Post('register')
  @Roles('admin')
  async register(@Body() body: any): Promise<Student> {
if (!body.email || !body.password || !body.role) {
      throw new BadRequestException('Email, password, and role are required');
    }
    return this.authService.register(body);

  }

  @Put('update/:id')
  @Roles('user')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async update(@Param('id') id: number,
    @Body() body: any): Promise<User> {
    return this.authService.updateuser(id, body);
  }

  @Delete('delete/:id')
  async delete(@Param('id') id: number): Promise<User> {
    return this.authService.deleteuser(id,);
  }
}
