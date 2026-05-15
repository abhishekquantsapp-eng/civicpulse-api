import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { NewsService } from './news.service';

@ApiTags('News')
@Controller('news')
export class NewsController {
  constructor(private service: NewsService) {}

  @Get()
  @ApiOperation({ summary: 'Get news feed filtered by state or category' })
  findAll(@Query('state') state?: string, @Query('category') category?: string) {
    return this.service.findAll(state, category);
  }

  @Get('breaking')
  @ApiOperation({ summary: 'Get breaking news' })
  breaking() {
    return this.service.findBreaking();
  }
}
