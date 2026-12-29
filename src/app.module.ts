import { Module } from '@nestjs/common';
import { CommonsModule } from './common/common.module';
import { ConfigModule } from './config.module';
import { InstanceDomainModule } from './instance-domain.module';
import { RagModule } from './rag.module';

@Module({
  imports: [CommonsModule, ConfigModule, InstanceDomainModule, RagModule],
})
export class AppModule {}