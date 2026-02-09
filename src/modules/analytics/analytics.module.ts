import { Module } from '@nestjs/common';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeterTelemetryHistory } from '../telemetry/entities/meter-history.entity';
import { VehicleTelemetryHistory } from '../telemetry/entities/vehicle-history.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([MeterTelemetryHistory, VehicleTelemetryHistory]),
  ],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
})
export class AnalyticsModule {}
