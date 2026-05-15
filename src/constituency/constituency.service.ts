import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ConstituencyService {
  constructor(private prisma: PrismaService) {}

  async detectByLocation(lat: number, lng: number) {
    // Find nearest constituency by coordinates
    const constituencies = await this.prisma.constituency.findMany({
      where: { latitude: { not: null }, longitude: { not: null } },
      include: { state: true, politicians: { where: { status: 'ACTIVE' }, include: { state: true } } },
    });

    let nearest = null;
    let minDist = Infinity;

    for (const c of constituencies) {
      const dist = Math.sqrt(Math.pow((c.latitude! - lat), 2) + Math.pow((c.longitude! - lng), 2));
      if (dist < minDist) { minDist = dist; nearest = c; }
    }

    return nearest;
  }

  findAll(stateCode?: string) {
    return this.prisma.constituency.findMany({
      where: stateCode ? { state: { code: stateCode } } : {},
      include: { state: true },
      orderBy: { name: 'asc' },
    });
  }
}
