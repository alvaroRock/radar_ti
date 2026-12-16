# Radar TI
### Plataforma de Gestión y Monitoreo de Riesgos Tecnológicos

Radar TI es un proyecto de desarrollo Full Stack orientado a la gestión de activos tecnológicos, identificación de riesgos y seguimiento de controles dentro de una organización.

El objetivo es construir una plataforma centralizada que permita visualizar el estado de la infraestructura tecnológica, organizar información relevante y facilitar la evaluación de riesgos mediante indicadores y herramientas de análisis.

El proyecto contempla una arquitectura modular y la incorporación futura de agentes especializados de inteligencia artificial para apoyar actividades de monitoreo, análisis y gestión de riesgos tecnológicos.

**Estado:** MVP en desarrollo.

---

## Objetivos del proyecto

- Centralizar el inventario de activos tecnológicos.
- Facilitar la identificación y evaluación de riesgos TI.
- Gestionar controles tecnológicos y sus evidencias.
- Visualizar indicadores relacionados con la exposición tecnológica.
- Incorporar mecanismos de alertas y monitoreo.
- Explorar la integración de inteligencia artificial para apoyar el análisis de riesgos.

## Funcionalidades implementadas

### Dashboard
- Panel principal con indicadores de gestión tecnológica.
- Integración con el backend para consultar activos registrados.
- Visualización del estado general de la plataforma.

### Inventario tecnológico
- Registro de activos tecnológicos.
- Consulta del inventario.
- Búsqueda de activos por identificador.
- Actualización y eliminación de registros mediante API.
- Persistencia de información en PostgreSQL.

### API REST
- Backend desarrollado con FastAPI.
- Operaciones CRUD para activos tecnológicos.
- Validación de datos mediante Pydantic.
- Documentación interactiva con Swagger/OpenAPI.
- Gestión de conexiones a PostgreSQL mediante SQLAlchemy.
- Control de versiones del esquema mediante Alembic.

## Arquitectura tecnológica

El proyecto utiliza una arquitectura de monolito modular, separando la interfaz de usuario, la lógica de negocio y la persistencia de datos.

| Componente | Tecnología |
|---|---|
| Frontend | Next.js 16 |
| Lenguaje frontend | TypeScript |
| Estilos | Tailwind CSS 4 |
| Backend | Python 3.12 / FastAPI |
| API | REST |
| ORM | SQLAlchemy 2 |
| Validaciones | Pydantic |
| Base de datos | PostgreSQL 17 |
| Migraciones | Alembic |
| Caché y servicios futuros | Redis 7 |
| Contenedores | Docker / Docker Compose |
| Iconografía | Lucide React |

## Estructura del proyecto

```text
radar_ti/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── repositories/
│   │   └── services/
│   └── alembic/
│
├── frontend/
│   └── src/
│       ├── app/
│       ├── components/
│       └── lib/
│
├── docker-compose.yml
└── README.md
```

## Ejecución local

### Requisitos

- Docker Desktop.
- Docker Compose.
- Git.

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
cd radar_ti
```

### 2. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto con las variables requeridas por Docker Compose:

```env
POSTGRES_DB=radar_ti
POSTGRES_USER=radar_user
POSTGRES_PASSWORD=tu_password

POSTGRES_PORT=5432
BACKEND_PORT=8000
FRONTEND_PORT=3000
REDIS_PORT=