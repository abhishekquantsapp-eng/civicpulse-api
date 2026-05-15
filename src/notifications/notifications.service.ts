import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificationsService {
  constructor(private prisma: PrismaService) {}

  async send(data: { title: string; body: string; target: string; stateId?: string }, adminId: string) {
    return this.prisma.notification.create({
      data: { title: data.title, body: data.body, target: data.target as any, stateId: data.stateId, status: 'SENT', sentAt: new Date(), createdBy: adminId },
    });
  }

  findAll() {
    return this.prisma.notification.findMany({ orderBy: { createdAt: 'desc' }, take: 50 });
  }
}
