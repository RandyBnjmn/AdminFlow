import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

/**
 * Tasks Service
 * Handles all business logic related to tasks
 */
@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly tasksRepository: Repository<Task>,
  ) {}

  /**
   * Create a new task
   */
  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const task = this.tasksRepository.create(createTaskDto);
    return this.tasksRepository.save(task);
  }

  /**
   * Get all tasks with their relations
   */
  async findAll(): Promise<Task[]> {
    return this.tasksRepository.find({
      relations: ['project', 'assignedTo'],
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Find a task by ID
   */
  async findOne(id: string): Promise<Task> {
    const task = await this.tasksRepository.findOne({
      where: { id },
      relations: ['project', 'assignedTo'],
    });

    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    return task;
  }

  /**
   * Get all tasks for a specific project
   */
  async findByProject(projectId: string): Promise<Task[]> {
    return this.tasksRepository.find({
      where: { projectId },
      relations: ['project', 'assignedTo'],
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Get all tasks assigned to a specific user
   */
  async findByUser(assignedToId: string): Promise<Task[]> {
    return this.tasksRepository.find({
      where: { assignedToId },
      relations: ['project', 'assignedTo'],
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Update a task
   */
  async update(id: string, updateTaskDto: UpdateTaskDto): Promise<Task> {
    const task = await this.findOne(id);
    Object.assign(task, updateTaskDto);
    return this.tasksRepository.save(task);
  }

  /**
   * Delete a task
   */
  async remove(id: string): Promise<void> {
    const task = await this.findOne(id);
    await this.tasksRepository.remove(task);
  }

  /**
   * Get task statistics
   */
  async getStatistics() {
    const total = await this.tasksRepository.count();
    const byStatus = await this.tasksRepository
      .createQueryBuilder('task')
      .select('task.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('task.status')
      .getRawMany();

    const byPriority = await this.tasksRepository
      .createQueryBuilder('task')
      .select('task.priority', 'priority')
      .addSelect('COUNT(*)', 'count')
      .groupBy('task.priority')
      .getRawMany();

    return {
      total,
      byStatus,
      byPriority,
    };
  }
}
