import {Global, Module} from '@nestjs/common';
import {ConfigModule} from '@nestjs/config';
import {validate} from './config/env.validation';
import generalConfig from './config/general.config';
import {LoggerService} from './logger/logger.service';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      validate,
      isGlobal: true,
      cache: true,
      load: [generalConfig],
    }),
  ],
  providers: [
    {
      provide: 'ILogger',
      useFactory: () => {
        return new LoggerService('Application');
      },
    },
  ],
  exports: ['ILogger'],
})
export class CommonsModule {}
