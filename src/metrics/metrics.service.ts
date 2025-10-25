import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { Project } from '../projects/entities/project.entity';
import { Task } from '../tasks/entities/task.entity';
import { TaskStatus } from '../tasks/enums/task-status.enum';
import { ProjectStatus } from '../projects/enums/project-status.enum';

/**
 * Metrics Service
 * Calculates and provides various statistics and metrics for the dashboard
 */
@Injectable()
export class MetricsService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Project)
    private readonly projectsRepository: Repository<Project>,
    @InjectRepository(Task)
    private readonly tasksRepository: Repository<Task>,
  ) {}

  /**
   * Get dashboard overview metrics
   * Returns total counts of users, projects, tasks, and completed tasks
   */
  async getDashboardMetrics() {
    const [totalUsers, totalProjects, totalTasks, completedTasks] = await Promise.all([
      this.usersRepository.count(),
      this.projectsRepository.count(),
      this.tasksRepository.count(),
      this.tasksRepository.count({
        where: { status: TaskStatus.DONE },
      }),
    ]);

    const taskCompletionRate =
      totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(2) : '0.00';

    return {
      totalUsers,
      totalProjects,
      totalTasks,
      completedTasks,
      taskCompletionRate: parseFloat(taskCompletionRate),
      pendingTasks: totalTasks - completedTasks,
    };
  }

  /**
   * Get productivity metrics
   * Returns tasks per user and projects by status
   */
  async getProductivityMetrics() {
    // Tasks per user
    const tasksPerUser = await this.tasksRepository
      .createQueryBuilder('task')
      .leftJoin('task.assignedTo', 'user')
      .select('user.id', 'userId')
      .addSelect('user.name', 'userName')
      .addSelect('user.email', 'userEmail')
      .addSelect('COUNT(task.id)', 'taskCount')
      .where('task.assignedToId IS NOT NULL')
      .groupBy('user.id')
      .addGroupBy('user.name')
      .addGroupBy('user.email')
      .orderBy('COUNT(task.id)', 'DESC')
      .getRawMany();

    // Projects by status
    const projectsByStatus = await this.projectsRepository
      .createQueryBuilder('project')
      .select('project.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('project.status')
      .getRawMany();

    // Tasks by status
    const tasksByStatus = await this.tasksRepository
      .createQueryBuilder('task')
      .select('task.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('task.status')
      .getRawMany();

    return {
      tasksPerUser: tasksPerUser.map((item) => ({
        userId: item.userId,
        userName: item.userName,
        userEmail: item.userEmail,
        taskCount: parseInt(item.taskCount, 10),
      })),
      projectsByStatus: projectsByStatus.map((item) => ({
        status: item.status,
        count: parseInt(item.count, 10),
      })),
      tasksByStatus: tasksByStatus.map((item) => ({
        status: item.status,
        count: parseInt(item.count, 10),
      })),
    };
  }

  /**
   * Get projects status distribution
   * Returns the distribution of projects across different statuses
   */
  async getProjectsStatusMetrics() {
    const projectsByStatus = await this.projectsRepository
      .createQueryBuilder('project')
      .select('project.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .addSelect('AVG(project.progress)', 'avgProgress')
      .groupBy('project.status')
      .getRawMany();

    const total = await this.projectsRepository.count();

    return {
      total,
      distribution: projectsByStatus.map((item) => ({
        status: item.status,
        count: parseInt(item.count, 10),
        percentage: total > 0 ? ((parseInt(item.count, 10) / total) * 100).toFixed(2) : '0.00',
        avgProgress: item.avgProgress ? parseFloat(item.avgProgress).toFixed(2) : '0.00',
      })),
    };
  }

  /**
   * Get user activity metrics
   * Returns detailed statistics about user activity
   */
  async getUserActivityMetrics() {
    const userStats = await this.usersRepository
      .createQueryBuilder('user')
      .leftJoin('user.projects', 'project')
      .leftJoin('user.tasks', 'task')
      .select('user.id', 'userId')
      .addSelect('user.name', 'userName')
      .addSelect('user.email', 'userEmail')
      .addSelect('user.role', 'role')
      .addSelect('COUNT(DISTINCT project.id)', 'projectCount')
      .addSelect('COUNT(DISTINCT task.id)', 'taskCount')
      .groupBy('user.id')
      .addGroupBy('user.name')
      .addGroupBy('user.email')
      .addGroupBy('user.role')
      .getRawMany();

    return userStats.map((stat) => ({
      userId: stat.userId,
      userName: stat.userName,
      userEmail: stat.userEmail,
      role: stat.role,
      projectCount: parseInt(stat.projectCount, 10),
      taskCount: parseInt(stat.taskCount, 10),
    }));
  }

  /**
   * Get overall system health metrics
   */
  async getSystemHealthMetrics() {
    const [
      activeUsers,
      inProgressProjects,
      overdueTasks,
      urgentTasks,
    ] = await Promise.all([
      this.usersRepository.count({ where: { isActive: true } }),
      this.projectsRepository.count({
        where: { status: ProjectStatus.IN_PROGRESS },
      }),
      this.tasksRepository
        .createQueryBuilder('task')
        .where('task.dueDate < :today', { today: new Date() })
        .andWhere('task.status != :done', { done: TaskStatus.DONE })
        .getCount(),
      this.tasksRepository.count({
        where: { priority: 'urgent' as any },
      }),
    ]);

    return {
      activeUsers,
      inProgressProjects,
      overdueTasks,
      urgentTasks,
    };
  }
}
