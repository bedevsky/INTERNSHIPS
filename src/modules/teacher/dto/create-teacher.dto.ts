import { IsEmail, IsNotEmpty, Min, MinLength } from "class-validator";
import { Not } from "typeorm";

export class CreateTeacherDto {
  @IsNotEmpty()
  firstName: string;

  @IsNotEmpty()
  lastName: string;
  @IsNotEmpty()
  @IsEmail()
  email: string;
  @IsNotEmpty()
  @MinLength(6)
  password: string;
  @IsNotEmpty()
  department: string;
  @IsNotEmpty()
  phone: string;

}