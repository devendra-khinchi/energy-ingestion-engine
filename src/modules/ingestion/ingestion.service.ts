import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MeterTelemetryHistory } from '../telemetry/entities/meter-history.entity';
import { Repository } from 'typeorm';
import { VehicleTelemetryHistory } from '../telemetry/entities/vehicle-history.entity';
import { MeterLiveStatus } from '../telemetry/entities/meter-live.entity';
import { VehicleLiveStatus } from '../telemetry/entities/vehicle-live.entity';
import { IngestMeterDto } from './dto/ingest-meter.dto';
import { IngestVehicleDto } from './dto/ingest-vehicle.dto';

@Injectable()
export class IngestionService {
  constructor(
    @InjectRepository(MeterTelemetryHistory)
    private meterHistoryRepo: Repository<MeterTelemetryHistory>,
    @InjectRepository(VehicleTelemetryHistory)
    private vehicleHistoryRepo: Repository<VehicleTelemetryHistory>,
    @InjectRepository(MeterLiveStatus)
    private meterLiveRepo: Repository<MeterLiveStatus>,
    @InjectRepository(VehicleLiveStatus)
    private vehicleLiveRepo: Repository<VehicleLiveStatus>,
  ) {}

  async ingestMeter(dto: IngestMeterDto) {
    const timestamp = new Date(dto.timestamp);
    await this.meterHistoryRepo.insert({
      meterId: dto.meterId,
      kwhConsumedAc: dto.kwhConsumedAc,
      voltage: dto.voltage,
      timestamp,
    });

    await this.meterLiveRepo.save({
      meterId: dto.meterId,
      voltage: dto.voltage,
      lastKwhConsumedAc: dto.kwhConsumedAc,
    });

    return { status: 'meter_ingested' };
  }

  async ingestVehicle(dto: IngestVehicleDto) {
    const timestamp = new Date(dto.timestamp);
    await this.vehicleHistoryRepo.insert({
      vehicleId: dto.vehicleId,
      soc: dto.soc,
      batteryTemp: dto.batteryTemp,
      kwhDeliveredDc: dto.kwhDeliveredDc,
      timestamp,
    });

    await this.vehicleLiveRepo.save({
      vehicleId: dto.vehicleId,
      soc: dto.soc,
      batteryTemp: dto.batteryTemp,
      lastKwhDeliveredDc: dto.kwhDeliveredDc,
    });

    return { status: 'vehicle_ingested' };
  }
}
