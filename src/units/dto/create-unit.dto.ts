import { IsString, IsNotEmpty, IsNumber, IsBoolean, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUnitDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'The UUID of the Property' })
  @IsUUID()
  @IsNotEmpty()
  propertyId!: string;

  @ApiProperty({ example: 'A-101', description: 'The unit number or label' })
  @IsString()
  @IsNotEmpty()
  unitNumber!: string;

  @ApiProperty({ example: 1500.50, description: 'The monthly rent price' })
  @IsNumber()
  @IsNotEmpty()
  price!: number;

  @ApiPropertyOptional({ example: false, description: 'Is the unit currently occupied?' })
  @IsBoolean()
  @IsOptional()
  isOccupied?: boolean;
}