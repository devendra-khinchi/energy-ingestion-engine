import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MeterTelemetryHistory } from '../telemetry/entities/meter-history.entity';
import { Repository } from 'typeorm';
import { VehicleTelemetryHistory } from '../telemetry/entities/vehicle-history.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(MeterTelemetryHistory)
    private meterHistoryRepo: Repository<MeterTelemetryHistory>,
    @InjectRepository(VehicleTelemetryHistory)
    private vehicleHistoryRepo: Repository<VehicleTelemetryHistory>,
  ) {}

  async getVehiclePerformance(vehicleId: string) {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000); // Last 24 hours

    // DC + battery temp (vehicle)
    const vehicleAggregate = await this.vehicleHistoryRepo
      .createQueryBuilder('v')
      .select('SUM(v.kwhDeliveredDc)', 'totalDc')
      .addSelect('AVG(v.batteryTemp)', 'avgBatteryTemp')
      .where('v.vehicleId = :vehicleId', { vehicleId })
      .andWhere('v.timestamp >= :since', { since })
      .getRawOne();

    // AC (fleet-level assumption)
    const meterAggregate = await this.meterHistoryRepo
      .createQueryBuilder('m')
      .select('SUM(m.kwhConsumedAc)', 'totalAc')
      .where('m.timestamp >= :since', { since })
      .getRawOne();

    const totalAc = Number(meterAggregate.totalAc || 0);
    const totalDc = Number(vehicleAggregate.totalDc || 0);

    return {
      vehicleId,
      last24Hours: {
        totalEnergyConsumedAc: totalAc,
        totalEnergyDeliveredDc: totalDc,
        efficiencyRatio: totalAc > 0 ? totalDc / totalAc : 0,
        averageBatteryTemperature: Number(vehicleAggregate.avgBatteryTemp || 0),
      },
    };
  }
}
