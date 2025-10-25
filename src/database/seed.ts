import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';
import { Project } from '../projects/entities/project.entity';
import { Task } from '../tasks/entities/task.entity';
import { UserRole } from '../users/enums/user-role.enum';
import { ProjectStatus } from '../projects/enums/project-status.enum';
import { TaskStatus } from '../tasks/enums/task-status.enum';
import { TaskPriority } from '../tasks/enums/task-priority.enum';

/**
 * Database Seeder - VERSIÓN CON DATOS MASIVOS
 * Populates the database with realistic test data
 */
async function seed() {
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 5433,
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_DATABASE || 'adminflow',
    entities: [User, Project, Task],
    synchronize: true,
  });

  try {
    console.log('🌱 Iniciando seed MASIVO de la base de datos...\n');

    await dataSource.initialize();
    console.log('✅ Conexión establecida\n');

    console.log('🧹 Limpiando datos existentes...');
    try {
      await dataSource.query('TRUNCATE TABLE tasks CASCADE');
      await dataSource.query('TRUNCATE TABLE projects CASCADE');
      await dataSource.query('TRUNCATE TABLE users CASCADE');
    } catch (error) {
      console.log('ℹ️  Creando tablas...');
    }
    console.log('✅ Listo\n');

    const hashedPassword = await bcrypt.hash('password123', 10);

    // ============= USUARIOS (55 total) =============
    console.log('👥 Creando usuarios...');
    const userRepository = dataSource.getRepository(User);

    const admins = await userRepository.save([
      {
        email: 'admin@adminflow.com',
        password: hashedPassword,
        name: 'Admin Principal',
        role: UserRole.ADMIN,
        isActive: true,
      },
      {
        email: 'admin.sistemas@adminflow.com',
        password: hashedPassword,
        name: 'Jorge Ramírez',
        role: UserRole.ADMIN,
        isActive: true,
      },
    ]);

    const managersData = [
      'María García',
      'Carlos López',
      'Sofía Martínez',
      'Roberto Díaz',
      'Patricia Ruiz',
      'Eduardo Torres',
      'Lucía Hernández',
      'Fernando Vargas',
    ];

    const managers = await userRepository.save(
      managersData.map((name) => ({
        email: `${name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(' ', '.')}@adminflow.com`,
        password: hashedPassword,
        name,
        role: UserRole.MANAGER,
        isActive: true,
      })),
    );

    const usersData = [
      'Juan Pérez', 'Ana Martínez', 'Pedro Rodríguez', 'Laura Sánchez', 'David Fernández',
      'Carmen González', 'Miguel Jiménez', 'Isabel Moreno', 'Francisco Álvarez', 'Raquel Romero',
      'Javier Navarro', 'Elena Serrano', 'Alberto Vega', 'Mónica Castro', 'Daniel Ortiz',
      'Cristina Ramos', 'Sergio Gil', 'Beatriz Méndez', 'Adrián Cruz', 'Natalia Flores',
      'Pablo Herrera', 'Valeria Prieto', 'Gustavo Peña', 'Silvia Cabrera', 'Ricardo Santos',
      'Andrea León', 'Fernando Molina', 'Gabriela Mendoza', 'Luis Ortega', 'Teresa Aguilar',
      'Marcos Vázquez', 'Pilar Reyes', 'Antonio Delgado', 'Rosa Morales', 'Manuel Ruiz',
      'Dolores Guerrero', 'José Marín', 'Amparo Núñez', 'Ramón Iglesias', 'Encarnación Domínguez',
      'Tomás Rubio', 'Consuelo Pascual', 'Ángel Sanz', 'Inmaculada Ortiz', 'Vicente Garrido',
    ];

    const users = await userRepository.save(
      usersData.map((name, index) => ({
        email: `${name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(' ', '.')}@adminflow.com`,
        password: hashedPassword,
        name,
        role: UserRole.USER,
        isActive: index < 40,
      })),
    );

    const allUsers = [...admins, ...managers, ...users];
    console.log(`✅ ${allUsers.length} usuarios creados\n`);

    // ============= PROYECTOS (18 proyectos) =============
    console.log('📁 Creando proyectos...');
    const projectRepository = dataSource.getRepository(Project);

    const projectsData = [
      { name: 'Plataforma E-commerce', desc: 'Tienda online completa con pagos y envíos', status: ProjectStatus.IN_PROGRESS, start: '2024-08-01', end: '2025-03-31', progress: 65, owner: managers[0] },
      { name: 'App Móvil de Fitness', desc: 'Tracking de ejercicios y nutrición', status: ProjectStatus.IN_PROGRESS, start: '2024-09-15', end: '2025-05-15', progress: 45, owner: managers[0] },
      { name: 'Sistema de Gestión Escolar', desc: 'Administración académica completa', status: ProjectStatus.PLANNING, start: '2025-01-10', end: '2025-09-30', progress: 15, owner: managers[1] },
      { name: 'Dashboard de Analíticas', desc: 'Business Intelligence en tiempo real', status: ProjectStatus.COMPLETED, start: '2024-03-01', end: '2024-08-30', progress: 100, owner: managers[1] },
      { name: 'Portal de Clientes', desc: 'Autogestión y soporte online', status: ProjectStatus.ON_HOLD, start: '2024-07-01', end: '2025-02-28', progress: 30, owner: managers[2] },
      { name: 'API de Integración', desc: 'RESTful API con webhooks', status: ProjectStatus.IN_PROGRESS, start: '2024-09-01', end: '2025-01-15', progress: 75, owner: managers[2] },
      { name: 'Sistema de Facturación', desc: 'Facturación electrónica automática', status: ProjectStatus.COMPLETED, start: '2024-01-15', end: '2024-06-30', progress: 100, owner: managers[3] },
      { name: 'CRM Empresarial', desc: 'Gestión de ventas y clientes', status: ProjectStatus.IN_PROGRESS, start: '2024-10-01', end: '2025-04-30', progress: 40, owner: managers[3] },
      { name: 'Aplicación de Delivery', desc: 'Pedidos y tracking en tiempo real', status: ProjectStatus.IN_PROGRESS, start: '2024-11-01', end: '2025-06-30', progress: 25, owner: managers[4] },
      { name: 'Sistema de Reservas Hoteleras', desc: 'Gestión hotelera integral', status: ProjectStatus.PLANNING, start: '2025-02-01', end: '2025-10-31', progress: 10, owner: managers[4] },
      { name: 'Red Social Corporativa', desc: 'Comunicación interna empresarial', status: ProjectStatus.IN_PROGRESS, start: '2024-07-15', end: '2025-02-28', progress: 55, owner: managers[5] },
      { name: 'Sistema de Inventario', desc: 'Control de stock multi-almacén', status: ProjectStatus.COMPLETED, start: '2024-02-01', end: '2024-07-31', progress: 100, owner: managers[5] },
      { name: 'Plataforma de Cursos Online', desc: 'LMS con certificaciones', status: ProjectStatus.IN_PROGRESS, start: '2024-08-15', end: '2025-05-30', progress: 50, owner: managers[6] },
      { name: 'Sistema de Tickets de Soporte', desc: 'Help desk con SLAs', status: ProjectStatus.IN_PROGRESS, start: '2024-09-01', end: '2025-03-31', progress: 60, owner: managers[6] },
      { name: 'App de Banca Móvil', desc: 'Banking digital seguro', status: ProjectStatus.PLANNING, start: '2025-03-01', end: '2025-12-31', progress: 5, owner: managers[7] },
      { name: 'Sistema de Gestión Documental', desc: 'Digitalización y archivo', status: ProjectStatus.COMPLETED, start: '2023-10-01', end: '2024-04-30', progress: 100, owner: managers[7] },
      { name: 'Marketplace B2B', desc: 'Comercio entre empresas', status: ProjectStatus.ON_HOLD, start: '2024-06-01', end: '2025-03-31', progress: 20, owner: admins[0] },
      { name: 'Sistema de Nómina', desc: 'Cálculo y timbrado de nóminas', status: ProjectStatus.COMPLETED, start: '2024-01-01', end: '2024-05-31', progress: 100, owner: admins[1] },
    ];

    const projects = await projectRepository.save(
      projectsData.map(p => ({
        name: p.name,
        description: p.desc,
        status: p.status,
        startDate: new Date(p.start),
        endDate: new Date(p.end),
        progress: p.progress,
        owner: p.owner,
      }))
    );

    console.log(`✅ ${projects.length} proyectos creados\n`);

    // ============= TAREAS (150+ tareas) =============
    console.log('✓ Creando tareas...');
    const taskRepository = dataSource.getRepository(Task);
    
    const taskTitles = [
      'Análisis de requerimientos',
      'Diseño de arquitectura',
      'Configuración de entorno',
      'Desarrollo de API REST',
      'Implementación de base de datos',
      'Integración con servicios externos',
      'Desarrollo de frontend',
      'Implementar autenticación JWT',
      'Sistema de permisos y roles',
      'Diseño de interfaz de usuario',
      'Desarrollo de dashboard',
      'Optimización de consultas',
      'Implementar caché Redis',
      'Testing unitario',
      'Testing de integración',
      'Testing E2E',
      'Configuración de CI/CD',
      'Documentación técnica',
      'Documentación de usuario',
      'Deploy a staging',
      'Deploy a producción',
      'Revisión de seguridad',
      'Optimización de rendimiento',
      'Implementar logs y monitoreo',
      'Capacitación de usuarios',
      'Migración de datos',
      'Backup y recuperación',
      'SEO y performance',
    ];

    const allTasks = [];
    let userIndex = 0;

    for (const project of projects) {
      // Determinar cuántas tareas según el estado del proyecto
      let taskCount = 8;
      if (project.status === ProjectStatus.COMPLETED) taskCount = 10;
      if (project.status === ProjectStatus.IN_PROGRESS) taskCount = 12;
      if (project.status === ProjectStatus.PLANNING) taskCount = 6;
      if (project.status === ProjectStatus.ON_HOLD) taskCount = 7;

      for (let i = 0; i < taskCount; i++) {
        let taskStatus = TaskStatus.TODO;
        let daysOffset = 30 + i * 7;

        // Distribuir estados según proyecto
        if (project.status === ProjectStatus.COMPLETED) {
          taskStatus = TaskStatus.DONE;
          daysOffset = -120 + i * 10;
        } else if (project.status === ProjectStatus.IN_PROGRESS) {
          const rand = Math.random();
          if (rand < 0.4) taskStatus = TaskStatus.DONE;
          else if (rand < 0.7) taskStatus = TaskStatus.IN_PROGRESS;
          else if (rand < 0.85) taskStatus = TaskStatus.REVIEW;
          else taskStatus = TaskStatus.TODO;
          daysOffset = -30 + i * 10;
        } else if (project.status === ProjectStatus.PLANNING) {
          const rand = Math.random();
          if (rand < 0.3) taskStatus = TaskStatus.IN_PROGRESS;
          else taskStatus = TaskStatus.TODO;
          daysOffset = 20 + i * 15;
        } else if (project.status === ProjectStatus.ON_HOLD) {
          const rand = Math.random();
          if (rand < 0.3) taskStatus = TaskStatus.DONE;
          else if (rand < 0.5) taskStatus = TaskStatus.IN_PROGRESS;
          else taskStatus = TaskStatus.TODO;
          daysOffset = 60 + i * 10;
        }

        // Prioridades variadas
        const priorities = [TaskPriority.LOW, TaskPriority.MEDIUM, TaskPriority.HIGH, TaskPriority.URGENT];
        const priority = priorities[Math.floor(Math.random() * priorities.length)];

        // Asignar usuario (80% de probabilidad)
        const assignedTo = taskStatus !== TaskStatus.TODO && Math.random() > 0.2
          ? users[userIndex++ % users.length]
          : null;

        allTasks.push({
          title: taskTitles[i % taskTitles.length],
          description: `Descripción detallada de: ${taskTitles[i % taskTitles.length]} para el proyecto ${project.name}`,
          status: taskStatus,
          priority: priority,
          dueDate: new Date(Date.now() + daysOffset * 24 * 60 * 60 * 1000),
          project: project,
          assignedTo: assignedTo,
        });
      }
    }

    await taskRepository.save(allTasks);
    console.log(`✅ ${allTasks.length} tareas creadas\n`);

    // ============= RESUMEN =============
    const tasksByStatus = {
      todo: allTasks.filter(t => t.status === TaskStatus.TODO).length,
      inProgress: allTasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length,
      review: allTasks.filter(t => t.status === TaskStatus.REVIEW).length,
      done: allTasks.filter(t => t.status === TaskStatus.DONE).length,
    };

    const projectsByStatus = {
      planning: projects.filter(p => p.status === ProjectStatus.PLANNING).length,
      inProgress: projects.filter(p => p.status === ProjectStatus.IN_PROGRESS).length,
      completed: projects.filter(p => p.status === ProjectStatus.COMPLETED).length,
      onHold: projects.filter(p => p.status === ProjectStatus.ON_HOLD).length,
    };

    console.log('📊 RESUMEN DEL SEED:');
    console.log('='.repeat(60));
    console.log(`👥 Usuarios: ${allUsers.length} (2 admins, 8 managers, 45 users)`);
    console.log(`   Activos: 50 | Inactivos: 5`);
    console.log(`\n📁 Proyectos: ${projects.length}`);
    console.log(`   Completados: ${projectsByStatus.completed}`);
    console.log(`   En progreso: ${projectsByStatus.inProgress}`);
    console.log(`   Planificación: ${projectsByStatus.planning}`);
    console.log(`   En espera: ${projectsByStatus.onHold}`);
    console.log(`\n✓ Tareas: ${allTasks.length}`);
    console.log(`   Por hacer: ${tasksByStatus.todo}`);
    console.log(`   En progreso: ${tasksByStatus.inProgress}`);
    console.log(`   En revisión: ${tasksByStatus.review}`);
    console.log(`   Completadas: ${tasksByStatus.done}`);
    console.log('='.repeat(60));
    console.log('\n🎉 ¡Seed completado exitosamente!\n');

    console.log('📝 CREDENCIALES DE PRUEBA:');
    console.log('='.repeat(60));
    console.log('Admin:    admin@adminflow.com');
    console.log('Manager:  maria.garcia@adminflow.com');
    console.log('User:     juan.perez@adminflow.com');
    console.log('Password: password123 (para todos)');
    console.log('='.repeat(60) + '\n');

    await dataSource.destroy();
  } catch (error) {
    console.error('❌ Error durante el seed:', error);
    process.exit(1);
  }
}

seed();
