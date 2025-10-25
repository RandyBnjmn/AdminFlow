import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './entities/project.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

/**
 * Projects Service
 * Handles all business logic related to projects
 */
@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private readonly projectsRepository: Repository<Project>,
  ) {}

  /**
   * Create a new project
   */
  async create(createProjectDto: CreateProjectDto): Promise<Project> {
    const project = this.projectsRepository.create(createProjectDto);
    return this.projectsRepository.save(project);
  }

  /**
   * Get all projects with their relations
   */
  async findAll(): Promise<Project[]> {
    return this.projectsRepository.find({
      relations: ['owner', 'tasks'],
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Find a project by ID
   */
  async findOne(id: string): Promise<Project> {
    const project = await this.projectsRepository.findOne({
      where: { id },
      relations: ['owner', 'tasks', 'tasks.assignedTo'],
    });

    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    return project;
  }

  /**
   * Get all projects owned by a specific user
   */
  async findByOwner(ownerId: string): Promise<Project[]> {
    return this.projectsRepository.find({
      where: { ownerId },
      relations: ['owner', 'tasks'],
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Update a project
   */
  async update(id: string, updateProjectDto: UpdateProjectDto): Promise<Project> {
    const project = await this.findOne(id);
    Object.assign(project, updateProjectDto);
    return this.projectsRepository.save(project);
  }

  /**
   * Delete a project
   */
  async remove(id: string): Promise<void> {
    const project = await this.findOne(id);
    await this.projectsRepository.remove(project);
  }

  /**
   * Get project statistics
   */
  async getStatistics() {
    const total = await this.projectsRepository.count();
    const byStatus = await this.projectsRepository
      .createQueryBuilder('project')
      .select('project.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('project.status')
      .getRawMany();

    return {
      total,
      byStatus,
    };
  }
}
