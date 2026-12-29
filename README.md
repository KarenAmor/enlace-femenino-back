# Enlace Femenino — Backend API (NestJS)

Backend del proyecto **Enlace Femenino**, desarrollado con **NestJS** bajo **Arquitectura Hexagonal (Puertos y Adaptadores)**. Integra base de datos relacional y vectorial en **Neon Postgres (`pgvector`)** junto con **Google Gemini API** para el sistema de asistencia educativa basado en **RAG (Retrieval-Augmented Generation)**.

## 📋 Tabla de Contenidos

- [Estructura del Proyecto](#estructura-del-proyecto)
- [Arquitectura Implementada](#arquitectura-implementada)
- [Tecnologías Principales](#tecnologías-principales)
- [Requisitos Previos](#requisitos-previos)
- [Configuración Inicial](#configuración-inicial)
- [Cómo Ejecutar en Local](#cómo-ejecutar-en-local)
- [Configuración RAG (pgvector + Gemini)](#configuración-rag-pgvector--gemini)
- [Comandos Disponibles](#comandos-disponibles)
- [Buenas Prácticas y Acuerdos de Equipo](#buenas-prácticas-y-acuerdos-de-equipo)
- [Testing](#testing)
- [Despliegue](#despliegue)

---

## 🗂️ Estructura del Proyecto

```text
enlace-femenino-ms-nestjs/
├── docs/
│   └── lineamientos-equipo.md       # Estrategia de ramas, commits y estándares de código
├── src/
│   ├── adapter/                     # Capa de Adaptadores (Hexagonal Architecture)
│   │   ├── in/                      # Adaptadores de entrada (Controllers)
│   │   │   └── http/
│   │   │       └── health.controller.ts
│   │   └── out/                     # Adaptadores de salida (DB y APIs externas)
│   │       ├── gemini/              # Adaptador Google Gemini (Embeddings + LLM)
│   │       │   └── gemini.adapter.ts
│   │       └── postgres/            # Adaptador TypeORM + pgvector (Neon)
│   │           ├── database.module.ts
│   │           ├── pgvector.repository.ts
│   │           ├── typeorm.config.ts
│   │           └── typeorm-health.repository.ts
│   ├── common/                      # Recursos compartidos
│   │   ├── config/                  # Validación estricta de variables de entorno (env.validation.ts)
│   │   ├── exceptions/              # Manejo global de excepciones
│   │   ├── guards/                  # Guards personalizados
│   │   ├── interceptors/            # Interceptores HTTP
│   │   ├── logger/                  # Servicio de logging
│   │   ├── response-states/         # Mensajes estandarizados de respuesta
│   │   ├── strategies/              # Estrategias de autenticación
│   │   └── utils/                   # Utilidades generales
│   ├── domain/                      # Capa de Dominio (Business Logic)
│   │   └── src/
│   │       ├── common/              # Errores y utilidades de dominio
│   │       ├── interface/           # Puertos (IEmbeddingPort, ILlmPort, IVectorStorePort)
│   │       ├── model/               # Entidades de dominio
│   │       └── usecase/             # Casos de uso
│   ├── handler/                     # Orquestadores de casos de uso
│   │   └── get-server-health-status.handler.ts
│   ├── model/                       # DTOs, Mappers, Enums, Excepciones
│   ├── app.module.ts                # Módulo raíz (incluye RagModule)
│   ├── config.module.ts             # Módulo global de configuración
│   ├── instance-domain.module.ts    # Módulo de dominio específico
│   ├── rag.module.ts                # Módulo RAG (Gemini + PgVector)
│   └── main.ts                      # Punto de entrada de la aplicación
├── .env.example                     # Plantilla de variables de entorno
├── .gitignore                       # Ignora .env, node_modules, dist, etc.
├── Dockerfile                       # Imagen de producción
├── docker-compose.yml               # Entorno local opcional
├── package.json
└── tsconfig.json
```

---

## 🏗️ Arquitectura Implementada

### Arquitectura Hexagonal (Puertos y Adaptadores)

```text
ADAPTADORES IN (HTTP Controllers)       → src/adapter/in/http/
        │
        ▼
HANDLERS (Orquestadores)                → src/handler/
        │
        ▼
CASOS DE USO (Lógica de Negocio)        → src/domain/src/usecase/
        │
        ▼
PUERTOS / INTERFACES (Dominio)          → src/domain/src/interface/
        │
        ▼
ADAPTADORES OUT (Postgres / Gemini)     → src/adapter/out/
```

---

## 🛠️ Tecnologías Principales

- **Framework**: NestJS 11.x
- **Lenguaje**: TypeScript 5.9
- **Base de Datos Relacional y Vectorial**: Neon PostgreSQL + `pgvector` (vectores de `768` dimensiones)
- **ORM**: TypeORM 0.3
- **IA / RAG**: Google Gemini API (`@google/genai`) — `text-embedding-004` y `gemini-2.5-flash`
- **Validación**: `class-validator`, `class-transformer`
- **Testing**: Jest 30.x
- **Linting / Formato**: ESLint 9.x + Prettier 3.x
- **Runtime**: Node.js >= 24.11.0

---

## 📦 Requisitos Previos

- **Node.js**: >= 24.11.0
- **npm**: >= 11.6.0
- Cuenta y proyecto en **Neon Postgres** (con `pgvector` habilitado)
- **API Key de Google Gemini** (Google AI Studio)

---

## ⚙️ Configuración Inicial

### 1. Clonar e instalar dependencias

```bash
git clone <repository-url>
cd enlace-femenino-ms-nestjs
npm install
```

### 2. Configurar Variables de Entorno

Crea tu archivo `.env` en la raíz del proyecto (nunca lo subas a GitHub). Debe incluir tanto las variables del boilerplate como las de **Neon** y **Gemini**:

```env
# Database Configuration (Neon Postgres)
DB_HOST=tu-host-pooler.aws.neon.tech
DB_PORT=5432
DB_USERNAME=neondb_owner
DB_PASSWORD=tu_password_de_neon
DB_NAME=neondb
DB_POOL_SIZE=10
DB_MAX_CONNECTIONS=20
DB_MIN_CONNECTIONS=5
DB_CONNECTION_TIMEOUT_IN_MS=5000
DB_IDLE_TIMEOUT_IN_MS=10000
DB_STATEMENT_TIMEOUT_IN_MS=10000
DB_QUERY_TIMEOUT_IN_MS=5000

# Application Configuration
PORT=3000
SERVICE_NAME=enlace-femenino-api
GRAFANA_AGENT_URL=dummy

# Neon
DATABASE_URL="postgresql://neondb_owner:<PASSWORD>@<HOST-POOLER>/neondb?channel_binding=require&sslmode=require"
DATABASE_URL_UNPOOLED="postgresql://neondb_owner:<PASSWORD>@<HOST>/neondb?channel_binding=require&sslmode=require"
NEON_BRANCH=production
NEON_BRANCH_ID=tu_branch_id
NEON_FUNCTION_HOST_SUFFIX=.compute.us-east-2.aws.neon.tech

# Google Gemini (RAG)
GEMINI_API_KEY=tu_api_key_de_ai_studio
GEMINI_EMBEDDING_MODEL=text-embedding-004
GEMINI_CHAT_MODEL=gemini-2.5-flash
```

---

## 🚀 Cómo Ejecutar en Local

```bash
# Desarrollo con hot-reload
npm run start:dev
```

Una vez iniciado, verifica que el servidor esté arriba en:
- **Health Check**: `http://localhost:3000/health`

*(La ruta raíz `/` no tiene controlador asignado por defecto).*

---

## 🧠 Configuración RAG (`pgvector` + Gemini)

En el **SQL Editor** de tu rama en Neon, asegúrate de tener habilitada la extensión y creada la tabla de fragmentos:

```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS knowledge_chunks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic VARCHAR(100) NOT NULL,
  country VARCHAR(50),
  content TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  embedding vector(768)
);


CREATE INDEX IF NOT EXISTS knowledge_chunks_embedding_idx
ON knowledge_chunks
USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);
```

---

## 📜 Comandos Disponibles

```bash
# Desarrollo
npm run start:dev
npm run start:debug

# Build y Producción
npm run build
npm run start:prod

# Testing
npm run test
npm run test:watch
npm run test:cov

# Linting
npm run lint
npm run lint:fix
```

---

## ✨ Buenas Prácticas y Acuerdos de Equipo

1. **Rutas relativas en imports:** Usar imports relativos en lugar de alias `@/*` para garantizar compilación limpia en entornos de despliegue.
2. **Seguridad de credenciales:** Verificar siempre que `.env` esté incluido en `.gitignore`. No exponer claves ni contraseñas en commits o logs.
3. **Validación estricta:** Mantener todas las variables obligatorias declaradas en `src/common/config/env.validation.ts`.
4. **Arquitectura Hexagonal:** La capa de dominio (`src/domain`) no debe depender directamente de NestJS, TypeORM ni SDKs externos.
5. **Respuestas y errores:** Utilizar `HTTPResponse` y `CustomException` para mantener respuestas estandarizadas.
6. **TypeORM:** Nunca habilitar `synchronize: true` en producción.

> Para la estrategia de ramas, commits y estándares de código del equipo, revisa [`docs/lineamientos-equipo.md`](./docs/lineamientos-equipo.md).

---

## 🧪 Testing

```bash
# Ejecutar tests unitarios
npm run test

# Generar reporte de cobertura
npm run test:cov
```

---

## ☁️ Despliegue

Para desplegar el servicio (por ejemplo, en **Render**):
1. Configura el comando de build: `npm install && npm run build`.
2. Configura el comando de inicio: `npm run start:prod`.
3. Carga en la sección **Environment** todas las variables del `.env` (Neon + Gemini + `PORT`).
4. Usa `/health` como endpoint de *Health Check*.

---

## 📄 Licencia y Equipo

**UNLICENSED** — Proyecto **Enlace Femenino**.