import { Injectable } from '@nestjs/common';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { Company } from './entities/company.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectRepository(Company)
    private companyRepository: Repository<Company>,
  ) { }
async create(createCompanyDto: CreateCompanyDto) {
  const existingCompany = await this.companyRepository.findOne({
    where: { name: createCompanyDto.name },
  });

  // ✔ ถ้ามีแล้ว → return เลย
  if (existingCompany) {
    return existingCompany;
  }

  // ✔ ถ้าไม่มี → สร้างใหม่
  const company = this.companyRepository.create(createCompanyDto);
  return await this.companyRepository.save(company);
}

  findAll() {
    return `This action returns all companies`;
  }

  findOne(id: number) {
    return `This action returns a #${id} company`;
  }

  update(id: number, updateCompanyDto: UpdateCompanyDto) {
    return `This action updates a #${id} company`;
  }

  remove(id: number) {
    return `This action removes a #${id} company`;
  }
}
