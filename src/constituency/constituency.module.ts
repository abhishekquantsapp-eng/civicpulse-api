import { Module } from '@nestjs/common';
import { ConstituencyService } from './constituency.service';
import { ConstituencyController } from './constituency.controller';

@Module({ providers: [ConstituencyService], controllers: [ConstituencyController] })
export class ConstituencyModule {}
