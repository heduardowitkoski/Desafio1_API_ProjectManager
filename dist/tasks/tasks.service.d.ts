import { Model } from 'mongoose';
import { UsersService } from '../users/users.service';
import { AssignParticipantsDto } from './dto/assign-participants.dto';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskProgressDto } from './dto/update-task-progress.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskDocument } from './schemas/task.schema';
export declare class TasksService {
    private readonly taskModel;
    private readonly usersService;
    constructor(taskModel: Model<TaskDocument>, usersService: UsersService);
    private validateUsersExist;
    create(createTaskDto: CreateTaskDto): Promise<TaskDocument>;
    findAll(): Promise<TaskDocument[]>;
    findOne(id: string): Promise<TaskDocument>;
    update(id: string, updateTaskDto: UpdateTaskDto): Promise<TaskDocument>;
    remove(id: string): Promise<{
        deleted: boolean;
        id: string;
    }>;
    updateStatus(id: string, dto: UpdateTaskStatusDto): Promise<TaskDocument>;
    updateProgress(id: string, dto: UpdateTaskProgressDto): Promise<TaskDocument>;
    assignParticipants(id: string, dto: AssignParticipantsDto): Promise<TaskDocument>;
}
