import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { PrismaModule } from '../prisma/prisma.module';
import { AdminStudentFeedbackController, StudentFeedbackController } from './student-feedback.controller';
import { StudentFeedbackService } from './student-feedback.service';

@Module({ imports: [AuthModule, PrismaModule], controllers: [StudentFeedbackController, AdminStudentFeedbackController], providers: [StudentFeedbackService] })
export class StudentFeedbackModule {}
