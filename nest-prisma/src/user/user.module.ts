import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],   // <-- THIS WAS MISSING
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
