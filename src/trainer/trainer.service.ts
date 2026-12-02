import { Injectable, NotFoundException } from '@nestjs/common';

export interface TrainerRecord {
  trainer_ID: number;
  trainer_name: string;
  contact_num: string;
  trainer_type: string;
  Start_Date: string;
  End_Date: string;
}

@Injectable()
export class TrainerService {
  private trainers: TrainerRecord[] = [];

  async getAll(): Promise<TrainerRecord[]> {
    return this.trainers;
  }

  async findById(id: number): Promise<TrainerRecord> {
    const trainer = this.trainers.find((t) => Number(t.trainer_ID) === Number(id));
    if (!trainer) {
      throw new NotFoundException(`Trainer #${id} not found`);
    }
    return trainer;
  }

  async createTrainer(data: TrainerRecord): Promise<TrainerRecord> {
    const newTrainer: TrainerRecord = {
      trainer_ID: Number(data.trainer_ID),
      trainer_name: data.trainer_name,
      contact_num: data.contact_num,
      trainer_type: data.trainer_type,
      Start_Date: data.Start_Date,
      End_Date: data.End_Date,
    };
    this.trainers.push(newTrainer);
    return newTrainer;
  }

  async updateTrainer(
    id: number,
    data: Partial<TrainerRecord>,
  ): Promise<TrainerRecord> {
    const index = this.trainers.findIndex(
      (t) => Number(t.trainer_ID) === Number(id),
    );
    if (index === -1) {
      throw new NotFoundException(`Trainer #${id} not found`);
    }
    this.trainers[index] = {
      ...this.trainers[index],
      ...data,
      trainer_ID: Number(id),
    };
    return this.trainers[index];
  }

  async deleteTrainer(id: number): Promise<{ deleted: boolean; trainer_ID: number }> {
    const index = this.trainers.findIndex(
      (t) => Number(t.trainer_ID) === Number(id),
    );
    if (index === -1) {
      throw new NotFoundException(`Trainer #${id} not found`);
    }
    this.trainers.splice(index, 1);
    return { deleted: true, trainer_ID: Number(id) };
  }
}
