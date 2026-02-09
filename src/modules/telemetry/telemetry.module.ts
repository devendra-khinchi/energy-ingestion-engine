import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VehicleTelemetryHistory } from './entities/vehicle-history.entity';
import { MeterTelemetryHistory } from './entities/meter-history.entity';
import { VehicleLiveStatus } from './entities/vehicle-live.entity';
import { MeterLiveStatus } from './entities/meter-live.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      VehicleTelemetryHistory,
      MeterTelemetryHistory,
      VehicleLiveStatus,
      MeterLiveStatus,
    ]),
  ],
})
export class TelemetryModule {}
