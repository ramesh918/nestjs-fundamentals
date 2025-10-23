import { MiddlewareConsumer, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ReportsModule } from './reports/reports.module';
import {TypeOrmModule} from '@nestjs/typeorm'
import { ValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import cookieSession from 'cookie-session';
import { ConfigModule, ConfigService } from '@nestjs/config';
import AppDataSource from './data-source';

@Module({
  imports: [

    ConfigModule.forRoot({
       isGlobal: true,
       envFilePath: `env.${process.env.NODE_ENV}`
    }),
 TypeOrmModule.forRoot(AppDataSource.options),
  UsersModule, ReportsModule],
  controllers: [AppController],
  providers: [AppService,

    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
      whitelist: true
    })
    }
  ],
})
export class AppModule {

  constructor(private config: ConfigService){}

  configure(consumer: MiddlewareConsumer)
  {
    consumer.
    apply(cookieSession({
    keys:[this.config.get('COOKIE_KEY') as string]
  })).forRoutes("*")
  }
}
