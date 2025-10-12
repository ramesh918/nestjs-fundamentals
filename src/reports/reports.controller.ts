import { Controller, Post , Body, UseGuards} from '@nestjs/common';
import { CreateReportDto } from './dtos/create-report-dto';
import { ReportsService } from './reports.service';
import { CurrentUser } from 'src/users/decorators/current-users.decorator';

import { AuthGuard } from 'src/guards/AuthGuard';
import { User } from 'src/users/user.entity';

@Controller('reports')
export class ReportsController {

  constructor(private reportsService: ReportsService){}

  @Post()
  @UseGuards(AuthGuard)
  createRepots(@Body() body : CreateReportDto, @CurrentUser() user: User)
  {
      return this.reportsService.create(body, user)
  }
}
