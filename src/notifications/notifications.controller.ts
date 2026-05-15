import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { NotificationsService } from './notifications.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdminGuard } from '../auth/admin.guard';

@ApiTags('Notifications')
@Controller('notifications')
@UseGuards(JwtAuthGuard, AdminGuard)
@ApiBearerAuth()
export class NotificationsController {
  constructor(private service: NotificationsService) {}

  @Post('send')
  @ApiOperation({ summary: 'Send push notification (admin only)' })
  send(@Body() body: { title: string; body: string; target: string; stateId?: string }, @Request() req: any) {
    return this.service.send(body, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'List all notifications' })
  findAll() {
    return this.service.findAll();
  }
}
