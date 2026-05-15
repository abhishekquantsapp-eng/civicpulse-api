import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async sendOtp(phone: string) {
    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Find or create user
    let user = await this.prisma.user.findUnique({ where: { phone } });
    if (!user) {
      user = await this.prisma.user.create({ data: { phone } });
    }

    // Save OTP (in production, hash this with bcrypt)
    await this.prisma.otpToken.create({
      data: { userId: user.id, phone, otp, expiresAt },
    });

    // TODO: Send SMS via MSG91/Twilio
    // For now, return OTP in response (REMOVE IN PRODUCTION)
    console.log(`OTP for ${phone}: ${otp}`);

    return { message: 'OTP sent successfully', phone };
  }

  async verifyOtp(phone: string, otp: string) {
    const token = await this.prisma.otpToken.findFirst({
      where: { phone, otp, used: false, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: 'desc' },
    });

    if (!token) throw new UnauthorizedException('Invalid or expired OTP');

    // Mark OTP as used
    await this.prisma.otpToken.update({ where: { id: token.id }, data: { used: true } });

    // Get user and update last login
    const user = await this.prisma.user.update({
      where: { phone },
      data: { lastLoginAt: new Date() },
    });

    // Issue JWT
    const accessToken = this.jwt.sign({ sub: user.id, phone: user.phone });

    return { accessToken, user: { id: user.id, phone: user.phone, name: user.name, isAdmin: user.isAdmin } };
  }
}
