import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NewsService {
  constructor(private prisma: PrismaService) {}

  findAll(stateCode?: string, category?: string) {
    return this.prisma.news.findMany({
      where: {
        status: 'PUBLISHED',
        ...(stateCode && { state: { code: stateCode } }),
        ...(category && { category: category as any }),
      },
      include: { state: true },
      orderBy: { publishedAt: 'desc' },
      take: 50,
    });
  }

  findBreaking() {
    return this.prisma.news.findMany({
      where: { isBreaking: true, status: 'PUBLISHED' },
      orderBy: { publishedAt: 'desc' },
      take: 10,
    });
  }
}
