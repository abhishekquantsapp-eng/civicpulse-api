import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ElectionsService } from './elections.service';

@ApiTags('Elections')
@Controller('elections')
export class ElectionsController {
  constructor(private service: ElectionsService) {}

  @Get()
  @ApiOperation({ summary: 'List elections by state or status' })
  findAll(@Query('state') state?: string, @Query('status') status?: string) {
    return this.service.findAll(state, status);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get election details' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
