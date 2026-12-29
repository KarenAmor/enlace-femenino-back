import {Module} from '@nestjs/common';
import {HttpModule} from '@nestjs/axios';
import {IHealthRepository} from 'src/domain/src/interface/health.repository';
import {GetHealthUseCase} from 'src/domain/src/usecase/get-health.usecase';
import {HealthController} from './adapter/in/http/health.controller';
import {TypeOrmHealthRepository} from './adapter/out/postgres/typeorm-health.repository';
import {HandlerGetServerHealthStatus} from './handler/get-server-health-status.handler';
import {ILogger} from 'src/domain/src/interface/logger.interface';
@Module({
  imports: [HttpModule],
  controllers: [HealthController],
  providers: [
    {
      provide: 'TypeOrmHealthRepository',
      useClass: TypeOrmHealthRepository,
    },
    {
      provide: 'GetHealthUseCase',
      useFactory: (healthRepository: IHealthRepository, logger: ILogger) => {
        return new GetHealthUseCase(healthRepository, logger);
      },
      inject: ['TypeOrmHealthRepository', 'ILogger'],
    },
    HandlerGetServerHealthStatus,
  ],
})
export class InstanceDomainModule {}
