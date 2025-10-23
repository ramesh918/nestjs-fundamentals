import { Controller, 
  Post , Body, UseGuards, Param, 
  Patch,
  Get,
  Query
} from '@nestjs/common';
import { CreateReportDto } from './dtos/create-report-dto';
import { ReportsService } from './reports.service';
import { CurrentUser } from 'src/users/decorators/current-users.decorator';
import { ReportDto } from './dtos/report-dto';
import { serialize } from 'src/interceptors/serialize.interceptor';
import { ApproveReportDto } from './dtos/approved-dto';

import { AuthGuard } from 'src/guards/AuthGuard';
import { User } from 'src/users/user.entity';
import { GetEstimateDto } from './dtos/get-estimate-dto';

@Controller('reports')
export class ReportsController {

  constructor(private reportsService: ReportsService){}

  @Get()
  getEstimate(@Query() query: GetEstimateDto)
  {
    console.log(query)
    return this.reportsService.createEstimate(query)
  }

  @Post()
  @UseGuards(AuthGuard)
  @serialize(ReportDto)
  createRepots(@Body() body : CreateReportDto, @CurrentUser() user: User)
  {
      return this.reportsService.create(body, user)
  }

  @Patch("/:id")
  approval(@Param('id') id : string, @Body() body: ApproveReportDto)
  {
     return this.reportsService.changeApproval(id,body.approved )
  }
}
