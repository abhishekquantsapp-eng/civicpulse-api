import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ElectionsService {
  constructor(private prisma: PrismaService) {}

  findAll(stateCode?: string, status?: string) {
    return this.prisma.election.findMany({
      where: {
        ...(stateCode && { state: { code: stateCode } }),
        ...(status && { status: status as any }),
      },
      include: { state: true },
      orderBy: { votingDate: 'asc' },
    });
  }

  findOne(id: string) {
    return this.prisma.election.findUnique({
      where: { id },
      include: { state: true, candidates: true },
    });
  }
}
