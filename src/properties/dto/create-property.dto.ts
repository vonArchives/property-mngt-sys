import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePropertyDto {
  @ApiProperty({ example: 'Davao Homes', description: 'Name of the property' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'Juan 23 Street', description: 'Address Details' })
  @IsString()
  @IsNotEmpty()
  address!: string;

  @ApiPropertyOptional({ example: 'Modern 10 Story Building', description: 'Optional details' })
  @IsString()
  @IsOptional()
  description?: string;
}