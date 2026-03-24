import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './AppService';
import { UsersModule } from './users/users.module';
import { PaymentModule } from './payment/payment.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from './payment/entities/payment.entity';

@Module({
  imports: [
    UsersModule,
    PaymentModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'amorey@1826',
      database: 'nestjs_app',
      autoLoadEntities: true,
      entities: [Payment],
      synchronize: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
