import { Controller, Get, Patch, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Users')
@Controller('users')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class UsersController {
  constructor(private service: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current user profile' })
  me(@Request() req: any) {
    return this.service.findMe(req.user.id);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update profile' })
  update(@Request() req: any, @Body() body: { name?: string; email?: string }) {
    return this.service.updateProfile(req.user.id, body);
  }

  @Get('me/saved')
  @ApiOperation({ summary: 'Get saved politicians' })
  saved(@Request() req: any) {
    return this.service.getSavedPoliticians(req.user.id);
  }
}
