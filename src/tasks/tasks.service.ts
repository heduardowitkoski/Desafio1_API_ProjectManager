import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UsersService } from '../users/users.service';
import { AssignParticipantsDto } from './dto/assign-participants.dto';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskProgressDto } from './dto/update-task-progress.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task, TaskDocument } from './schemas/task.schema';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private readonly taskModel: Model<TaskDocument>,
    private readonly usersService: UsersService,
  ) {}

  private async validateUsersExist(userIds: string[]): Promise<void> {
    await Promise.all(userIds.map((id) => this.usersService.findOne(id)));
  }

  async create(createTaskDto: CreateTaskDto): Promise<TaskDocument> {
    await this.usersService.findOne(createTaskDto.createdBy);

    if (createTaskDto.participants?.length) {
      await this.validateUsersExist(createTaskDto.participants);
    }

    const createdTask = new this.taskModel(createTaskDto);
    const saved = await createdTask.save();
    return this.findOne(saved.id);
  }

  async findAll(): Promise<TaskDocument[]> {
    return this.taskModel
      .find()
      .populate('createdBy', 'firstName lastName username email avatar title')
      .populate('participants', 'firstName lastName username email avatar title')
      .exec();
  }

  async findOne(id: string): Promise<TaskDocument> {
    const task = await this.taskModel
      .findById(id)
      .populate('createdBy', 'firstName lastName username email avatar title')
      .populate('participants', 'firstName lastName username email avatar title')
      .exec();

    if (!task) {
      throw new NotFoundException(`Tarefa com ID "${id}" não encontrada.`);
    }
    return task;
  }

  async update(
    id: string,
    updateTaskDto: UpdateTaskDto,
  ): Promise<TaskDocument> {
    if (updateTaskDto.participants?.length) {
      await this.validateUsersExist(updateTaskDto.participants);
    }

    const updated = await this.taskModel
      .findByIdAndUpdate(id, updateTaskDto, { new: true, runValidators: true })
      .populate('createdBy', 'firstName lastName username email avatar title')
      .populate('participants', 'firstName lastName username email avatar title')
      .exec();

    if (!updated) {
      throw new NotFoundException(`Tarefa com ID "${id}" não encontrada.`);
    }
    return updated;
  }

  async remove(id: string): Promise<{ deleted: boolean; id: string }> {
    const deleted = await this.taskModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException(`Tarefa com ID "${id}" não encontrada.`);
    }
    return { deleted: true, id };
  }

  async updateStatus(
    id: string,
    dto: UpdateTaskStatusDto,
  ): Promise<TaskDocument> {
    return this.update(id, { status: dto.status });
  }

  async updateProgress(
    id: string,
    dto: UpdateTaskProgressDto,
  ): Promise<TaskDocument> {
    return this.update(id, { progress: dto.progress });
  }

  async assignParticipants(
    id: string,
    dto: AssignParticipantsDto,
  ): Promise<TaskDocument> {
    await this.validateUsersExist(dto.participants);
    return this.update(id, { participants: dto.participants });
  }
}

