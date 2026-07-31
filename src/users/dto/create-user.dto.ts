import { IsString, IsNotEmpty, IsEmail, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Role } from '@prisma/client';

export class CreateUserDto {
  @ApiProperty({ example: 'juan@addu.edu.ph', description: 'The user email address' })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({ example: 'Juan Dela Cruz', description: 'The user full name' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiPropertyOptional({ enum: Role, default: Role.TENANT, description: 'ADMIN or TENANT' })
  @IsEnum(Role)
  @IsOptional()
  role?: Role;
}