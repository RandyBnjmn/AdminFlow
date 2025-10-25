import { Controller, Get, UseGuards } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { MetricsService } from './metrics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

/**
 * Metrics Controller
 * Handles all HTTP requests related to metrics and statistics
 * All endpoints are protected with JWT authentication
 */
@ApiTags('Metrics')
@ApiBearerAuth('JWT-auth')
@Controller('metrics')
@UseGuards(JwtAuthGuard)
export class MetricsController {
  constructor(private readonly metricsService: MetricsService) {}

  /**
   * Get dashboard overview metrics
   * GET /api/metrics/dashboard
   */
  @Get('dashboard')
  @ApiOperation({
    summary: 'Obtener métricas generales del dashboard',
    description:
      'Retorna estadísticas generales: total de usuarios, proyectos, tareas y tasa de completitud',
  })
  @ApiResponse({
    status: 200,
    description: 'Métricas del dashboard obtenidas exitosamente.',
    schema: {
      example: {
        totalUsers: 25,
        totalProjects: 8,
        totalTasks: 42,
        completionRate: 68.5,
      },
    },
  })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  getDashboardMetrics() {
    return this.metricsService.getDashboardMetrics();
  }

  /**
   * Get productivity metrics
   * GET /api/metrics/productivity
   */
  @Get('productivity')
  @ApiOperation({
    summary: 'Obtener métricas de productividad',
    description:
      'Retorna métricas sobre tareas completadas, pendientes, en progreso y tasa de progreso',
  })
  @ApiResponse({
    status: 200,
    description: 'Métricas de productividad obtenidas exitosamente.',
    schema: {
      example: {
        completedTasks: 28,
        pendingTasks: 14,
        inProgressTasks: 8,
        progressRate: 66.7,
      },
    },
  })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  getProductivityMetrics() {
    return this.metricsService.getProductivityMetrics();
  }

  /**
   * Get projects status distribution
   * GET /api/metrics/projects-status
   */
  @Get('projects-status')
  @ApiOperation({
    summary: 'Obtener métricas de estado de proyectos',
    description:
      'Retorna distribución de proyectos por estado: planificación, en progreso, completados, en espera',
  })
  @ApiResponse({
    status: 200,
    description: 'Métricas de estado de proyectos obtenidas exitosamente.',
    schema: {
      example: {
        planning: 2,
        inProgress: 4,
        completed: 1,
        onHold: 1,
      },
    },
  })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  getProjectsStatusMetrics() {
    return this.metricsService.getProjectsStatusMetrics();
  }

  /**
   * Get user activity metrics
   * GET /api/metrics/user-activity
   */
  @Get('user-activity')
  @ApiOperation({
    summary: 'Obtener métricas de actividad de usuarios',
    description:
      'Retorna estadísticas sobre usuarios activos, inactivos y distribución por roles',
  })
  @ApiResponse({
    status: 200,
    description: 'Métricas de actividad de usuarios obtenidas exitosamente.',
    schema: {
      example: {
        activeUsers: 20,
        inactiveUsers: 5,
        usersByRole: {
          admin: 2,
          manager: 5,
          user: 18,
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  getUserActivityMetrics() {
    return this.metricsService.getUserActivityMetrics();
  }

  /**
   * Get system health metrics
   * GET /api/metrics/system-health
   */
  @Get('system-health')
  @ApiOperation({
    summary: 'Obtener métricas de salud del sistema',
    description:
      'Retorna información sobre el estado del sistema: uptime, versión de la API y estado de la base de datos',
  })
  @ApiResponse({
    status: 200,
    description: 'Métricas de salud del sistema obtenidas exitosamente.',
    schema: {
      example: {
        uptime: '5 days, 3 hours',
        apiVersion: '1.0.0',
        databaseStatus: 'healthy',
        timestamp: '2025-01-20T10:30:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 401, description: 'No autorizado.' })
  getSystemHealthMetrics() {
    return this.metricsService.getSystemHealthMetrics();
  }
}
