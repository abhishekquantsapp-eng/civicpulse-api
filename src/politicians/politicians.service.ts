import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PoliticiansService {
  constructor(private prisma: PrismaService) {}

  async findAll(stateCode?: string, role?: string) {
    return this.prisma.politician.findMany({
      where: {
        status: 'ACTIVE',
        ...(stateCode && { state: { code: stateCode } }),
        ...(role && { role: role as any }),
      },
      include: { state: true, constituency: true },
      orderBy: { approvalScore: 'desc' },
    });
  }

  async findBySlug(slug: string) {
    return this.prisma.politician.findUnique({
      where: { slug },
      include: { state: true, constituency: true, ratings: { take: 10, orderBy: { createdAt: 'desc' } } },
    });
  }

  async findByConstituency(constituencyId: string) {
    return this.prisma.politician.findMany({
      where: { constituencyId, status: 'ACTIVE' },
      include: { state: true, constituency: true },
    });
  }

  async submitRating(userId: string, politicianId: string, scores: {
    education: number; cleanliness: number; lawOrder: number;
    infrastructure: number; publicAffairs: number; comment?: string;
  }) {
    const now = new Date();
    const ratingMonth = now.getMonth() + 1;
    const ratingYear = now.getFullYear();
    const overallScore = (scores.education + scores.cleanliness + scores.lawOrder + scores.infrastructure + scores.publicAffairs) / 5;

    const rating = await this.prisma.rating.upsert({
      where: { userId_politicianId_ratingMonth_ratingYear: { userId, politicianId, ratingMonth, ratingYear } },
      update: { ...scores, overallScore },
      create: { userId, politicianId, ...scores, overallScore, ratingMonth, ratingYear },
    });

    // Recalculate politician scores
    const allRatings = await this.prisma.rating.aggregate({
      where: { politicianId },
      _avg: { education: true, cleanliness: true, lawOrder: true, infrastructure: true, publicAffairs: true, overallScore: true },
      _count: true,
    });

    await this.prisma.politician.update({
      where: { id: politicianId },
      data: {
        approvalScore: Math.round((allRatings._avg.overallScore || 0) * 20 * 10) / 10,
        totalRatings: allRatings._count,
        scoreEducation: Math.round((allRatings._avg.education || 0) * 20 * 10) / 10,
        scoreCleanliness: Math.round((allRatings._avg.cleanliness || 0) * 20 * 10) / 10,
        scoreLawOrder: Math.round((allRatings._avg.lawOrder || 0) * 20 * 10) / 10,
        scoreInfrastructure: Math.round((allRatings._avg.infrastructure || 0) * 20 * 10) / 10,
        scorePublicAffairs: Math.round((allRatings._avg.publicAffairs || 0) * 20 * 10) / 10,
      },
    });

    return rating;
  }
}
