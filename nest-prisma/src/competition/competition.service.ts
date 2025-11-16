import { Injectable } from '@nestjs/common';
import { CreateCompetitionDto } from './dto/create-competition.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CompetitionService {
  constructor(private readonly prisma: PrismaService) {}

  // ✅ Create competition with proper DateTime conversion
  create(dto: CreateCompetitionDto, organizerId: number) {
    return this.prisma.competition.create({
      data: {
        ...dto,
        regDeadline: new Date(dto.regDeadline), // Convert string to Date
        organizerId,
      },
    });
  }

  findAll() {
    return this.prisma.competition.findMany();
  }

  findOne(id: number) {
    return this.prisma.competition.findUnique({ where: { id } });
  }

  delete(id: number) {
    return this.prisma.competition.delete({ where: { id } });
  }

  getCurrentCompetitions() {
    const now = new Date();
    return this.prisma.competition.findMany({
      where: {
        regDeadline: { gte: now },
      },
      orderBy: { regDeadline: 'asc' },
    });
  }
}
