import {IHealthRepository} from '../interface/health.repository';
import {ILogger} from '../interface/logger.interface';

class GetHealthUseCase {
  constructor(
    private readonly healthRepository: IHealthRepository,
    private readonly logger: ILogger
  ) {}

  public async apply(): Promise<boolean> {
    this.logger.log('Checking database health status...');
    return this.healthRepository.checkHealth();
  }
}

export {GetHealthUseCase};
