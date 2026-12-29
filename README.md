# Boilerplate MS NestJS - Ingeomega

Boilerplate empresarial para microservicios backend desarrollados con NestJS, diseñado siguiendo principios de arquitectura hexagonal (puertos y adaptadores) y mejores prácticas de desarrollo.

## 📋 Tabla de Contenidos

- [Estructura del Proyecto](#estructura-del-proyecto)
- [Arquitectura Implementada](#arquitectura-implementada)
- [Tecnologías Principales](#tecnologías-principales)
- [Requisitos Previos](#requisitos-previos)
- [Configuración Inicial](#configuración-inicial)
- [Cómo Ejecutar en Local](#cómo-ejecutar-en-local)
- [Comandos Disponibles](#comandos-disponibles)
- [Ejemplos de Servicios Implementados](#ejemplos-de-servicios-implementados)
- [Buenas Prácticas](#buenas-prácticas)
- [Testing](#testing)
- [Docker y Contenedores](#docker-y-contenedores)
- [Integración Continua](#integración-continua)

---

## 🗂️ Estructura del Proyecto

```
boilerplate-ms-nestjs/
├── .devcontainer/              # Configuración de DevContainer para desarrollo
│   ├── Dockerfile
│   ├── devcontainer.json
│   └── docker-compose.yml
├── src/
│   ├── adapter/                # Capa de Adaptadores (Hexagonal Architecture)
│   │   ├── in/                 # Adaptadores de entrada (Controllers)
│   │   │   └── http/           # Controladores REST
│   │   │       └── health.controller.ts
│   │   └── out/                # Adaptadores de salida (Repositories)
│   │       └── postgres/       # Implementación TypeORM
│   │           ├── database.module.ts
│   │           ├── typeorm.config.ts
│   │           └── typeorm-health.repository.ts
│   ├── common/                 # Recursos compartidos
│   │   ├── config/             # Configuración y validación de variables de entorno
│   │   ├── exceptions/         # Manejo global de excepciones
│   │   ├── guards/             # Guards personalizados
│   │   ├── interceptors/       # Interceptores HTTP
│   │   ├── logger/             # Servicio de logging
│   │   ├── response-states/    # Mensajes estandarizados de respuesta
│   │   ├── strategies/         # Estrategias de autenticación
│   │   └── utils/              # Utilidades generales
│   ├── domain/                 # Capa de Dominio (Business Logic)
│   │   └── src/
│   │       ├── common/         # Errores y utilidades de dominio
│   │       ├── interface/      # Interfaces de repositorios y servicios
│   │       ├── model/          # Entidades de dominio
│   │       └── usecase/        # Casos de uso (Application Logic)
│   ├── handler/                # Handlers (Orquestadores de casos de uso)
│   │   └── get-server-health-status.handler.ts
│   ├── model/                  # DTOs, Mappers, Exceptions
│   │   ├── dto/                # Data Transfer Objects
│   │   ├── enum/               # Enumeraciones
│   │   ├── exceptions/         # Excepciones personalizadas
│   │   ├── interfaces/         # Interfaces de modelos
│   │   └── mapper/             # Mappers (Domain ↔ DTO)
│   ├── app.module.ts           # Módulo raíz de la aplicación
│   ├── config.module.ts        # Módulo global de configuración
│   ├── instance-domain.module.ts  # Módulo de dominio específico
│   └── main.ts                 # Punto de entrada de la aplicación
├── .dockerignore
├── .editorconfig
├── .env.example                # Variables de entorno de ejemplo
├── .gitignore
├── .nvmrc                      # Versión de Node.js
├── .prettierrc.yaml            # Configuración de Prettier
├── .snyk
├── Dockerfile                  # Dockerfile de producción
├── docker-compose.yml          # Docker Compose para desarrollo local
├── eslint.config.mjs           # Configuración de ESLint
├── jest.config.js              # Configuración de Jest
├── nest-cli.json               # Configuración de NestJS CLI
├── package.json
├── sonar-project.properties    # Configuración de SonarQube
├── tsconfig.json               # Configuración de TypeScript
└── tsconfig.build.json
```

---

## 🏗️ Arquitectura Implementada

### Arquitectura Hexagonal (Puertos y Adaptadores)

El proyecto implementa una arquitectura hexagonal limpia con separación clara de responsabilidades:

```
┌─────────────────────────────────────────────────────────┐
│                     ADAPTADORES IN                       │
│              (Controllers, HTTP, REST)                   │
│                src/adapter/in/http/                      │
└───────────────────────┬─────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                      HANDLERS                            │
│            (Orquestadores de Lógica)                     │
│                  src/handler/                            │
└───────────────────────┬─────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                   CASOS DE USO                           │
│              (Lógica de Negocio)                         │
│              src/domain/src/usecase/                     │
└───────────────────────┬─────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                INTERFACES (PUERTOS)                      │
│              src/domain/src/interface/                   │
└───────────────────────┬─────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                 ADAPTADORES OUT                          │
│          (Repositories, Database, APIs)                  │
│               src/adapter/out/postgres/                  │
└─────────────────────────────────────────────────────────┘
```

### Principios Aplicados

- **Separation of Concerns**: Cada capa tiene una responsabilidad única
- **Dependency Inversion**: Las dependencias apuntan hacia el dominio
- **SOLID Principles**: Código mantenible y escalable
- **Clean Architecture**: Independencia de frameworks y herramientas externas
- **Repository Pattern**: Abstracción del acceso a datos
- **Use Case Pattern**: Encapsulación de lógica de negocio

---

## 🛠️ Tecnologías Principales

- **Framework**: NestJS 11.x
- **Lenguaje**: TypeScript 5.9
- **Base de Datos**: PostgreSQL 16 con TypeORM 0.3
- **Validación**: class-validator, class-transformer
- **Testing**: Jest 30.x
- **Linting**: ESLint 9.x con configuración estricta
- **Formato**: Prettier 3.x
- **Documentación API**: Swagger/OpenAPI
- **HTTP Client**: Axios
- **Autenticación**: Passport JWT
- **Runtime**: Node.js >=24.11.0

---

## 📦 Requisitos Previos

- **Node.js**: >= 24.11.0
- **npm**: >= 11.6.0
- **Docker** (opcional para desarrollo local)
- **PostgreSQL 16** (o usar Docker Compose)

---

## ⚙️ Configuración Inicial

### 1. Clonar el Repositorio

```bash
git clone <repository-url>
cd boilerplate-ms-nestjs
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Configurar Variables de Entorno

Crea un archivo `.env` basado en `.env.example`:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus configuraciones:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=ms-db
DB_POOL_SIZE=10
DB_MAX_CONNECTIONS=20
DB_MIN_CONNECTIONS=5
DB_CONNECTION_TIMEOUT_IN_MS=5000
DB_IDLE_TIMEOUT_IN_MS=10000
DB_STATEMENT_TIMEOUT_IN_MS=10000
DB_QUERY_TIMEOUT_IN_MS=5000

# Application Configuration
PORT=3000
SERVICE_NAME=dummy
GRAFANA_AGENT_URL=dummy
```

---

## 🚀 Cómo Ejecutar en Local

### Opción 1: Usando Docker Compose (Recomendado)

```bash
# Levantar PostgreSQL
docker-compose up -d

# Ejecutar la aplicación en modo desarrollo
npm run start:dev
```

### Opción 2: Sin Docker

Asegúrate de tener PostgreSQL instalado y configurado:

```bash
# Ejecutar en modo desarrollo
npm run start:dev
```

### Opción 3: Usando DevContainer (VS Code)

1. Abre el proyecto en VS Code
2. Instala la extensión "Remote - Containers"
3. Presiona F1 → "Remote-Containers: Reopen in Container"
4. El entorno se configurará automáticamente

### Verificar la Instalación

Una vez la aplicación esté corriendo:

- **API**: http://localhost:3000
- **Swagger UI**: http://localhost:3000/api
- **Health Check**: http://localhost:3000/health

---

## 📜 Comandos Disponibles

### Desarrollo

```bash
# Modo desarrollo con hot-reload
npm run start:dev

# Modo debug
npm run start:debug

# Iniciar sin watch
npm run start
```

### Construcción

```bash
# Compilar el proyecto
npm run build

# Limpiar carpeta dist y compilar
npm run prebuild
```

### Producción

```bash
# Ejecutar versión compilada
npm run start:prod
```

### Testing

```bash
# Ejecutar todos los tests
npm run test

# Tests en modo watch
npm run test:watch

# Tests con cobertura
npm run test:cov

# Tests en modo debug
npm run test:debug
```

### Linting y Formato

```bash
# Ejecutar linter (src + spec)
npm run lint

# Ejecutar linter solo en código fuente
npm run lint:src

# Ejecutar linter solo en tests
npm run lint:spec

# Arreglar automáticamente problemas de linting
npm run lint:fix
npm run lint:fix:src
npm run lint:fix:spec
```

---

## 📚 Ejemplos de Servicios Implementados

### 1. Health Check Service

Servicio completo de verificación de salud del sistema con patrón hexagonal.

#### Controller (Adaptador IN)

```typescript
// src/adapter/in/http/health.controller.ts
@Controller('health')
export class HealthController {
  constructor(
    private readonly handlerGetServerHealthStatus: HandlerGetServerHealthStatus
  ) {}

  @Get()
  async check(): Promise<HTTPResponse> {
    return this.handlerGetServerHealthStatus.execute();
  }
}
```

#### Handler (Orquestador)

```typescript
// src/handler/get-server-health-status.handler.ts
@Injectable()
export class HandlerGetServerHealthStatus {
  constructor(
    @Inject('GetHealthUseCase')
    private readonly getHealthUseCase: GetHealthUseCase
  ) {}

  async execute(): Promise<HTTPResponse> {
    const healthStatus = await this.getHealthUseCase.apply();
    
    if (healthStatus) {
      return new HTTPResponse(
        HttpStatus.OK,
        SUCCESS_STATES_MESSAGES.Success.code,
        SUCCESS_STATES_MESSAGES.Success.message,
        response
      );
    }
    // ... manejo de errores
  }
}
```

#### Use Case (Lógica de Negocio)

```typescript
// src/domain/src/usecase/get-health.usecase.ts
class GetHealthUseCase {
  constructor(
    private readonly healthRepository: IHealthRepository,
    private readonly logger: ILogger
  ) {}

  public async apply(): Promise<boolean> {
    this.logger.log('Checking database health status...');
    return this.healthRepository.checkHealth();
  }
}
```

#### Repository (Adaptador OUT)

```typescript
// src/adapter/out/postgres/typeorm-health.repository.ts
export class TypeOrmHealthRepository implements IHealthRepository {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async checkHealth(): Promise<boolean> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    const results = !!(await queryRunner.query('SELECT 1'));
    await queryRunner.release();
    return results;
  }
}
```

---

## ✨ Buenas Prácticas

### 1. Estructura de Código

#### Organización de Módulos

- **Un módulo por dominio**: Cada funcionalidad de negocio debe tener su propio módulo
- **Módulos globales para recursos compartidos**: Configuración, logging, base de datos
- **Dependency Injection**: Usar siempre el contenedor IoC de NestJS

```typescript
@Module({
  imports: [HttpModule],
  controllers: [HealthController],
  providers: [
    {
      provide: 'TypeOrmHealthRepository',
      useClass: TypeOrmHealthRepository,
    },
    {
      provide: 'GetHealthUseCase',
      useFactory: (healthRepository: IHealthRepository, logger: ILogger) => {
        return new GetHealthUseCase(healthRepository, logger);
      },
      inject: ['TypeOrmHealthRepository', 'ILogger'],
    },
    HandlerGetServerHealthStatus,
  ],
})
export class InstanceDomainModule {}
```

### 2. Naming Conventions

```typescript
// Controllers: <Nombre>Controller
export class HealthController {}

// Use Cases: <Verbo><Nombre>UseCase
export class GetHealthUseCase {}

// Repositories: <Tecnología><Nombre>Repository
export class TypeOrmHealthRepository {}

// Handlers: Handler<Verbo><Nombre>
export class HandlerGetServerHealthStatus {}

// Interfaces: I<Nombre>
export interface IHealthRepository {}

// DTOs: <Nombre>DTO
export class CreateUserDTO {}

// Mappers: <Nombre>Mapper
export class GetServerHealthStatusMapper {}
```

### 3. Manejo de Errores

```typescript
// Usar CustomException para errores de negocio
throw new CustomException(
  ERROR_STATES_MESSAGES.NotFound.code,
  ERROR_STATES_MESSAGES.NotFound.message,
  HttpStatus.NOT_FOUND,
  {id: userId}
);

// El ExceptionManager global capturará todas las excepciones
```

### 4. Validación de DTOs

```typescript
import {IsString, IsNotEmpty, IsEmail} from 'class-validator';

export class CreateUserDTO {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;
}
```

### 5. Logging

```typescript
// Usar el LoggerService inyectado
constructor(
  @Inject('ILogger') private readonly logger: ILogger
) {}

// Niveles de log disponibles
this.logger.log('Información general');
this.logger.debug('Información de debug');
this.logger.warn('Advertencia');
this.logger.error(new Error('Error crítico'));
```

### 6. Respuestas HTTP Estandarizadas

```typescript
// Todas las respuestas siguen el formato HTTPResponse
return new HTTPResponse(
  HttpStatus.OK,
  SUCCESS_STATES_MESSAGES.Success.code,
  SUCCESS_STATES_MESSAGES.Success.message,
  data
);

// Formato de respuesta:
{
  "meta": {
    "trace_id": "..."
  },
  "code": "200",
  "message": "Success",
  "data": { ... }
}
```

### 7. Testing

```typescript
// Tests deben ser descriptivos y seguir AAA pattern
describe('GetHealthUseCase', () => {
  it('should return true when database is healthy', async () => {
    // Arrange
    const mockRepository = {
      checkHealth: jest.fn().mockResolvedValue(true)
    };
    
    // Act
    const useCase = new GetHealthUseCase(mockRepository, mockLogger);
    const result = await useCase.apply();
    
    // Assert
    expect(result).toBe(true);
    expect(mockRepository.checkHealth).toHaveBeenCalledTimes(1);
  });
});
```

### 8. Variables de Entorno

```typescript
// SIEMPRE validar variables de entorno en env.validation.ts
class EnvironmentVariables {
  @IsString()
  DB_HOST!: string;

  @IsNumber()
  DB_PORT!: number;
  
  // ... más validaciones
}
```

### 9. Configuración de TypeORM

```typescript
// NO usar synchronize en producción
synchronize: false,  // ✅ Correcto
synchronize: true,   // ❌ Nunca en producción

// Usar migraciones para cambios de esquema
// Configurar timeouts apropiados
// Usar connection pooling
```

### 10. Seguridad

```typescript
// Usar guards para autenticación/autorización
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UserController {}

// Validar entrada con pipes
@Post()
@UsePipes(ValidationPipe)
async create(@Body() dto: CreateUserDTO) {}

// Sanitizar datos antes de persistir
// No exponer información sensible en logs/errores
```

---

## 🧪 Testing

### Configuración

El proyecto está configurado con Jest para testing unitario y de integración.

```javascript
// jest.config.js
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  coverageDirectory: './coverage',
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    'domain/src/**/*.{ts,tsx}',
    '!src/main.ts',
    '!**/*.interface.{ts,tsx}',
  ],
};
```

### Estructura de Tests

```
src/
├── handler/
│   ├── get-server-health-status.handler.ts
│   └── get-server-health-status.handler.spec.ts
├── adapter/
│   ├── out/
│   │   └── postgres/
│   │       ├── typeorm-health.repository.ts
│   │       └── typeorm-health.repository.spec.ts
└── domain/
    └── src/
        └── usecase/
            ├── get-health.usecase.ts
            └── get-health.usecase.spec.ts
```

### Cobertura de Código

```bash
# Generar reporte de cobertura
npm run test:cov

# Ver reporte en coverage/lcov-report/index.html
```

### Mocking

```typescript
import {mock, mockReset} from 'jest-mock-extended';

const mockRepository = mock<IHealthRepository>();
mockReset(mockRepository);
```

---

## 🐳 Docker y Contenedores

### Docker Compose (Desarrollo)

```bash
# Levantar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down

# Limpiar volúmenes
docker-compose down -v
```

### Dockerfile (Producción)

```bash
# Construir imagen
docker build -t boilerplate-ms-nestjs:latest .

# Ejecutar contenedor
docker run -p 3000:3000 \
  --env-file .env \
  boilerplate-ms-nestjs:latest
```

### DevContainer

El proyecto incluye configuración completa de DevContainer con:
- PostgreSQL preconfigurado
- Extensiones de VS Code
- Herramientas de desarrollo
- SonarLint configurado

---

## 🔄 Integración Continua

### SonarQube

Configuración en `sonar-project.properties`:

```properties
sonar.projectKey=boilerplate-ms-nestjs
sonar.sources=src,domain/src
sonar.tests=src
sonar.test.inclusions=**/*.spec.ts
```

### Pre-commit Hooks

Recomendado usar Husky para:
- Ejecutar linting antes de commit
- Ejecutar tests antes de push
- Validar formato de mensajes de commit

---

## 📄 Licencia

UNLICENSED - Propiedad de Ingeomega

---

## 👥 Equipo

**Autor**: Ingeomega

---

## 📞 Soporte

Para soporte interno, contactar al equipo de arquitectura de Ingeomega.

---

## 🔗 Referencias

- [NestJS Documentation](https://docs.nestjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/)

---

**Happy Coding! 🚀**
