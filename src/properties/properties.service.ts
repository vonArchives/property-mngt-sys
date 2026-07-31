import { Injectable } from '@nestjs/common';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PropertiesService {
  // Inject PrismaService here
  constructor(private prisma: PrismaService) {}

  create(createPropertyDto: CreatePropertyDto) {
    return this.prisma.property.create({
      data: createPropertyDto,
    });
  }

  findAll() {
    return this.prisma.property.findMany({
      include: { units: true } // Bonus: includes attached units in the response
    });
  }

  findOne(id: string) {
    return this.prisma.property.findUnique({
      where: { id },
      include: { units: true }
    });
  }

  update(id: string, updatePropertyDto: UpdatePropertyDto) {
    return this.prisma.property.update({
      where: { id },
      data: updatePropertyDto,
    });
  }

  remove(id: string) {
    return this.prisma.property.delete({
      where: { id },
    });
  }
}