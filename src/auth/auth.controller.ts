import {
  Controller,
  Post,
  Body,
  UseInterceptors,
  ClassSerializerInterceptor,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

/**
 * Auth Controller
 * Handles authentication endpoints (register, login)
 * These endpoints are public (no JWT required)
 */
@ApiTags('Auth')
@Controller('auth')
@UseInterceptors(ClassSerializerInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Register a new user
   * POST /api/auth/register
   */
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Registrar nuevo usuario',
    description: 'Crea una nueva cuenta de usuario con email, password y nombre. El password se hashea automáticamente con bcrypt.',
  })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({
    status: 201,
    description: 'Usuario registrado exitosamente. Retorna el usuario y token JWT.',
    schema: {
      example: {
        user: {
          id: 'uuid-generated',
          email: 'user@example.com',
          name: 'John Doe',
          role: 'user',
          isActive: true,
          createdAt: '2025-10-24T00:00:00.000Z',
          updatedAt: '2025-10-24T00:00:00.000Z',
        },
        access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      },
    },
  })
  @ApiResponse({
    status: 409,
    description: 'Conflicto - El email ya está registrado',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - Datos de entrada inválidos',
  })
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  /**
   * Login user
   * POST /api/auth/login
   */
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Iniciar sesión',
    description: 'Autenticar usuario con email y password. Retorna un token JWT válido por 24 horas.',
  })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 200,
    description: 'Login exitoso. Retorna el usuario y token JWT.',
    schema: {
      example: {
        user: {
          id: 'uuid-generated',
          email: 'user@example.com',
          name: 'John Doe',
          role: 'user',
          isActive: true,
          createdAt: '2025-10-24T00:00:00.000Z',
          updatedAt: '2025-10-24T00:00:00.000Z',
        },
        access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - Credenciales inválidas o usuario inactivo',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request - Datos de entrada inválidos',
  })
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
}
