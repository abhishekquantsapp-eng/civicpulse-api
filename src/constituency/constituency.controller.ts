import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ConstituencyService } from './constituency.service';

@ApiTags('Constituency')
@Controller('constituency')
export class ConstituencyController {
  constructor(private service: ConstituencyService) {}

  @Get('detect')
  @ApiOperation({ summary: 'Detect constituency from lat/lng coordinates' })
  detect(@Query('lat') lat: string, @Query('lng') lng: string) {
    return this.service.detectByLocation(parseFloat(lat), parseFloat(lng));
  }

  @Get()
  @ApiOperation({ summary: 'List constituencies by state' })
  findAll(@Query('state') state?: string) {
    return this.service.findAll(state);
  }
}
