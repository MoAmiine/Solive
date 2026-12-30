import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { ChantiersModule } from './chantiers/chantiers.module';
import { LotsModule } from './lots/lots.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    UsersModule,
    AuthModule,
    ChantiersModule,
    LotsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
