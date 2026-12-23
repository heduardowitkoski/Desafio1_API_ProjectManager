import { CreateTaskDto } from './create-task.dto';
declare const UpdateTaskDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreateTaskDto, "createdBy">>>;
export declare class UpdateTaskDto extends UpdateTaskDto_base {
}
export {};
