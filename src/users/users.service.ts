import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  findMe(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      include: { state: true, constituency: true },
    });
  }

  updateProfile(userId: string, data: { name?: string; email?: string }) {
    return this.prisma.user.update({ where: { id: userId }, data });
  }

  getSavedPoliticians(userId: string) {
    return this.prisma.savedPolitician.findMany({
      where: { userId },
      include: { politician: { include: { state: true } } },
    });
  }
}
