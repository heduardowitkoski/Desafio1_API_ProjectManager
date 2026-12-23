import { TaskPriority } from '../../common/enums/task-priority.enum';
import { TaskStatus } from '../../common/enums/task-status.enum';
export declare class CreateTaskDto {
    title: string;
    description: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    progress?: number;
    coverImage?: string;
    createdBy: string;
    participants?: string[];
    startDate?: Date;
    endDate?: Date;
}
