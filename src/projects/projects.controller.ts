import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

/**
 * Projects Controller
 * Handles all HTTP requests related to projects
 * All endpoints are protected with JWT authentication
 */
@ApiTags('Projects')
@ApiBearerAuth('JWT-auth')
@Controller('projects')
@UseGuards(JwtAuthGuard)
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  /**
   * Create a new project
   * POST /api/projects
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Crear nuevo proyecto',
    description: 'Crea un nuevo proyecto con estado, fechas y progreso.',
  })
  @ApiResponse({ status: 201, description: 'Proyecto creado exitosamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  create(@Body() createProjectDto: CreateProjectDto) {
    return this.projectsService.create(createProjectDto);
  }

  /**
   * Get all projects
   * GET /api/projects
   */
  @Get()
  @ApiOperation({
    summary: 'Obtener todos los proyectos',
    description: 'Lista todos los proyectos con sus dueños y tareas.',
  })
  @ApiResponse({ status: 200, description: 'Lista de proyectos' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  findAll() {
    return this.projectsService.findAll();
  }

  /**
   * Get a specific project by ID
   * GET /api/projects/:id
   */
  @Get(':id')
  @ApiOperation({
    summary: 'Obtener proyecto por ID',
    description: 'Obtiene un proyecto específico con todas sus relaciones.',
  })
  @ApiParam({ name: 'id', description: 'UUID del proyecto' })
  @ApiResponse({ status: 200, description: 'Proyecto encontrado' })
  @ApiResponse({ status: 404, description: 'Proyecto no encontrado' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  findOne(@Param('id') id: string) {
    return this.projectsService.findOne(id);
  }

  /**
   * Update a project
   * PATCH /api/projects/:id
   */
  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar proyecto',
    description: 'Actualiza los datos de un proyecto existente.',
  })
  @ApiParam({ name: 'id', description: 'UUID del proyecto' })
  @ApiResponse({ status: 200, description: 'Proyecto actualizado' })
  @ApiResponse({ status: 404, description: 'Proyecto no encontrado' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  update(@Param('id') id: string, @Body() updateProjectDto: UpdateProjectDto) {
    return this.projectsService.update(id, updateProjectDto);
  }

  /**
   * Delete a project
   * DELETE /api/projects/:id
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Eliminar proyecto',
    description: 'Elimina permanentemente un proyecto del sistema.',
  })
  @ApiParam({ name: 'id', description: 'UUID del proyecto' })
  @ApiResponse({ status: 204, description: 'Proyecto eliminado' })
  @ApiResponse({ status: 404, description: 'Proyecto no encontrado' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  remove(@Param('id') id: string) {
    return this.projectsService.remove(id);
  }
}
