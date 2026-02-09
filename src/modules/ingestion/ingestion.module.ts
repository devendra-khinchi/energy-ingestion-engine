import { Module } from '@nestjs/common';
import { IngestionController } from './ingestion.controller';
import { IngestionService } from './ingestion.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeterTelemetryHistory } from '../telemetry/entities/meter-history.entity';
import { VehicleTelemetryHistory } from '../telemetry/entities/vehicle-history.entity';
import { MeterLiveStatus } from '../telemetry/entities/meter-live.entity';
import { VehicleLiveStatus } from '../telemetry/entities/vehicle-live.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MeterTelemetryHistory,
      VehicleTelemetryHistory,
      MeterLiveStatus,
      VehicleLiveStatus,
    ]),
  ],
  controllers: [IngestionController],
  providers: [IngestionService],
})
export class IngestionModule {}
