import type { ProjectSource } from "@/types/project";

/*
 * Cada texto lleva su version en espanol y en ingles lado a lado (`{ es, en }`)
 * para revisar la traduccion frente al original. Un `string` simple es igual
 * en todos los idiomas (nombres propios, tecnologias, cifras).
 * `id` es la clave estable entre idiomas; `slug` es el segmento de URL de cada uno.
 */
export const projects: ProjectSource[] = [
  {
    id: "visor-bim",
    slug: { es: "visor-bim", en: "bim-viewer" },
    seoTitle: {
      es: "Visor BIM con Autodesk APS, Next.js y NestJS",
      en: "BIM Viewer with Autodesk APS, Next.js, and NestJS",
    },
    summary: {
      es: "Plataforma web sobre Autodesk APS para consultar modelos 3D, planos y documentos de proyectos, con permisos por carpeta e incidencias en cualquier archivo.",
      en: "Web platform built on Autodesk APS to view project 3D models, drawings, and documents, with folder-level permissions and issues on any file.",
    },
    category: "Full Stack · BIM",
    company: "Amarilo S.A.S",
    role: "Full Stack · Tech Lead",
    title: { es: "Visor BIM", en: "BIM Viewer" },
    subtitle: "Autodesk APS",
    description: {
      es: "Plataforma web que centraliza la información BIM alojada en <strong>Autodesk Construction Cloud</strong> —modelos 3D, planos y documentos— para los distintos actores de cada proyecto, sin cuentas ni licencias de Autodesk por usuario. La construcción se realizó end-to-end como monorepo <strong>Next.js 15 + NestJS 11</strong> desplegado en <strong>Azure</strong>: visor 3D embebido, permisos <strong>recursivos por carpeta</strong>, sincronización con Autodesk y un módulo de <strong>incidencias para cualquier archivo</strong> —con pin en modelos 3D, planos e imágenes—, avisos por correo, historial y dashboard.",
      en: "Web platform that centralizes the BIM information hosted in <strong>Autodesk Construction Cloud</strong> (3D models, drawings, and documents) for the different stakeholders of each project, without per-user Autodesk accounts or licenses. Built end to end as a <strong>Next.js 15 + NestJS 11</strong> monorepo deployed on <strong>Azure</strong>: an embedded 3D viewer, <strong>recursive folder-level</strong> permissions, synchronization with Autodesk, and an <strong>issues module for any file</strong> (with pins on 3D models, drawings, and images), email notifications, history, and a dashboard.",
    },
    techKeys: ["nextjs", "nestjs", "typescript", "postgresql", "Drizzle", "Zod", "tailwind", "Turborepo", "azure", "CI/CD", "Autodesk APS"],
    links: [],
    year: "2025 - 2026",
    status: { label: { es: "En producción", en: "In production" }, variant: "production" },
    private: true,
    metrics: [
      {
        value: "3D",
        label: { es: "Modelos en el navegador, sin instalar software", en: "Models in the browser, no software to install" },
        color: "#00FFC8",
      },
      { value: "60+", label: { es: "Endpoints REST", en: "REST endpoints" }, color: "#7B61FF" },
      { value: "8", label: { es: "Especialidades en incidencias", en: "Issue disciplines" }, color: "#00FFC8" },
    ],
    caseStudy: {
      challenge: {
        es: "En proyectos de construcción que trabajan con BIM, la información técnica —modelos 3D, planos, fichas técnicas y memorias de cálculo— se concentra en plataformas como Autodesk Construction Cloud. Dar acceso a todos los participantes implica licencias por usuario, y cuando en un mismo proyecto intervienen personas de distintas empresas hace falta un control fino de quién ve qué. Además, quien no tiene cuenta en la plataforma no puede registrar observaciones sobre los archivos. El reto era ofrecer un acceso propio, desde el navegador, en el que cada usuario viera solo lo que le corresponde y las observaciones se registraran y se siguieran en un solo lugar.",
        en: "In construction projects that work with BIM, technical information (3D models, drawings, data sheets, and calculation reports) is concentrated on platforms such as Autodesk Construction Cloud. Giving every participant access requires per-user licenses, and when people from different companies work on the same project, fine-grained control over who sees what is needed. In addition, anyone without an account on the platform cannot record observations on the files. The challenge was to provide a dedicated, browser-based access point where each user would see only what applies to them, and where observations would be recorded and tracked in a single place.",
      },
      solution: [
        {
          es: "Sincronización de proyectos y carpetas desde la API de Autodesk, con caché por niveles y datos de respaldo si Autodesk no responde. Cualquier usuario con acceso puede sincronizar las carpetas de su proyecto desde el explorador.",
          en: "Project and folder synchronization from the Autodesk API, with tiered caching and fallback data if Autodesk does not respond. Any user with access can synchronize their project's folders from the file explorer.",
        },
        {
          es: "Visor 3D embebido y una URL propia por proyecto, carpeta y archivo, que se puede compartir y recargar.",
          en: "Embedded 3D viewer and a dedicated URL for each project, folder, and file that can be shared and reloaded.",
        },
        {
          es: "Explorador al estilo de Autodesk: árbol de carpetas, búsqueda, filtros, historial de versiones y descarga de modelos, planos, PDF, documentos de Office e imágenes.",
          en: "Autodesk-style file explorer: folder tree, search, filters, version history, and downloads of models, drawings, PDFs, Office documents, and images.",
        },
        {
          es: "Usuarios multi-empresa con rol de administrador y roles de proyecto (Contratista, Entidades y Obras). Los permisos se dan por proyecto completo o por carpeta, con herencia recursiva y revocación inmediata.",
          en: "Multi-company users with an administrator role and project roles (Contractor, Entities, and Job Sites). Permissions are granted for an entire project or per folder, with recursive inheritance and immediate revocation.",
        },
        {
          es: "Incidencias en cualquier archivo: con pin en vistas 3D, planos e imágenes, y referenciadas al archivo y su versión en PDF y demás documentos. Llevan responsable, tipo por especialidad, fechas, comentarios, flujo de estados con permisos por rol e historial de cambios.",
          en: "Issues on any file: pinned on 3D views, drawings, and images, and tied to the file and its version in PDFs and other documents. Each issue has an assignee, a discipline-based type, dates, comments, a status workflow with role-based permissions, and a change history.",
        },
        {
          es: "Avisos por correo a quien le toca actuar, una lista de incidencias de todos los proyectos y un dashboard con lo pendiente por estado, especialidad y vencimiento.",
          en: "Email notifications to whoever needs to act, a list of issues across all projects, and a dashboard showing pending items by status, discipline, and due date.",
        },
        {
          es: "Descarga de modelos Revit Cloud (C4R), que llegaban en un paquete que Revit no abría: ahora se entrega solo el modelo anfitrión, 36 MB de 425 MB.",
          en: "Download of Revit Cloud (C4R) models, which used to arrive in a package that Revit could not open: now only the host model is delivered, 36 MB out of 425 MB.",
        },
        {
          es: "Administración de usuarios y empresas, con invitaciones y recuperación de contraseña por correo (Microsoft 365) y bloqueo en cascada al desactivar una empresa.",
          en: "User and company administration, with invitations and password recovery by email (Microsoft 365), and cascading lockout when a company is deactivated.",
        },
      ],
      responsibilities: [
        {
          es: "Liderar el proyecto de principio a fin como Tech Lead: arquitectura, desarrollo full stack, pruebas y despliegue.",
          en: "Led the project end to end as Tech Lead: architecture, full stack development, testing, and deployment.",
        },
        {
          es: "Diseñar el monorepo, el modelo de datos en PostgreSQL y los contratos compartidos entre frontend y backend.",
          en: "Designed the monorepo, the PostgreSQL data model, and the contracts shared between frontend and backend.",
        },
        {
          es: "Implementar la integración con Autodesk Platform Services: sincronización, visor, descargas y permisos por carpeta.",
          en: "Implemented the Autodesk Platform Services integration: synchronization, viewer, downloads, and folder-level permissions.",
        },
        {
          es: "Diseñar y construir el módulo de incidencias, del modelo de datos a los pines en el visor.",
          en: "Designed and built the issues module, from the data model to the pins in the viewer.",
        },
        {
          es: "Configurar el despliegue y la seguridad en Azure: pipeline de CI/CD con OIDC, secretos en Key Vault y App Services por ambiente.",
          en: "Set up deployment and security on Azure: a CI/CD pipeline with OIDC, secrets in Key Vault, and App Services per environment.",
        },
        {
          es: "Definir el proceso de desarrollo con Spec Driven Development: especificaciones con aprobación por fases antes de implementar y pruebas automatizadas según el riesgo de cada requisito.",
          en: "Defined the development process with Spec Driven Development: specifications with phase-by-phase approval before implementation and automated tests based on the risk of each requirement.",
        },
        {
          es: "Usar asistentes de IA en la especificación, la implementación, las pruebas, la revisión y la documentación, con revisión humana de cada cambio, sin credenciales ni datos confidenciales en los prompts, y validación con lint, build y tests en cada pull request.",
          en: "Used AI assistants for specification, implementation, testing, review, and documentation, with human review of every change, no credentials or confidential data in prompts, and validation through lint, build, and tests on every pull request.",
        },
      ],
      architecture: [
        {
          es: "Monorepo Turborepo con Next.js 15 (App Router, React 19), NestJS 11 y paquetes compartidos.",
          en: "Turborepo monorepo with Next.js 15 (App Router, React 19), NestJS 11, and shared packages.",
        },
        {
          es: "Esquemas Zod compartidos: el mismo contrato valida el formulario en el navegador y la petición en el servidor.",
          en: "Shared Zod schemas: the same contract validates the form in the browser and the request on the server.",
        },
        {
          es: "Capas Controller → Service → Repository sobre PostgreSQL con Drizzle ORM.",
          en: "Controller → Service → Repository layers on PostgreSQL with Drizzle ORM.",
        },
        {
          es: "Permisos resueltos con consultas recursivas (CTE), sin consultas N+1. Reglas de integridad garantizadas por índices únicos en la base: una asignación activa por usuario y proyecto, y un número de incidencia que no se repite.",
          en: "Permissions resolved with recursive queries (CTEs), with no N+1 queries. Integrity rules enforced by unique indexes in the database: one active assignment per user and project, and an issue number that is never repeated.",
        },
        {
          es: "Seguridad: contraseñas con Argon2id, sesiones JWT en cookies HttpOnly con rotación de refresh tokens, roles con guards y rate limiting.",
          en: "Security: passwords hashed with Argon2id, JWT sessions in HttpOnly cookies with refresh token rotation, role-based guards, and rate limiting.",
        },
        {
          es: "Tests automatizados con Jest en la API y Vitest en la web, que corren en cada pull request junto con lint y build.",
          en: "Automated tests with Jest for the API and Vitest for the web app, running on every pull request along with lint and build.",
        },
      ],
      infrastructure: [
        {
          name: "Azure App Service (Linux)",
          practice: {
            es: "Frontend y API en servicios separados, cada uno con su plan, y un health check de disponibilidad después de cada despliegue.",
            en: "Frontend and API in separate services, each with its own plan, plus an availability health check after every deployment.",
          },
        },
        {
          name: "Azure Database for PostgreSQL",
          practice: {
            es: "Servidor flexible con conexión SSL a través de un endpoint privado dentro de una red virtual.",
            en: "Flexible Server with an SSL connection through a private endpoint inside a virtual network.",
          },
        },
        {
          name: "Azure Key Vault",
          practice: {
            es: "Los secretos salen de la configuración de la app: App Service los lee por referencia con identidad administrada y un rol RBAC de solo lectura, y la aplicación no arranca si una referencia no se resuelve.",
            en: "Secrets are kept out of the app configuration: App Service reads them by reference using a managed identity and a read-only RBAC role, and the application does not start if a reference cannot be resolved.",
          },
        },
        {
          name: {
            es: "Virtual Network, Private Endpoints y DNS privado",
            en: "Virtual Network, Private Endpoints, and Private DNS",
          },
          practice: {
            es: "La base de datos y los App Services se alcanzan por endpoints privados resueltos con zonas DNS privadas.",
            en: "The database and the App Services are reached through private endpoints resolved with private DNS zones.",
          },
        },
        {
          name: "Microsoft Entra ID + GitHub Actions (OIDC)",
          practice: {
            es: "Despliegue con identidad federada por ambiente: sin contraseñas ni publish profiles guardados en GitHub, con subject inmutable y un rol acotado a publicar en los App Services.",
            en: "Deployment with a federated identity per environment: no passwords or publish profiles stored in GitHub, an immutable subject, and a role scoped to publishing to the App Services.",
          },
        },
        {
          name: "Microsoft Graph (Microsoft 365)",
          practice: {
            es: "Correos enviados desde un buzón corporativo con una app registration limitada al permiso de envío.",
            en: "Emails sent from a corporate mailbox through an app registration limited to the send permission.",
          },
        },
        {
          name: "Application Insights",
          practice: {
            es: "Telemetría y alertas de detección inteligente ante aumentos anómalos de fallos en los ambientes.",
            en: "Telemetry and Smart Detection alerts for anomalous increases in failures across environments.",
          },
        },
        {
          name: { es: "Ambientes separados", en: "Separate environments" },
          practice: {
            es: "Pruebas y producción con su propio grupo de recursos, su propio Key Vault y sus propias credenciales de despliegue.",
            en: "Test and production, each with its own resource group, its own Key Vault, and its own deployment credentials.",
          },
        },
      ],
      results: [
        {
          es: "Los usuarios de cada proyecto consultan y descargan modelos 3D, planos y documentos desde el navegador, sin cuentas ni licencias de Autodesk.",
          en: "Users on each project view and download 3D models, drawings, and documents from the browser, without Autodesk accounts or licenses.",
        },
        {
          es: "Cada usuario ve solo las carpetas asignadas, y un permiso revocado deja de valer de inmediato.",
          en: "Each user sees only their assigned folders, and a revoked permission stops applying immediately.",
        },
        {
          es: "Los modelos Revit Cloud se descargan listos para abrir: 36 MB transferidos en lugar de un paquete de 425 MB.",
          en: "Revit Cloud models download ready to open: 36 MB transferred instead of a 425 MB package.",
        },
        {
          es: "Las observaciones sobre cualquier archivo del proyecto se registran y se siguen dentro del Visor, con responsable, estado, historial y avisos por correo.",
          en: "Observations on any project file are recorded and tracked within the Viewer, with an assignee, status, history, and email notifications.",
        },
        {
          es: "Plataforma en producción con despliegue continuo y sin credenciales de larga vida.",
          en: "Platform in production with continuous deployment and no long-lived credentials.",
        },
      ],
      // Mismas cifras del resultado "36 MB transferidos en lugar de un paquete de 425 MB".
      comparison: { label: "Revit Cloud (C4R)", unit: "MB", before: 425, after: 36 },
      // Figura del hero: las mismas palabras del resumen y la solucion.
      figure: {
        variant: "bim-layers",
        labels: {
          layers: [
            { es: "Modelos 3D", en: "3D models" },
            { es: "Planos", en: "Drawings" },
            { es: "Documentos", en: "Documents" },
          ],
          layerNote: { es: "PDF · Office · imágenes", en: "PDF · Office · images" },
          markers: { es: "incidencias", en: "issues" },
        },
      },
    },
  },
  {
    id: "plataforma-bim",
    slug: { es: "plataforma-bim", en: "bim-construction-budgeting" },
    seoTitle: {
      es: "Plataforma web de presupuestos de construcción con BIM",
      en: "BIM-Based Construction Budgeting Web Platform",
    },
    summary: {
      es: "Aplicación web para presupuestos de construcción: cantidades medidas sobre modelos BIM, APU, precios desde Oracle y acceso con Microsoft Entra ID.",
      en: "Web app for construction budgets: quantities taken off BIM models, unit price analyses, prices from Oracle, and sign-in with Microsoft Entra ID.",
    },
    category: "Full Stack · BIM",
    company: "Amarilo S.A.S",
    role: "Full Stack · Tech Lead",
    title: { es: "Plataforma Presupuestos Construcción", en: "Construction Budgeting Platform" },
    subtitle: "BIM",
    description: {
      es: "Aplicación web para elaborar <strong>presupuestos de construcción</strong> a partir de modelos BIM. Las cantidades se miden sobre los modelos Revit con <strong>Autodesk Platform Services</strong>, se asignan a actividades y APU, y se valoran con precios y negociaciones sincronizados desde <strong>Oracle</strong>. Incluye tres tipos de presupuesto, comparación entre versiones, reportes en Excel y acceso por roles con <strong>Microsoft Entra ID</strong>.",
      en: "Web application for preparing <strong>construction budgets</strong> from BIM models. Quantities are taken off the Revit models with <strong>Autodesk Platform Services</strong>, assigned to activities and unit price analyses, and valued using prices and negotiations synchronized from <strong>Oracle</strong>. It includes three budget types, version comparison, Excel reports, and role-based access with <strong>Microsoft Entra ID</strong>.",
    },
    techKeys: ["nextjs", "typescript", "nodejs", "azure", "postgresql", "tailwind", "Drizzle"],
    links: [],
    year: "2024 - 2026",
    status: { label: { es: "En producción", en: "In production" }, variant: "production" },
    private: true,
    metrics: [
      { value: "3", label: { es: "Tipos de presupuesto", en: "Budget types" }, color: "#00FFC8" },
      {
        value: "BIM",
        label: { es: "Cantidades medidas sobre modelos Revit", en: "Quantities taken off Revit models" },
        color: "#7B61FF",
      },
      {
        value: "Oracle",
        label: { es: "Precios y negociaciones sincronizados", en: "Synchronized prices and negotiations" },
        color: "#00FFC8",
      },
    ],
    caseStudy: {
      challenge: {
        es: "Elaborar un presupuesto de obra implica cruzar información de fuentes distintas: las cantidades salen de los modelos BIM, y los precios y las negociaciones con proveedores, de Oracle. Además, el presupuesto cambia de una etapa del proyecto a otra, y cada versión debe poder compararse con la anterior. El reto era reunir esas fuentes en una sola aplicación web, con acceso controlado por roles, que acompañara el presupuesto desde la etapa temprana hasta la construcción.",
        en: "Preparing a construction budget means cross-referencing information from different sources: quantities come from the BIM models, and prices and supplier negotiations come from Oracle. In addition, the budget changes from one project stage to the next, and each version must be comparable with the previous one. The challenge was to bring those sources together in a single web application, with role-based access control, that would support the budget from the early stage through construction.",
      },
      solution: [
        {
          es: "Una vista de presupuesto con paneles acoplables que reúne en una pantalla la tabla de actividades, el visor 3D, el explorador de archivos de Autodesk, los filtros por propiedades, los precios y los APU.",
          en: "A budget view with dockable panels that brings together on one screen the activities table, the 3D viewer, the Autodesk file explorer, property filters, prices, and unit price analyses.",
        },
        {
          es: "Medición de cantidades sobre los modelos Revit. Se consulta el índice de propiedades de Autodesk para traer solo los elementos medibles (volumen, área, longitud). A eso se suman cantidades manuales y otras cantidades importables.",
          en: "Quantity takeoff from the Revit models. The Autodesk property index is queried to retrieve only measurable elements (volume, area, length). Manual quantities and other importable quantities are added to these.",
        },
        {
          es: "Un asistente de dos pasos para asignar cantidades a actividades, que muestra qué está asignado, qué está parcial y qué falta.",
          en: "A two-step wizard to assign quantities to activities, showing what is assigned, what is partial, and what is missing.",
        },
        {
          es: "Análisis de precios unitarios (APU) con una maestra de actividades y artículos, que se puede copiar entre presupuestos y actualizar desde la maestra.",
          en: "Unit price analyses with a master list of activities and items, which can be copied between budgets and updated from the master list.",
        },
        {
          es: "Precios por ciudad y negociaciones vigentes (proveedor, zona y vencimiento) sincronizados desde Oracle. También se pueden importar precios por CSV, con validación y motivo de rechazo por fila.",
          en: "Prices by city and active negotiations (supplier, zone, and expiration) synchronized from Oracle. Prices can also be imported via CSV, with validation and a rejection reason per row.",
        },
        {
          es: "Operaciones sobre presupuestos: compararlos, duplicarlos entre proyectos, bloquear los cerrados y asignarles etiquetas y fechas de entrega.",
          en: "Budget operations: comparing them, duplicating them across projects, locking closed ones, and assigning them tags and delivery dates.",
        },
        {
          es: "Reportes y exportaciones a Excel, incluida una plantilla para Oracle, e importación de históricos de proyectos anteriores.",
          en: "Excel reports and exports, including a template for Oracle, and import of historical data from previous projects.",
        },
        {
          es: "Administración de usuarios y permisos por tabla, con registro de auditoría de cada cambio.",
          en: "Management of users and per-table permissions, with an audit log of every change.",
        },
      ],
      responsibilities: [
        {
          es: "Desarrollar los módulos de cantidades (medidas, manuales y otras), precios, APU y comparación de presupuestos.",
          en: "Developed the modules for quantities (taken off, manual, and other), prices, unit price analyses, and budget comparison.",
        },
        {
          es: "Implementar la medición de cantidades sobre modelos Revit con el índice de propiedades de Autodesk Platform Services.",
          en: "Implemented quantity takeoff from Revit models using the Autodesk Platform Services property index.",
        },
        {
          es: "Integrar los precios y las negociaciones de Oracle, y la exportación de plantillas.",
          en: "Integrated Oracle prices and negotiations, and the template export.",
        },
        {
          es: "Diseñar los subpaquetes con herencia de actividades y cantidades, y el duplicado de presupuestos entre proyectos.",
          en: "Designed subpackages with inheritance of activities and quantities, and budget duplication across projects.",
        },
        {
          es: "Migrar la base de datos a Azure PostgreSQL y el inicio de sesión a Microsoft Entra ID, con roles por grupo.",
          en: "Migrated the database to Azure PostgreSQL and sign-in to Microsoft Entra ID, with group-based roles.",
        },
        {
          es: "Implementar la auditoría de cambios, las validaciones de integridad al eliminar y las inserciones por lotes.",
          en: "Implemented change auditing, integrity validations on deletion, and batch inserts.",
        },
        {
          es: "Construir componentes reutilizables (tablas con paginación y filtros, árbol, formularios y modales) y el módulo de usuarios.",
          en: "Built reusable components (tables with pagination and filters, tree, forms, and modals) and the users module.",
        },
        {
          es: "Documentar la arquitectura en Azure y los formatos de importación.",
          en: "Documented the Azure architecture and the import formats.",
        },
        {
          es: "Usar asistentes de IA en la planeación, la implementación, las pruebas, la revisión y la documentación, con revisión humana de cada cambio, sin credenciales ni datos confidenciales en los prompts, y validación con pruebas automatizadas en el pipeline de CI.",
          en: "Used AI assistants for planning, implementation, testing, review, and documentation, with human review of every change, no credentials or confidential data in prompts, and validation through automated tests in the CI pipeline.",
        },
      ],
      architecture: [
        {
          es: "Next.js 14 (App Router) con TypeScript y server actions. Rutas paralelas separan la aplicación autenticada del login.",
          en: "Next.js 14 (App Router) with TypeScript and server actions. Parallel routes separate the authenticated application from the login.",
        },
        {
          es: "PostgreSQL con Drizzle ORM, en un esquema dedicado.",
          en: "PostgreSQL with Drizzle ORM, in a dedicated schema.",
        },
        {
          es: "Autorización centralizada: cada server action pasa por un wrapper que valida la sesión, el rol, el permiso por tabla y el bloqueo del presupuesto.",
          en: "Centralized authorization: every server action goes through a wrapper that validates the session, the role, the per-table permission, and the budget lock.",
        },
        {
          es: "Auditoría de cada cambio con reintentos y respaldo en disco, sin bloquear la operación principal.",
          en: "Auditing of every change with retries and on-disk backup, without blocking the main operation.",
        },
        {
          es: "Transacciones e inserciones por lotes de 500 filas, para no superar el límite de parámetros de PostgreSQL.",
          en: "Transactions and batch inserts of 500 rows, to stay within the PostgreSQL parameter limit.",
        },
        {
          es: "Integridad al eliminar: validaciones dentro de la transacción y limpieza de precios huérfanos.",
          en: "Integrity on deletion: validations within the transaction and cleanup of orphaned prices.",
        },
        {
          es: "Interfaz con Tailwind CSS, Radix UI, TanStack Table y flexlayout-react. Exportaciones con xlsx.",
          en: "UI built with Tailwind CSS, Radix UI, TanStack Table, and flexlayout-react. Exports with xlsx.",
        },
        {
          es: "Integraciones con Autodesk Platform Services (Viewer, Data Management y Model Properties), servicios web de Oracle y Microsoft Graph.",
          en: "Integrations with Autodesk Platform Services (Viewer, Data Management, and Model Properties), Oracle web services, and Microsoft Graph.",
        },
      ],
      infrastructure: [
        {
          name: "Azure App Service",
          practice: {
            es: "Pruebas y producción en planes separados. Un aviso visible marca cuándo la aplicación trabaja contra la base de pruebas.",
            en: "Test and production on separate plans. A visible banner indicates when the application is working against the test database.",
          },
        },
        {
          name: "Azure Database for PostgreSQL",
          practice: { es: "Servidor flexible por ambiente.", en: "Flexible Server per environment." },
        },
        {
          name: { es: "Virtual Network y Private Endpoints", en: "Virtual Network and Private Endpoints" },
          practice: {
            es: "Los recursos se conectan por endpoints privados dentro de una red virtual.",
            en: "Resources connect through private endpoints inside a virtual network.",
          },
        },
        {
          name: "Microsoft Entra ID (OIDC)",
          practice: {
            es: "Inicio de sesión con la cuenta corporativa. Solo entran los usuarios de los grupos autorizados, y cada grupo corresponde a un rol de la aplicación.",
            en: "Sign-in with the corporate account. Only users in authorized groups can access it, and each group maps to an application role.",
          },
        },
        {
          name: "Microsoft Graph",
          practice: {
            es: "Token de aplicación (client credentials) para listar los usuarios de cada rol.",
            en: "Application token (client credentials) to list the users in each role.",
          },
        },
        {
          name: { es: "Application Insights y alertas", en: "Application Insights and alerts" },
          practice: {
            es: "Telemetría por ambiente, alertas por correo de CPU y almacenamiento de la base de producción, y detección inteligente de fallos en pruebas.",
            en: "Telemetry per environment, email alerts for CPU and storage on the production database, and Smart Detection of failures in test.",
          },
        },
        {
          name: "Azure Backup",
          practice: {
            es: "Copias de seguridad de la base de producción en un almacén de respaldo.",
            en: "Backups of the production database in a backup vault.",
          },
        },
      ],
      results: [
        {
          es: "El presupuesto se arma en una sola aplicación: cantidades desde los modelos BIM, precios desde Oracle y APU, en la misma vista.",
          en: "The budget is built in a single application: quantities from BIM models, prices from Oracle, and unit price analyses, all in the same view.",
        },
        {
          es: "Tres tipos de presupuesto acompañan el proyecto desde la etapa temprana hasta la construcción.",
          en: "Three budget types support the project from the early stage through construction.",
        },
        {
          es: "Cada cambio queda auditado, y los presupuestos cerrados se bloquean para evitar modificaciones.",
          en: "Every change is audited, and closed budgets are locked to prevent modifications.",
        },
        {
          es: "Aplicación en producción en Azure, con ambientes separados, monitoreo y copias de seguridad.",
          en: "Application in production on Azure, with separate environments, monitoring, and backups.",
        },
      ],
      // Figura del hero: cantidades del modelo Revit y precios de Oracle que
      // forman el presupuesto (palabras del resumen, la solucion y las cifras).
      figure: {
        variant: "budget-flow",
        labels: {
          model: { es: "Modelo Revit", en: "Revit model" },
          measures: { es: "volumen · área · longitud", en: "volume · area · length" },
          prices: { es: "Precios · Oracle", en: "Oracle prices" },
          apu: { es: "APU", en: "Unit price analysis" },
          budget: { es: "Presupuesto", en: "Budget" },
        },
      },
    },
  },
  {
    id: "infraestructura-cloud",
    slug: { es: "infraestructura-cloud", en: "azure-cloud-sso-migration" },
    seoTitle: {
      es: "Migración de Supabase a Azure PostgreSQL y SSO con Microsoft Entra ID",
      en: "Supabase to Azure PostgreSQL Migration and Entra ID SSO",
    },
    summary: {
      es: "Migración de dos aplicaciones en producción de Supabase a Azure PostgreSQL e inicio de sesión único con Microsoft Entra ID (OIDC) y roles por grupo.",
      en: "Two production apps migrated from Supabase to Azure PostgreSQL, with single sign-on through Microsoft Entra ID (OIDC) and group-based roles.",
    },
    category: "Backend · Cloud",
    company: "Amarilo S.A.S",
    role: "Full Stack · Tech Lead",
    title: "Cloud & Auth",
    subtitle: "Azure",
    description: {
      es: "Dos aplicaciones web en producción dejaron <strong>Supabase</strong> y pasaron a Azure. Sus bases de datos se migraron a <strong>Azure Database for PostgreSQL</strong>, y el acceso, que dependía de Supabase Auth y de una contraseña compartida, se reemplazó por <strong>inicio de sesión único con Microsoft Entra ID</strong> (OIDC). Cada aplicación admite solo a los usuarios autorizados y asigna los permisos según los grupos de la organización.",
      en: "Two production web applications moved off <strong>Supabase</strong> and onto Azure. Their databases were migrated to <strong>Azure Database for PostgreSQL</strong>, and access, which relied on Supabase Auth and a shared password, was replaced with <strong>single sign-on through Microsoft Entra ID</strong> (OIDC). Each application admits only authorized users and assigns permissions based on the organization's groups.",
    },
    techKeys: ["nextjs", "typescript", "nodejs", "azure", "postgresql", "Drizzle", "supabase", "git"],
    links: [],
    year: "2025",
    status: { label: { es: "En producción", en: "In production" }, variant: "production" },
    private: true,
    metrics: [
      {
        value: "2",
        label: { es: "Apps migradas de Supabase a Azure", en: "Apps migrated from Supabase to Azure" },
        color: "#00FFC8",
      },
      {
        value: "SSO",
        label: { es: "Microsoft Entra ID (OIDC)", en: "Microsoft Entra ID (OIDC)" },
        color: "#0078D4",
      },
      {
        value: "Roles",
        label: { es: "Asignados desde grupos de Entra ID", en: "Assigned from Entra ID groups" },
        color: "#A259FF",
      },
    ],
    caseStudy: {
      challenge: {
        es: "Dos aplicaciones web en producción dependían de Supabase para su base de datos y su autenticación, fuera de Azure. Cada una manejaba su propio acceso: una con usuarios y contraseñas en Supabase Auth, y la otra con una contraseña compartida para todo el sitio, marcada en el propio código como temporal hasta tener inicio de sesión único. El reto era llevar los datos a Azure y reemplazar ambos mecanismos por la identidad corporativa, con permisos basados en grupos.",
        en: "Two production web applications depended on Supabase for their database and authentication, outside Azure. Each handled its own access: one with users and passwords in Supabase Auth, and the other with a single shared password for the entire site, flagged in the code itself as temporary until single sign-on was in place. The challenge was to move the data to Azure and replace both mechanisms with the corporate identity, with group-based permissions.",
      },
      solution: [
        {
          es: "Migración de las bases de datos de ambas aplicaciones de Supabase a Azure Database for PostgreSQL.",
          en: "Migration of both applications' databases from Supabase to Azure Database for PostgreSQL.",
        },
        {
          es: "Inicio de sesión único con Microsoft Entra ID (OIDC) mediante NextAuth, en reemplazo de Supabase Auth y de la contraseña compartida.",
          en: "Single sign-on with Microsoft Entra ID (OIDC) through NextAuth, replacing Supabase Auth and the shared password.",
        },
        {
          es: "Admisión controlada: en una aplicación solo entran los usuarios de los grupos autorizados; en la otra, las cuentas del dominio corporativo.",
          en: "Controlled admission: in one application, only users in authorized groups can sign in; in the other, accounts in the corporate domain.",
        },
        {
          es: "Roles a partir de los grupos de Entra ID: cinco roles en una aplicación y un grupo administrador en la otra, verificados en el middleware y en el servidor.",
          en: "Roles derived from Entra ID groups: five roles in one application and an administrator group in the other, verified in the middleware and on the server.",
        },
        {
          es: "Microsoft Graph, con un token de aplicación (client credentials), para listar los usuarios de cada rol.",
          en: "Microsoft Graph, with an application token (client credentials), to list the users in each role.",
        },
        {
          es: "Retiro del código y las dependencias de Supabase: clientes, middleware, esquema de autenticación y funciones.",
          en: "Removal of Supabase code and dependencies: clients, middleware, authentication schema, and functions.",
        },
      ],
      responsibilities: [
        {
          es: "Implementar la autenticación con NextAuth y Microsoft Entra ID, y el control de acceso por grupos y roles.",
          en: "Implemented authentication with NextAuth and Microsoft Entra ID, and group- and role-based access control.",
        },
        {
          es: "Adaptar el middleware de rutas protegidas y la autorización de las acciones del servidor a la nueva sesión.",
          en: "Adapted the protected-route middleware and the authorization of server actions to the new session.",
        },
        {
          es: "Integrar Microsoft Graph para consultar los miembros de los grupos de cada rol.",
          en: "Integrated Microsoft Graph to query the members of each role's groups.",
        },
        {
          es: "Retirar Supabase del código y documentar la arquitectura de cada aplicación en Azure.",
          en: "Removed Supabase from the code and documented each application's architecture on Azure.",
        },
      ],
      architecture: [
        {
          es: "Next.js con NextAuth y el proveedor de Microsoft Entra ID (OIDC).",
          en: "Next.js with NextAuth and the Microsoft Entra ID provider (OIDC).",
        },
        {
          es: "Azure Database for PostgreSQL con Drizzle ORM y node-postgres.",
          en: "Azure Database for PostgreSQL with Drizzle ORM and node-postgres.",
        },
        {
          es: "Middleware de NextAuth que exige sesión en las rutas privadas, con una segunda verificación del rol en el servidor.",
          en: "NextAuth middleware that requires a session on private routes, with a second role check on the server.",
        },
        {
          es: "Roles tomados del claim de grupos del token, con los tipos de la sesión extendidos en TypeScript.",
          en: "Roles taken from the token's groups claim, with the session types extended in TypeScript.",
        },
        {
          es: "Microsoft Graph con client credentials para leer los miembros de los grupos.",
          en: "Microsoft Graph with client credentials to read group members.",
        },
      ],
      results: [
        {
          es: "Dos aplicaciones en producción funcionan sobre Azure PostgreSQL, sin dependencias de Supabase.",
          en: "Two production applications run on Azure PostgreSQL, with no Supabase dependencies.",
        },
        {
          es: "Los usuarios entran con su cuenta corporativa de Microsoft: se retiraron los usuarios de Supabase Auth y la contraseña compartida.",
          en: "Users sign in with their corporate Microsoft account: the Supabase Auth users and the shared password were retired.",
        },
        {
          es: "Agregar o quitar a alguien de un grupo de Entra ID cambia su acceso, sin tocar el código.",
          en: "Adding someone to or removing them from an Entra ID group changes their access, without touching the code.",
        },
      ],
      // Figura del hero: Entra ID reparte roles por grupo a las dos apps (cinco
      // roles y un grupo administrador), sobre Azure PostgreSQL; Supabase queda fuera.
      figure: {
        variant: "identity-roles",
        labels: {
          roles: { es: "Roles por grupo", en: "Group-based roles" },
          graph: { es: "Microsoft Graph", en: "Microsoft Graph" },
          database: { es: "Azure PostgreSQL", en: "Azure PostgreSQL" },
          retired: { es: "Supabase", en: "Supabase" },
        },
      },
    },
  },
  {
    id: "design-system-bim",
    slug: { es: "design-system-bim", en: "bim-design-system" },
    seoTitle: {
      es: "Design System con Atomic Design en React y Figma",
      en: "Design System with Atomic Design in React and Figma",
    },
    summary: {
      es: "Sistema de componentes para aplicaciones BIM: de prototipos en Figma a más de 20 componentes React bajo Atomic Design.",
      en: "Component system for BIM applications: from Figma prototypes to more than 20 React components built with Atomic Design.",
    },
    category: "Frontend · UX/UI",
    company: "Amarilo S.A.S",
    role: "Frontend Developer",
    title: "Design System",
    subtitle: "Atomic BIM",
    description: {
      es: "Se diseñó e implementó un sistema de componentes desde la creación de <strong>prototipos en Figma</strong> hasta la estandarización bajo principios de <strong>Atomic Design</strong> en React + Tailwind, reduciendo la duplicación de UI y acelerando la entrega visual del equipo.",
      en: "Designed and implemented a component system, from <strong>Figma prototypes</strong> to standardization under <strong>Atomic Design</strong> principles in React + Tailwind, reducing UI duplication and speeding up the team's visual delivery.",
    },
    techKeys: ["React.js", "typescript", "figma", "nextjs", "tailwind", "CSS3"],
    links: [],
    year: "2024",
    status: { label: { es: "En producción", en: "In production" }, variant: "production" },
    private: true,
    metrics: [
      { value: "+80%", label: { es: "Adopción usuarios", en: "User adoption" }, color: "#00FFC8" },
      { value: "20+", label: { es: "Componentes", en: "Components" }, color: "#A259FF" },
      { value: "Atomic", label: { es: "Metodología", en: "Methodology" }, color: "#8B949E" },
    ],
    caseStudy: {
      challenge: {
        es: "Un conjunto de aplicaciones BIM crecía rápido y cada pantalla nueva repetía botones, formularios y tablas con pequeñas diferencias. La duplicación hacía más lento el desarrollo, generaba inconsistencias visuales y complicaba el mantenimiento. El equipo necesitaba un lenguaje visual común y un catálogo de componentes que se pudiera reutilizar en todos los proyectos.",
        en: "A set of BIM applications was growing fast, and every new screen repeated buttons, forms, and tables with small differences. The duplication slowed down development, created visual inconsistencies, and made maintenance harder. The team needed a shared visual language and a component catalog that could be reused across all projects.",
      },
      solution: [
        {
          es: "Prototipos en Figma para definir el lenguaje visual antes de escribir código.",
          en: "Figma prototypes to define the visual language before writing code.",
        },
        {
          es: "Más de 20 componentes React organizados bajo Atomic Design: átomos, moléculas y organismos.",
          en: "More than 20 React components organized under Atomic Design: atoms, molecules, and organisms.",
        },
        {
          es: "Estilos con Tailwind CSS y tipado estricto con TypeScript.",
          en: "Styling with Tailwind CSS and strict typing with TypeScript.",
        },
        {
          es: "Estandarización de patrones de interfaz para que cada equipo construya pantallas a partir de piezas existentes.",
          en: "Standardized interface patterns so each team builds screens from existing pieces.",
        },
      ],
      responsibilities: [
        {
          es: "Diseñar los prototipos y el sistema visual en Figma.",
          en: "Designed the prototypes and the visual system in Figma.",
        },
        {
          es: "Implementar los componentes en React, TypeScript y Tailwind CSS.",
          en: "Implemented the components in React, TypeScript, and Tailwind CSS.",
        },
        {
          es: "Definir la estructura Atomic Design y las convenciones de uso.",
          en: "Defined the Atomic Design structure and usage conventions.",
        },
        {
          es: "Acompañar al equipo en la adopción del sistema en las aplicaciones existentes.",
          en: "Supported the team in adopting the system in existing applications.",
        },
      ],
      architecture: [
        {
          es: "Componentes React + TypeScript organizados por niveles de Atomic Design.",
          en: "React + TypeScript components organized by Atomic Design levels.",
        },
        {
          es: "Tailwind CSS y CSS3 para estilos consistentes.",
          en: "Tailwind CSS and CSS3 for consistent styling.",
        },
        { es: "Integración en aplicaciones Next.js.", en: "Integration into Next.js applications." },
        { es: "Figma como fuente de verdad del diseño.", en: "Figma as the design source of truth." },
      ],
      results: [
        { es: "Más de 20 componentes reutilizables.", en: "More than 20 reusable components." },
        { es: "Adopción superior al 80 % entre los usuarios.", en: "Adoption above 80% among users." },
        {
          es: "Menos duplicación de interfaz y entregas visuales más rápidas.",
          en: "Less UI duplication and faster visual delivery.",
        },
      ],
      // Figura del hero: los tres niveles de Atomic Design que nombra la solucion.
      figure: {
        variant: "atomic-layers",
        labels: {
          organisms: { es: "Organismos", en: "Organisms" },
          molecules: { es: "Moléculas", en: "Molecules" },
          atoms: { es: "Átomos", en: "Atoms" },
        },
      },
    },
  },
  {
    id: "migracion-etl-sector-judicial",
    slug: { es: "migracion-etl-sector-judicial", en: "judicial-sector-etl-migration" },
    seoTitle: {
      es: "Framework de migración ETL en Azure Databricks para una entidad pública",
      en: "Azure Databricks ETL Migration Framework for a Public Agency",
    },
    summary: {
      es: "Framework ETL en Azure Databricks para migrar datos y documentos de un sistema legado SQL Server, con extracción incremental, conciliación y control de errores.",
      en: "ETL framework on Azure Databricks to migrate data and documents from a legacy SQL Server system, with incremental extraction, reconciliation, and error control.",
    },
    category: "Data · ETL · Cloud",
    company: "PwC Colombia",
    role: {
      es: "Desarrolladora Full Stack · Consultoría independiente",
      en: "Full Stack Developer · Independent consulting",
    },
    title: { es: "Migración ETL Sector Judicial", en: "Judicial Sector ETL Migration" },
    subtitle: {
      es: "Extracción, staging y trazabilidad en Azure",
      en: "Extraction, staging, and traceability on Azure",
    },
    description: {
      es: "Proceso de <strong>migración de datos</strong> para una entidad del sector público de la rama judicial: datos y documentos de un sistema legado en <strong>SQL Server</strong> pasan a una nueva plataforma. Se construyó sobre <strong>Azure Databricks</strong>, <strong>ADLS Gen2</strong> y <strong>Azure SQL</strong>, con extracción incremental, carga a staging, conciliación, bitácora de rechazos y trazabilidad de cada corrida.",
      en: "<strong>Data migration</strong> process for a public-sector agency in the judicial branch: data and documents from a legacy <strong>SQL Server</strong> system move to a new platform. Built on <strong>Azure Databricks</strong>, <strong>ADLS Gen2</strong>, and <strong>Azure SQL</strong>, with incremental extraction, staging loads, reconciliation, a rejection log, and traceability for every run.",
    },
    techKeys: ["python", "pyspark", "databricks", "azure", "sqlserver", "git"],
    links: [],
    year: "2026",
    status: { label: { es: "Finalizado", en: "Completed" }, variant: "archived" },
    private: true,
    metrics: [
      {
        value: "2",
        label: { es: "Sprints con entregables definidos", en: "Sprints with defined deliverables" },
        color: "#00FFC8",
      },
      { value: "7", label: { es: "Historias de usuario a cargo", en: "User stories owned" }, color: "#7B61FF" },
      {
        value: "Azure",
        label: { es: "Databricks, ADLS Gen2 y Azure SQL", en: "Databricks, ADLS Gen2, and Azure SQL" },
        color: "#00FFC8",
      },
    ],
    caseStudy: {
      challenge: {
        es: "Una entidad del sector público de la rama judicial necesitaba migrar la información de un sistema legado (dos bases SQL Server on-premises y un repositorio de documentos Word, PDF y HTML) a una nueva plataforma. El primer reto fue entender el sistema antiguo antes de diseñar la migración: construir su flujo AS-IS para saber quién escribe y quién lee los datos, cómo llegan los documentos al repositorio, qué integraciones y procesos automáticos existen y dónde nacen las inconsistencias. Además, la migración tenía dos momentos, una carga histórica y cargas incrementales que se pudieran volver a ejecutar, y los dos sistemas debían convivir hasta que se validara el destino. Al origen solo se podía acceder en lectura y por VPN. Cada registro tenía que quedar trazable y conciliado, y los errores, clasificados para poder reprocesarlos.",
        en: "A public-sector agency in the judicial branch needed to migrate the information in a legacy system (two on-premises SQL Server databases and a repository of Word, PDF, and HTML documents) to a new platform. The first challenge was to understand the old system before designing the migration: mapping its AS-IS flow to learn who writes and who reads the data, how documents reach the repository, what integrations and automated processes exist, and where inconsistencies originate. In addition, the migration had two phases, a historical load and incremental loads that could be re-run, and both systems had to coexist until the target was validated. The source could only be accessed read-only and over VPN. Every record had to be traceable and reconciled, and errors had to be classified so they could be reprocessed.",
      },
      solution: [
        {
          es: "Análisis del flujo de datos actual y de la volumetría del origen.",
          en: "Analysis of the current data flow and the source data volumes.",
        },
        {
          es: "Modelo de homologación (staging) con campos estándar, para unificar los datos de las dos bases origen.",
          en: "Standardization model (staging) with standard fields, to unify the data from the two source databases.",
        },
        {
          es: "Alistamiento del ambiente de desarrollo: accesos, conexiones y arquitectura objetivo en Azure.",
          en: "Development environment setup: access, connections, and target architecture on Azure.",
        },
        {
          es: "Logging técnico y manejo centralizado de excepciones, con siete categorías de error. Todo queda registrado en las tablas de control y en una evidencia JSON, y los eventos se envían a Azure Log Analytics.",
          en: "Technical logging and centralized exception handling, with seven error categories. Everything is recorded in the control tables and in JSON evidence, and events are sent to Azure Log Analytics.",
        },
        {
          es: "Extracción incremental de SQL Server a Parquet en ADLS Gen2, con watermark y detección de cambios por hash.",
          en: "Incremental extraction from SQL Server to Parquet on ADLS Gen2, with watermarks and hash-based change detection.",
        },
        {
          es: "Métricas y conciliación de cada extracción, y reintentos con espera creciente cuando el error es recuperable.",
          en: "Metrics and reconciliation for every extraction, and retries with increasing backoff when the error is recoverable.",
        },
        {
          es: "Inventario del repositorio documental y copia controlada de los archivos al data lake.",
          en: "Inventory of the document repository and controlled copying of the files to the data lake.",
        },
        {
          es: "Carga de los datos crudos a staging en Azure SQL, y una bitácora de rechazos con consultas y reportes para resolverlos o reprocesarlos.",
          en: "Loading of the raw data into staging on Azure SQL, and a rejection log with queries and reports to resolve or reprocess rejections.",
        },
        {
          es: "Ejecución segura: cada proceso arranca en modo simulación y solo escribe con confirmación explícita.",
          en: "Safe execution: every process starts in dry-run mode and only writes with explicit confirmation.",
        },
      ],
      responsibilities: [
        {
          es: "Analizar el flujo de datos AS-IS y la volumetría de las bases de datos origen.",
          en: "Analyzed the AS-IS data flow and the data volumes of the source databases.",
        },
        {
          es: "Diseñar el modelo de homologación (staging) entre las dos bases origen.",
          en: "Designed the standardization model (staging) between the two source databases.",
        },
        {
          es: "Implementar el logging técnico y el manejo centralizado de excepciones del framework, con envío de eventos a Azure Log Analytics.",
          en: "Implemented the framework's technical logging and centralized exception handling, sending events to Azure Log Analytics.",
        },
        {
          es: "Construir las métricas, la conciliación y los reintentos controlados del proceso de extracción.",
          en: "Built the metrics, reconciliation, and controlled retries of the extraction process.",
        },
        {
          es: "Implementar la carga a staging y la bitácora de rechazos, con sus consultas y reportes.",
          en: "Implemented the staging load and the rejection log, with its queries and reports.",
        },
        {
          es: "Adaptar el framework a un clúster gobernado con Unity Catalog y a la autenticación por identidad administrada, sin contraseñas en las conexiones.",
          en: "Adapted the framework to a Unity Catalog–governed cluster and to managed identity authentication, with no passwords in the connections.",
        },
      ],
      architecture: [
        {
          es: "Azure Databricks con Python y PySpark: notebooks reutilizables y un paquete común compartido entre procesos.",
          en: "Azure Databricks with Python and PySpark: reusable notebooks and a common package shared across processes.",
        },
        {
          es: "Configuración y control en Azure SQL: parámetros, entidades, lotes, watermarks, reprocesos y conciliación, con esquemas separados para staging y errores.",
          en: "Configuration and control in Azure SQL: parameters, entities, batches, watermarks, reprocessing, and reconciliation, with separate schemas for staging and errors.",
        },
        {
          es: "Datos crudos en Parquet sobre ADLS Gen2, organizados por capas.",
          en: "Raw data in Parquet on ADLS Gen2, organized in layers.",
        },
        {
          es: "Lecturas por Spark JDBC y escrituras de control con mssql-python, ambas autenticadas con un token de Entra ID de identidad administrada.",
          en: "Reads through Spark JDBC and control writes with mssql-python, both authenticated with a managed identity Entra ID token.",
        },
        {
          es: "Escritura masiva a staging por Spark JDBC en lotes.",
          en: "Bulk writes to staging through Spark JDBC in batches.",
        },
      ],
      infrastructure: [
        {
          name: { es: "Azure Databricks y Unity Catalog", en: "Azure Databricks and Unity Catalog" },
          practice: {
            es: "Clúster en modo de acceso Standard, gobernado. La evidencia de cada corrida se guarda en Volumes de Unity Catalog.",
            en: "Governed cluster in Standard access mode. The evidence for each run is stored in Unity Catalog Volumes.",
          },
        },
        {
          name: "Azure Data Lake Storage Gen2",
          practice: {
            es: "Zonas separadas para datos crudos, staging y logs.",
            en: "Separate zones for raw data, staging, and logs.",
          },
        },
        {
          name: "Azure SQL Database",
          practice: {
            es: "Tablas de configuración, control, staging y bitácora de errores.",
            en: "Configuration, control, staging, and error log tables.",
          },
        },
        {
          name: {
            es: "Identidad administrada (Microsoft Entra ID)",
            en: "Managed identity (Microsoft Entra ID)",
          },
          practice: {
            es: "Acceso a Azure SQL con token y sin contraseñas.",
            en: "Token-based access to Azure SQL, with no passwords.",
          },
        },
        {
          name: "Azure Key Vault",
          practice: {
            es: "Custodia de las credenciales del origen.",
            en: "Safekeeping of the source credentials.",
          },
        },
        {
          name: { es: "Azure Monitor y Log Analytics", en: "Azure Monitor and Log Analytics" },
          practice: {
            es: "Los eventos del framework se ingieren con la Logs Ingestion API.",
            en: "Framework events are ingested through the Logs Ingestion API.",
          },
        },
      ],
      results: [
        {
          es: "Dos sprints ejecutados bajo órdenes de compra, cada uno con entregables definidos.",
          en: "Two sprints delivered under purchase orders, each with defined deliverables.",
        },
        {
          es: "Framework ETL ejecutado en el ambiente de desarrollo, con evidencia de pruebas en cada entrega.",
          en: "ETL framework run in the development environment, with test evidence for each delivery.",
        },
        {
          es: "Cada corrida queda trazable: lote, objeto, watermark, métricas, conciliación y errores.",
          en: "Every run is traceable: batch, object, watermark, metrics, reconciliation, and errors.",
        },
        {
          es: "Las cargas se pueden reprocesar, y los intentos parciales se retiran de forma controlada.",
          en: "Loads can be reprocessed, and partial attempts are removed in a controlled way.",
        },
      ],
      // Figura del hero: la corrida trazable que describen la solucion y los
      // resultados (etapas y campos registrados, sin cifras).
      figure: {
        variant: "run-trace",
        labels: {
          source: { es: "SQL Server", en: "SQL Server" },
          target: { es: "Azure SQL", en: "Azure SQL" },
          stages: [
            { es: "Extracción", en: "Extraction" },
            { es: "Conciliación", en: "Reconciliation" },
            { es: "Staging", en: "Staging" },
          ],
          run: { es: "Corrida", en: "Run" },
          fields: [
            { es: "lote", en: "batch" },
            { es: "objeto", en: "object" },
            { es: "watermark", en: "watermark" },
            { es: "métricas", en: "metrics" },
            { es: "conciliación", en: "reconciliation" },
          ],
          errors: { es: "errores", en: "errors" },
          events: { es: "Log Analytics", en: "Log Analytics" },
        },
      },
    },
  },
  {
    id: "offset-co2",
    slug: { es: "offset-co2", en: "co2-offset" },
    seoTitle: {
      es: "Cálculo de CO₂ por ruta con la API de ClimateTrade",
      en: "Per-Route CO₂ Calculation with the ClimateTrade API",
    },
    summary: {
      es: "Sistema de compensación de huella de carbono para logística de última milla: cálculo de CO₂ por ruta e integración con la API de ClimateTrade.",
      en: "Carbon footprint offset system for last-mile logistics: per-route CO₂ calculation and integration with the ClimateTrade API.",
    },
    category: "Full Stack · API",
    company: "Carryt",
    role: { es: "Full Stack Junior", en: "Junior Full Stack" },
    title: "CO₂ Offset",
    subtitle: "ClimateTrade",
    description: {
      es: "Sistema de compensación de huella de carbono integrado con <strong>ClimateTrade</strong>. Calculaba las emisiones por ruta de entrega según <strong>tipo y referencia de vehículo</strong> aplicando fórmulas de sostenibilidad, y automatizaba la compensación mediante siembra de árboles. Se integró la API de ClimateTrade y se desarrolló una <strong>interfaz para la conciliación de datos</strong>, eliminando procesos manuales.",
      en: "Carbon footprint offset system integrated with <strong>ClimateTrade</strong>. It calculated emissions per delivery route based on <strong>vehicle type and model</strong> by applying sustainability formulas, and automated offsetting through tree planting. The ClimateTrade API was integrated and an <strong>interface for data reconciliation</strong> was developed, eliminating manual processes.",
    },
    techKeys: ["React.js", "express", "nodejs", "typescript", "postgresql", "aws", "git"],
    links: [],
    year: "2023",
    status: { label: { es: "Finalizado", en: "Completed" }, variant: "archived" },
    private: true,
    metrics: [
      { value: "CO₂", label: { es: "Cálculo por ruta", en: "Per-route calculation" }, color: "#00FFC8" },
      { value: "API", label: { es: "ClimateTrade", en: "ClimateTrade" }, color: "#FF9900" },
      { value: "~40%", label: { es: "Tiempo ahorrado", en: "Time saved" }, color: "#A259FF" },
    ],
    caseStudy: {
      challenge: {
        es: "Una operación de logística de última milla necesitaba medir y compensar la huella de carbono de sus entregas a través de ClimateTrade. Las emisiones dependen de cada ruta y del vehículo que la recorre, y la conciliación entre lo calculado y lo compensado se hacía de forma manual, con el tiempo y los errores que eso implica.",
        en: "A last-mile logistics operation needed to measure and offset the carbon footprint of its deliveries through ClimateTrade. Emissions depend on each route and the vehicle that covers it, and reconciling what was calculated with what was offset was done manually, with all the time and errors that entails.",
      },
      solution: [
        {
          es: "Cálculo de emisiones de CO₂ por ruta de entrega según el tipo y la referencia del vehículo, aplicando fórmulas de sostenibilidad.",
          en: "CO₂ emissions calculation per delivery route based on vehicle type and model, applying sustainability formulas.",
        },
        {
          es: "Integración con la API de ClimateTrade para automatizar la compensación mediante siembra de árboles.",
          en: "Integration with the ClimateTrade API to automate offsetting through tree planting.",
        },
        {
          es: "Interfaz de conciliación de datos que reemplazó el proceso manual.",
          en: "Data reconciliation interface that replaced the manual process.",
        },
      ],
      responsibilities: [
        {
          es: "Integrar la API de ClimateTrade en el backend Node.js y Express.",
          en: "Integrated the ClimateTrade API into the Node.js and Express backend.",
        },
        {
          es: "Implementar el cálculo de emisiones por ruta y vehículo.",
          en: "Implemented the emissions calculation per route and vehicle.",
        },
        {
          es: "Desarrollar en React la interfaz de conciliación de datos.",
          en: "Developed the data reconciliation interface in React.",
        },
        {
          es: "Persistir rutas, emisiones y compensaciones en PostgreSQL.",
          en: "Persisted routes, emissions, and offsets in PostgreSQL.",
        },
      ],
      architecture: [
        { es: "Frontend en React y TypeScript.", en: "Frontend in React and TypeScript." },
        { es: "API en Node.js y Express.", en: "API in Node.js and Express." },
        {
          es: "PostgreSQL para rutas, emisiones y compensaciones.",
          en: "PostgreSQL for routes, emissions, and offsets.",
        },
        { es: "Infraestructura en AWS.", en: "Infrastructure on AWS." },
      ],
      results: [
        {
          es: "Huella de carbono calculada por cada ruta de entrega.",
          en: "Carbon footprint calculated for every delivery route.",
        },
        {
          es: "Compensación automatizada a través de ClimateTrade.",
          en: "Automated offsetting through ClimateTrade.",
        },
        {
          es: "Cerca de un 40 % de tiempo ahorrado al eliminar la conciliación manual.",
          en: "About 40% time saved by eliminating manual reconciliation.",
        },
      ],
      // Figura del hero: el ciclo que describe la solucion, de la ruta de
      // entrega a la siembra de arboles, con la huella de carbono al centro.
      figure: {
        variant: "offset-cycle",
        labels: {
          route: { es: "Ruta de entrega", en: "Delivery route" },
          formulas: { es: "Fórmulas de sostenibilidad", en: "Sustainability formulas" },
          api: { es: "API de ClimateTrade", en: "ClimateTrade API" },
          trees: { es: "Siembra de árboles", en: "Tree planting" },
          footprint: { es: "Huella de carbono", en: "Carbon footprint" },
        },
      },
    },
  },
  {
    id: "normalizacion-direcciones",
    slug: { es: "normalizacion-direcciones", en: "address-normalization" },
    seoTitle: {
      es: "Normalización y geocodificación de direcciones con IA",
      en: "AI-Powered Address Normalization and Geocoding",
    },
    summary: {
      es: "Sistema que normaliza y geocodifica direcciones con IA para logística: coordenadas precisas, validación de ciudad, caché y rutas en mapa.",
      en: "System that normalizes and geocodes addresses with AI for logistics: precise coordinates, city validation, caching, and routes on a map.",
    },
    category: { es: "Full Stack · IA", en: "Full Stack · AI" },
    company: "Carryt",
    role: { es: "Full Stack Junior", en: "Junior Full Stack" },
    title: "Geo Normalizer",
    subtitle: { es: "Cartografía", en: "Cartography" },
    description: {
      es: "Sistema de <strong>normalización y geocodificación de direcciones</strong> para equipos de cartografía y logística. Integraba IA para corregir y estandarizar direcciones según patrones cartográficos, generando coordenadas de alta precisión (lat/lng) con validación de ciudad. Los datos normalizados se persistían como <strong>caché inteligente</strong> para acelerar consultas futuras, y las ubicaciones se renderizaban en mapa para la visualización de rutas de entrega.",
      en: "<strong>Address normalization and geocoding</strong> system for cartography and logistics teams. It integrated AI to correct and standardize addresses according to cartographic patterns, producing high-precision coordinates (lat/lng) with city validation. Normalized data was persisted as a <strong>smart cache</strong> to speed up future queries, and locations were rendered on a map to visualize delivery routes.",
    },
    techKeys: ["React.js", "nodejs", "express", "postgresql", "CSS3", "git"],
    links: [],
    year: "2023",
    status: { label: { es: "Finalizado", en: "Completed" }, variant: "archived" },
    private: true,
    metrics: [
      { value: "GPS", label: { es: "Lat/Lng precisas", en: "Precise lat/lng" }, color: "#A259FF" },
      {
        value: { es: "Mapas", en: "Maps" },
        label: { es: "Visualización rutas", en: "Route visualization" },
        color: "#FF9900",
      },
      { value: { es: "IA", en: "AI" }, label: { es: "Normalización", en: "Normalization" }, color: "#0078D4" },
    ],
    caseStudy: {
      challenge: {
        es: "En logística de última milla, una dirección mal escrita es una entrega fallida. Los equipos de cartografía y logística recibían direcciones con formatos inconsistentes, abreviaturas y errores, que no se podían ubicar con precisión en el mapa ni asignar correctamente a una ruta de entrega.",
        en: "In last-mile logistics, an incorrectly written address means a failed delivery. Cartography and logistics teams received addresses with inconsistent formats, abbreviations, and errors that could not be accurately located on the map or correctly assigned to a delivery route.",
      },
      solution: [
        {
          es: "Normalización de direcciones con IA para corregirlas y estandarizarlas según patrones cartográficos.",
          en: "AI-based address normalization to correct and standardize addresses according to cartographic patterns.",
        },
        {
          es: "Geocodificación con coordenadas de alta precisión (latitud y longitud) y validación de ciudad.",
          en: "Geocoding with high-precision coordinates (latitude and longitude) and city validation.",
        },
        {
          es: "Caché inteligente: las direcciones ya normalizadas se guardan para responder al instante las consultas repetidas.",
          en: "Smart cache: already normalized addresses are stored to answer repeated queries instantly.",
        },
        {
          es: "Visualización de las ubicaciones en mapa para planear las rutas de entrega.",
          en: "Map visualization of locations to plan delivery routes.",
        },
      ],
      responsibilities: [
        {
          es: "Desarrollar el servicio de normalización y geocodificación en Node.js y Express.",
          en: "Developed the normalization and geocoding service in Node.js and Express.",
        },
        {
          es: "Integrar el modelo de IA en el flujo de corrección de direcciones.",
          en: "Integrated the AI model into the address correction flow.",
        },
        {
          es: "Diseñar la caché de direcciones normalizadas en PostgreSQL.",
          en: "Designed the cache of normalized addresses in PostgreSQL.",
        },
        {
          es: "Construir en React la visualización de ubicaciones y rutas en mapa.",
          en: "Built the map visualization of locations and routes in React.",
        },
      ],
      architecture: [
        { es: "API en Node.js y Express.", en: "API in Node.js and Express." },
        {
          es: "PostgreSQL como caché de direcciones normalizadas y coordenadas.",
          en: "PostgreSQL as a cache of normalized addresses and coordinates.",
        },
        {
          es: "Frontend en React y CSS3 con visualización en mapa.",
          en: "Frontend in React and CSS3 with map visualization.",
        },
        {
          es: "Integración con un servicio de IA para la normalización.",
          en: "Integration with an AI service for normalization.",
        },
      ],
      results: [
        {
          es: "Direcciones estandarizadas con coordenadas precisas y ciudad validada.",
          en: "Standardized addresses with precise coordinates and a validated city.",
        },
        {
          es: "Consultas repetidas resueltas desde la caché, sin volver a procesarlas.",
          en: "Repeated queries served from the cache, without reprocessing.",
        },
        {
          es: "Rutas de entrega visibles en mapa para los equipos de cartografía y logística.",
          en: "Delivery routes visible on a map for the cartography and logistics teams.",
        },
      ],
      figure: {
        variant: "route-perspective",
        labels: {
          coordinates: { es: "Lat/Lng precisas", en: "Precise lat/lng" },
          routes: { es: "rutas de entrega", en: "delivery routes" },
        },
      },
    },
  },
];
