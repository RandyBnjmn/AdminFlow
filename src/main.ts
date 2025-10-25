import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

/**
 * Bootstrap function to initialize the NestJS application
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS for cross-origin requests
  app.enableCors({
    origin: true,
    credentials: true,
  });

  // Set global prefix for all routes
  app.setGlobalPrefix('api');

  // Enable global validation pipe with transformation and whitelist
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties that don't have decorators
      transform: true, // Automatically transform payloads to DTO instances
      forbidNonWhitelisted: true, // Throw errors if non-whitelisted values are provided
      transformOptions: {
        enableImplicitConversion: true, // Allow implicit type conversion
      },
    }),
  );

  // Swagger/OpenAPI Configuration
  const config = new DocumentBuilder()
    .setTitle('AdminFlow Dashboard API')
    .setDescription(
      'API REST completa para gestión de proyectos, tareas, usuarios y métricas. ' +
      'Incluye autenticación JWT, CRUD completo y sistema de métricas en tiempo real.',
    )
    .setVersion('1.0')
    .setContact(
      'AdminFlow Team',
      'https://github.com/adminflow',
      'contact@adminflow.com',
    )
    .setLicense('MIT', 'https://opensource.org/licenses/MIT')
    .addTag('Auth', 'Endpoints de autenticación (Registro y Login)')
    .addTag('Users', 'Gestión de usuarios (CRUD completo)')
    .addTag('Projects', 'Gestión de proyectos con estados y progreso')
    .addTag('Tasks', 'Gestión de tareas con prioridades y asignación')
    .addTag('Metrics', 'Métricas y estadísticas del dashboard')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Ingresa tu token JWT',
        in: 'header',
      },
      'JWT-auth',
    )
    .addServer('http://localhost:3000', 'Servidor de Desarrollo')
    .addServer('https://api.adminflow.com', 'Servidor de Producción')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'AdminFlow API Docs',
    customfavIcon: 'https://nestjs.com/img/logo-small.svg',
    customCss: `
      .topbar-wrapper img { content: url('https://nestjs.com/img/logo-small.svg'); width: 120px; height: auto; }
      .swagger-ui .topbar { background-color: #E0234E; }
    `,
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'none',
      filter: true,
      showRequestDuration: true,
      syntaxHighlight: {
        activate: true,
        theme: 'monokai',
      },
    },
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  
  console.log(`🚀 AdminFlow API is running on: http://localhost:${port}/api`);
  console.log(`📚 Swagger Documentation: http://localhost:${port}/api/docs`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
}

bootstrap();
