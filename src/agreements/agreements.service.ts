import { Injectable } from '@nestjs/common';
import { CreateAgreementDto } from './dto/create-agreement.dto';
import { UpdateAgreementDto } from './dto/update-agreement.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AgreementsService {
  constructor(private prisma: PrismaService) {}

  create(createAgreementDto: CreateAgreementDto) {
    return this.prisma.agreement.create({ data: createAgreementDto });
  }

  findAll() {
    return this.prisma.agreement.findMany({ include: { unit: true, tenant: true } });
  }

  findOne(id: string) {
    return this.prisma.agreement.findUnique({ where: { id }, include: { unit: true, tenant: true } });
  }

  update(id: string, updateAgreementDto: UpdateAgreementDto) {
    return this.prisma.agreement.update({ where: { id }, data: updateAgreementDto });
  }
}