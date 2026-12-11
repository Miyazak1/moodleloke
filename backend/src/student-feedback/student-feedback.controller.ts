import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { User } from '@prisma/client';
import { RequiredAdminGuard, RequiredUserGuard } from '../auth/auth.guards';
import { CurrentUser } from '../auth/current-user.decorator';
import { StudentFeedbackService } from './student-feedback.service';

@Controller('api/v1/me/student-feedback')
@UseGuards(RequiredUserGuard)
export class StudentFeedbackController {
  constructor(private readonly feedback: StudentFeedbackService) {}
  @Post() create(@CurrentUser() user: User, @Body() body: unknown) { return this.feedback.create(user.id, body); }
  @Get() list(@CurrentUser() user: User, @Query() query: Record<string, unknown>) { return this.feedback.list(user.id, query); }
  @Get(':id') get(@CurrentUser() user: User, @Param('id') id: string) { return this.feedback.get(user.id, id); }
}

@Controller('api/v1/admin/student-feedback')
@UseGuards(RequiredAdminGuard)
export class AdminStudentFeedbackController {
  constructor(private readonly feedback: StudentFeedbackService) {}
  @Get() list(@Query() query: Record<string, unknown>) { return this.feedback.list(null, query); }
  @Get(':id') get(@Param('id') id: string) { return this.feedback.get(null, id); }
  @Patch(':id') update(@CurrentUser() user: User, @Param('id') id: string, @Body() body: unknown) { return this.feedback.update(user.id, id, body); }
}
