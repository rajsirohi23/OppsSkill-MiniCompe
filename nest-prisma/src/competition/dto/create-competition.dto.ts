export class CreateCompetitionDto {
  title: string;
  description: string;
  tags: string[];
  capacity: number;
  regDeadline: Date;
}
