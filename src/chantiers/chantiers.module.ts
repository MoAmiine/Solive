import { Module } from '@nestjs/common';
import { ChantiersService } from './chantiers.service';
import { ChantiersController } from './chantiers.controller';

@Module({
  providers: [ChantiersService],
  controllers: [ChantiersController],
  exports: [ChantiersService],
})
export class ChantiersModule {}
