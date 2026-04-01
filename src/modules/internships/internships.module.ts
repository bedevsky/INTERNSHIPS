import { Module } from '@nestjs/common';
import { InternshipsService } from './internships.service';
import { InternshipsController } from './internships.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Internship } from './entities/internship.entity';
import { CompaniesModule } from '../companies/companies.module'; // ✅ import module

@Module({
  imports: [
    TypeOrmModule.forFeature([Internship]), // ✅ ใช้เฉพาะตัวเอง
    CompaniesModule, // 🔥 สำคัญมาก
  ],
  controllers: [InternshipsController],
  providers: [InternshipsService],
})
export class InternshipsModule {}