import { Body, Controller, Post, Get, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { CompetitionService } from './competition.service';
import { CreateCompetitionDto } from './dto/create-competition.dto';
import { JwtAuthGuard } from '../auth/jwt.gaurd';
import { RolesGuard } from '../auth/roles.gaurd';
import { Roles } from '../auth/roles.decorator';

@Controller('competitions')
export class CompetitionController {
  constructor(private readonly competitionService: CompetitionService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('organizer')
  @Post()
  create(@Body() dto: CreateCompetitionDto, @Req() req: any) {
    return this.competitionService.create(dto, req.user.id);
  }

  // ✅ New GET endpoint for frontend to fetch current competitions
  @UseGuards(JwtAuthGuard)
  @Get('current')
  getCurrentCompetitions(@Req() req: any) {
    // req.user.id se user ke liye personalize karna possible hai
    return this.competitionService.getCurrentCompetitions();
  }

  @Get()
  findAll() {
    return this.competitionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.competitionService.findOne(Number(id));
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('organizer')
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.competitionService.delete(Number(id));
  }
}
