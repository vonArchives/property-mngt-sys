import { Injectable } from '@nestjs/common';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  create(createPaymentDto: CreatePaymentDto) {
    return this.prisma.payment.create({ data: createPaymentDto });
  }

  findAll() {
    return this.prisma.payment.findMany({ include: { agreement: true, tenant: true } });
  }

  findOne(id: string) {
    return this.prisma.payment.findUnique({ where: { id }, include: { agreement: true, tenant: true } });
  }

  update(id: string, updatePaymentDto: UpdatePaymentDto) {
    return this.prisma.payment.update({ where: { id }, data: updatePaymentDto });
  }
}