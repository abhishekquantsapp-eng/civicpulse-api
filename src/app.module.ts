import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { PoliticiansModule } from './politicians/politicians.module';
import { ElectionsModule } from './elections/elections.module';
import { NewsModule } from './news/news.module';
import { UsersModule } from './users/users.module';
import { NotificationsModule } from './notifications/notifications.module';
import { ConstituencyModule } from './constituency/constituency.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    PoliticiansModule,
    ElectionsModule,
    NewsModule,
    UsersModule,
    NotificationsModule,
    ConstituencyModule,
  ],
})
export class AppModule {}
