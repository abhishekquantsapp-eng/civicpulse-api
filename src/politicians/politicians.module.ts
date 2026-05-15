import { Module } from '@nestjs/common';
import { PoliticiansService } from './politicians.service';
import { PoliticiansController } from './politicians.controller';

@Module({
  providers: [PoliticiansService],
  controllers: [PoliticiansController],
})
export class PoliticiansModule {}
