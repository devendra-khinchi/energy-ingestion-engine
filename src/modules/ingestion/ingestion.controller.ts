import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { IngestionService } from './ingestion.service';
import { plainToInstance } from 'class-transformer';
import { IngestMeterDto } from './dto/ingest-meter.dto';
import { validate } from 'class-validator';
import { IngestVehicleDto } from './dto/ingest-vehicle.dto';

@Controller('v1/ingest')
export class IngestionController {
  constructor(private readonly ingestionService: IngestionService) {}

  @Post()
  async ingest(@Body() payload: any) {
    if (payload?.meterId) {
      const dto = plainToInstance(IngestMeterDto, payload);
      const errors = await validate(dto);
      if (errors.length > 0) {
        throw new BadRequestException(errors);
      }
      return this.ingestionService.ingestMeter(dto);
    }
    if (payload?.vehicleId) {
      const dto = plainToInstance(IngestVehicleDto, payload);
      const errors = await validate(dto);
      if (errors.length > 0) {
        throw new BadRequestException(errors);
      }
      return this.ingestionService.ingestVehicle(dto);
    }
    throw new BadRequestException('Unknown telemetry type');
  }
}
