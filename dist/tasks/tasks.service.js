"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const users_service_1 = require("../users/users.service");
const task_schema_1 = require("./schemas/task.schema");
let TasksService = class TasksService {
    taskModel;
    usersService;
    constructor(taskModel, usersService) {
        this.taskModel = taskModel;
        this.usersService = usersService;
    }
    async validateUsersExist(userIds) {
        await Promise.all(userIds.map((id) => this.usersService.findOne(id)));
    }
    async create(createTaskDto) {
        await this.usersService.findOne(createTaskDto.createdBy);
        if (createTaskDto.participants?.length) {
            await this.validateUsersExist(createTaskDto.participants);
        }
        const createdTask = new this.taskModel(createTaskDto);
        const saved = await createdTask.save();
        return this.findOne(saved.id);
    }
    async findAll() {
        return this.taskModel
            .find()
            .populate('createdBy', 'firstName lastName username email avatar title')
            .populate('participants', 'firstName lastName username email avatar title')
            .exec();
    }
    async findOne(id) {
        const task = await this.taskModel
            .findById(id)
            .populate('createdBy', 'firstName lastName username email avatar title')
            .populate('participants', 'firstName lastName username email avatar title')
            .exec();
        if (!task) {
            throw new common_1.NotFoundException(`Tarefa com ID "${id}" não encontrada.`);
        }
        return task;
    }
    async update(id, updateTaskDto) {
        if (updateTaskDto.participants?.length) {
            await this.validateUsersExist(updateTaskDto.participants);
        }
        const updated = await this.taskModel
            .findByIdAndUpdate(id, updateTaskDto, { new: true, runValidators: true })
            .populate('createdBy', 'firstName lastName username email avatar title')
            .populate('participants', 'firstName lastName username email avatar title')
            .exec();
        if (!updated) {
            throw new common_1.NotFoundException(`Tarefa com ID "${id}" não encontrada.`);
        }
        return updated;
    }
    async remove(id) {
        const deleted = await this.taskModel.findByIdAndDelete(id).exec();
        if (!deleted) {
            throw new common_1.NotFoundException(`Tarefa com ID "${id}" não encontrada.`);
        }
        return { deleted: true, id };
    }
    async updateStatus(id, dto) {
        return this.update(id, { status: dto.status });
    }
    async updateProgress(id, dto) {
        return this.update(id, { progress: dto.progress });
    }
    async assignParticipants(id, dto) {
        await this.validateUsersExist(dto.participants);
        return this.update(id, { participants: dto.participants });
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(task_schema_1.Task.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        users_service_1.UsersService])
], TasksService);
//# sourceMappingURL=tasks.service.js.map