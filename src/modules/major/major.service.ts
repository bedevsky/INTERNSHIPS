import { Injectable } from '@nestjs/common';
import { CreateMajorDto } from './dto/create-major.dto';
import { UpdateMajorDto } from './dto/update-major.dto';
import { In, Repository } from 'typeorm';
import { Major } from './entities/major.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class MajorService {
  constructor(
    @InjectRepository(Major)
    private majorRepository: Repository<Major>,
  ) { }
  create(createMajorDto: CreateMajorDto) {
   const major = this.majorRepository.create(createMajorDto);
   return this.majorRepository.save(major);
  }

  findAll() {
    return this.majorRepository.find();
  }

  findOne(id: number) {
    return `This action returns a #${id} major`;
  }

  update(id: number, updateMajorDto: UpdateMajorDto) {
    return `This action updates a #${id} major`;
  }

  remove(id: number) {
    return `This action removes a #${id} major`;
  }
}
