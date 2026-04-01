import { IsEmail, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { Type } from "class-transformer";

export class CreateStudentDto {
  @IsString()
  @IsNotEmpty()
  student_code: string;

  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsString()
  @IsNotEmpty()
  class: string;

  @Type(() => Number)
  @IsNumber()
  academic_year: number;

  @IsString()
  phone: string;

  @IsEmail() 
  email: string;
  @IsString()
  password: string;

  @Type(() => Number)
  @IsNumber()
  majorId: number;
}