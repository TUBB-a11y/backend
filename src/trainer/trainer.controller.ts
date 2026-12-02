import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TrainerService } from './trainer.service';

@Controller('trainers')
export class TrainerController {
  constructor(private readonly trainerService: TrainerService) {}

  // GET /trainers - Get all trainers
  @UseGuards(AuthGuard('jwt'))
  @Get()
  async getAll() {
    return this.trainerService.getAll();
  }

  // GET /trainers/:id - Get single trainer by ID
  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.trainerService.findById(+id);
  }

  // POST /trainers - Register a new trainer
  @UseGuards(AuthGuard('jwt'))
  @Post()
  async create(
    @Body()
    body: {
      trainer_ID: number;
      trainer_name: string;
      contact_num: string;
      trainer_type: string;
      Start_Date: string;
      End_Date: string;
    },
  ) {
    return this.trainerService.createTrainer(body);
  }

  // PUT /trainers/:id - Update an existing trainer
  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body()
    body: Partial<{
      trainer_ID: number;
      trainer_name: string;
      contact_num: string;
      trainer_type: string;
      Start_Date: string;
      End_Date: string;
    }>,
  ) {
    return this.trainerService.updateTrainer(+id, body);
  }

  // DELETE /trainers/:id - Remove a trainer
  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.trainerService.deleteTrainer(+id);
  }
}
