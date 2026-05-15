import { Controller, Get, Post, Param, Query, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PoliticiansService } from './politicians.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { IsInt, IsOptional, IsString, Min, Max } from 'class-validator';

class SubmitRatingDto {
  @IsString()
  politicianId: string;
  @IsInt() @Min(1) @Max(5)
  education: number;
  @IsInt() @Min(1) @Max(5)
  cleanliness: number;
  @IsInt() @Min(1) @Max(5)
  lawOrder: number;
  @IsInt() @Min(1) @Max(5)
  infrastructure: number;
  @IsInt() @Min(1) @Max(5)
  publicAffairs: number;
  @IsOptional() @IsString()
  comment?: string;
}

@ApiTags('Politicians')
@Controller('politicians')
export class PoliticiansController {
  constructor(private service: PoliticiansService) {}

  @Get()
  @ApiOperation({ summary: 'List politicians, optionally filter by state or role' })
  findAll(@Query('state') state?: string, @Query('role') role?: string) {
    return this.service.findAll(state, role);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get politician profile by slug' })
  findOne(@Param('slug') slug: string) {
    return this.service.findBySlug(slug);
  }

  @Post('rate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Submit a rating for a politician (once per month)' })
  rate(@Request() req: any, @Body() dto: SubmitRatingDto) {
    return this.service.submitRating(req.user.id, dto.politicianId, dto);
  }
}
