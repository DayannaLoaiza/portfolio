import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "visor-bim",
    seoTitle: "Visor BIM con Autodesk APS, Next.js y NestJS",
    summary:
      "Plataforma web sobre Autodesk APS para consultar modelos 3D, planos y documentos de proyectos, con permisos por carpeta e incidencias en cualquier archivo.",
    category: "Full Stack · BIM",
    company: "Amarilo S.A.S",
    role: "Software Engineer · Full Stack · Tech Lead",
    title: "Visor BIM",
    subtitle: "Autodesk APS",
    description:
      "Plataforma web que centraliza la información BIM alojada en <strong>Autodesk Construction Cloud</strong> —modelos 3D, planos y documentos— para los distintos actores de cada proyecto, sin cuentas ni licencias de Autodesk por usuario. La construcción se realizó end-to-end como monorepo <strong>Next.js 15 + NestJS 11</strong> desplegado en <strong>Azure</strong>: visor 3D embebido, permisos <strong>recursivos por carpeta</strong>, sincronización con Autodesk y un módulo de <strong>incidencias para cualquier archivo</strong> —con pin en modelos 3D, planos e imágenes—, avisos por correo, historial y dashboard.",
    techKeys: ["nextjs", "nestjs", "typescript", "postgresql", "Drizzle", "Zod", "tailwind", "Turborepo", "azure", "CI/CD", "Autodesk APS"],
    links: [],
    year: "2025 - 2026",
    status: { label: "En producción", variant: "production" },
    private: true,
    metrics: [
      { value: "3D", label: "Modelos en el navegador, sin instalar software", color: "#00FFC8" },
      { value: "60+", label: "Endpoints REST", color: "#7B61FF" },
      { value: "8", label: "Especialidades en incidencias", color: "#00FFC8" },
    ],
    caseStudy: {
      challenge:
        "En proyectos de construcción que trabajan con BIM, la información técnica —modelos 3D, planos, fichas técnicas y memorias de cálculo— se concentra en plataformas como Autodesk Construction Cloud. Dar acceso a todos los participantes implica licencias por usuario, y cuando en un mismo proyecto intervienen personas de distintas empresas hace falta un control fino de quién ve qué. Además, quien no tiene cuenta en la plataforma no puede registrar observaciones sobre los archivos. El reto era ofrecer un acceso propio, desde el navegador, en el que cada usuario viera solo lo que le corresponde y las observaciones se registraran y se siguieran en un solo lugar.",
      solution: [
        "Sincronización de proyectos y carpetas desde la API de Autodesk, con caché por niveles y datos de respaldo si Autodesk no responde. Cualquier usuario con acceso puede sincronizar las carpetas de su proyecto desde el explorador.",
        "Visor 3D embebido y una URL propia por proyecto, carpeta y archivo, que se puede compartir y recargar.",
        "Explorador al estilo de Autodesk: árbol de carpetas, búsqueda, filtros, historial de versiones y descarga de modelos, planos, PDF, documentos de Office e imágenes.",
        "Usuarios multi-empresa con rol de administrador y roles de proyecto (Contratista, Entidades y Obras). Los permisos se dan por proyecto completo o por carpeta, con herencia recursiva y revocación inmediata.",
        "Incidencias en cualquier archivo: con pin en vistas 3D, planos e imágenes, y referenciadas al archivo y su versión en PDF y demás documentos. Llevan responsable, tipo por especialidad, fechas, comentarios, flujo de estados con permisos por rol e historial de cambios.",
        "Avisos por correo a quien le toca actuar, una lista de incidencias de todos los proyectos y un dashboard con lo pendiente por estado, especialidad y vencimiento.",
        "Descarga de modelos Revit Cloud (C4R), que llegaban en un paquete que Revit no abría: ahora se entrega solo el modelo anfitrión, 36 MB de 425 MB.",
        "Administración de usuarios y empresas, con invitaciones y recuperación de contraseña por correo (Microsoft 365) y bloqueo en cascada al desactivar una empresa.",
      ],
      responsibilities: [
        "Liderar el proyecto de principio a fin como Tech Lead: arquitectura, desarrollo full stack, pruebas y despliegue.",
        "Diseñar el monorepo, el modelo de datos en PostgreSQL y los contratos compartidos entre frontend y backend.",
        "Implementar la integración con Autodesk Platform Services: sincronización, visor, descargas y permisos por carpeta.",
        "Diseñar y construir el módulo de incidencias, del modelo de datos a los pines en el visor.",
        "Configurar el despliegue y la seguridad en Azure: pipeline de CI/CD con OIDC, secretos en Key Vault y App Services por ambiente.",
        "Definir el proceso de desarrollo: especificaciones con aprobación por fases (Spec Driven Development) y pruebas automatizadas según el riesgo de cada requisito.",
      ],
      architecture: [
        "Monorepo Turborepo con Next.js 15 (App Router, React 19), NestJS 11 y paquetes compartidos.",
        "Esquemas Zod compartidos: el mismo contrato valida el formulario en el navegador y la petición en el servidor.",
        "Capas Controller → Service → Repository sobre PostgreSQL con Drizzle ORM.",
        "Permisos resueltos con consultas recursivas (CTE), sin consultas N+1. Reglas de integridad garantizadas por índices únicos en la base: una asignación activa por usuario y proyecto, y un número de incidencia que no se repite.",
        "Seguridad: contraseñas con Argon2id, sesiones JWT en cookies HttpOnly con rotación de refresh tokens, roles con guards y rate limiting.",
        "Tests automatizados con Jest en la API y Vitest en la web, que corren en cada pull request junto con lint y build.",
      ],
      infrastructure: [
        {
          name: "Azure App Service (Linux)",
          practice: "Frontend y API en servicios separados, cada uno con su plan, y un health check de disponibilidad después de cada despliegue.",
        },
        {
          name: "Azure Database for PostgreSQL",
          practice: "Servidor flexible con conexión SSL a través de un endpoint privado dentro de una red virtual.",
        },
        {
          name: "Azure Key Vault",
          practice: "Los secretos salen de la configuración de la app: App Service los lee por referencia con identidad administrada y un rol RBAC de solo lectura, y la aplicación no arranca si una referencia no se resuelve.",
        },
        {
          name: "Virtual Network, Private Endpoints y DNS privado",
          practice: "La base de datos y los App Services se alcanzan por endpoints privados resueltos con zonas DNS privadas.",
        },
        {
          name: "Microsoft Entra ID + GitHub Actions (OIDC)",
          practice: "Despliegue con identidad federada por ambiente: sin contraseñas ni publish profiles guardados en GitHub, con subject inmutable y un rol acotado a publicar en los App Services.",
        },
        {
          name: "Microsoft Graph (Microsoft 365)",
          practice: "Correos enviados desde un buzón corporativo con una app registration limitada al permiso de envío.",
        },
        {
          name: "Application Insights",
          practice: "Telemetría y alertas de detección inteligente ante aumentos anómalos de fallos en los ambientes.",
        },
        {
          name: "Ambientes separados",
          practice: "Pruebas y producción con su propio grupo de recursos, su propio Key Vault y sus propias credenciales de despliegue.",
        },
      ],
      results: [
        "Los usuarios de cada proyecto consultan y descargan modelos 3D, planos y documentos desde el navegador, sin cuentas ni licencias de Autodesk.",
        "Cada usuario ve solo las carpetas asignadas, y un permiso revocado deja de valer de inmediato.",
        "Los modelos Revit Cloud se descargan listos para abrir: 36 MB transferidos en lugar de un paquete de 425 MB.",
        "Las observaciones sobre cualquier archivo del proyecto se registran y se siguen dentro del Visor, con responsable, estado, historial y avisos por correo.",
        "Plataforma en producción con despliegue continuo y sin credenciales de larga vida.",
      ],
    },
  },
  {
    slug: "plataforma-bim",
    seoTitle: "Plataforma web de presupuestos de construcción con BIM",
    summary:
      "Aplicación web para presupuestos de construcción: cantidades medidas sobre modelos BIM, APU, precios desde Oracle y acceso con Microsoft Entra ID.",
    category: "Full Stack · BIM",
    company: "Amarilo S.A.S",
    role: "Software Engineer · Full Stack · Tech Lead",
    title: "Plataforma Presupuestos Construcción",
    subtitle: "BIM",
    description:
      "Aplicación web para elaborar <strong>presupuestos de construcción</strong> a partir de modelos BIM. Las cantidades se miden sobre los modelos Revit con <strong>Autodesk Platform Services</strong>, se asignan a actividades y APU, y se valoran con precios y negociaciones sincronizados desde <strong>Oracle</strong>. Incluye tres tipos de presupuesto, comparación entre versiones, reportes en Excel y acceso por roles con <strong>Microsoft Entra ID</strong>.",
    techKeys: ["nextjs", "typescript", "nodejs", "azure", "postgresql", "tailwind", "Drizzle"],
    links: [],
    year: "2024 - 2026",
    status: { label: "En producción", variant: "production" },
    private: true,
    metrics: [
      { value: "3", label: "Tipos de presupuesto", color: "#00FFC8" },
      { value: "BIM", label: "Cantidades medidas sobre modelos Revit", color: "#7B61FF" },
      { value: "Oracle", label: "Precios y negociaciones sincronizados", color: "#00FFC8" },
    ],
    caseStudy: {
      challenge:
        "Elaborar un presupuesto de obra implica cruzar información de fuentes distintas: las cantidades salen de los modelos BIM, y los precios y las negociaciones con proveedores, de Oracle. Además, el presupuesto cambia de una etapa del proyecto a otra, y cada versión debe poder compararse con la anterior. El reto era reunir esas fuentes en una sola aplicación web, con acceso controlado por roles, que acompañara el presupuesto desde la etapa temprana hasta la construcción.",
      solution: [
        "Una vista de presupuesto con paneles acoplables que reúne en una pantalla la tabla de actividades, el visor 3D, el explorador de archivos de Autodesk, los filtros por propiedades, los precios y los APU.",
        "Medición de cantidades sobre los modelos Revit. Se consulta el índice de propiedades de Autodesk para traer solo los elementos medibles (volumen, área, longitud). A eso se suman cantidades manuales y otras cantidades importables.",
        "Un asistente de dos pasos para asignar cantidades a actividades, que muestra qué está asignado, qué está parcial y qué falta.",
        "Análisis de precios unitarios (APU) con una maestra de actividades y artículos, que se puede copiar entre presupuestos y actualizar desde la maestra.",
        "Precios por ciudad y negociaciones vigentes (proveedor, zona y vencimiento) sincronizados desde Oracle. También se pueden importar precios por CSV, con validación y motivo de rechazo por fila.",
        "Operaciones sobre presupuestos: compararlos, duplicarlos entre proyectos, bloquear los cerrados y asignarles etiquetas y fechas de entrega.",
        "Reportes y exportaciones a Excel, incluida una plantilla para Oracle, e importación de históricos de proyectos anteriores.",
        "Administración de usuarios y permisos por tabla, con registro de auditoría de cada cambio.",
      ],
      responsibilities: [
        "Desarrollar los módulos de cantidades (medidas, manuales y otras), precios, APU y comparación de presupuestos.",
        "Implementar la medición de cantidades sobre modelos Revit con el índice de propiedades de Autodesk Platform Services.",
        "Integrar los precios y las negociaciones de Oracle, y la exportación de plantillas.",
        "Diseñar los subpaquetes con herencia de actividades y cantidades, y el duplicado de presupuestos entre proyectos.",
        "Migrar la base de datos a Azure PostgreSQL y el inicio de sesión a Microsoft Entra ID, con roles por grupo.",
        "Implementar la auditoría de cambios, las validaciones de integridad al eliminar y las inserciones por lotes.",
        "Construir componentes reutilizables (tablas con paginación y filtros, árbol, formularios y modales) y el módulo de usuarios.",
        "Documentar la arquitectura en Azure y los formatos de importación.",
      ],
      architecture: [
        "Next.js 14 (App Router) con TypeScript y server actions. Rutas paralelas separan la aplicación autenticada del login.",
        "PostgreSQL con Drizzle ORM, en un esquema dedicado.",
        "Autorización centralizada: cada server action pasa por un wrapper que valida la sesión, el rol, el permiso por tabla y el bloqueo del presupuesto.",
        "Auditoría de cada cambio con reintentos y respaldo en disco, sin bloquear la operación principal.",
        "Transacciones e inserciones por lotes de 500 filas, para no superar el límite de parámetros de PostgreSQL.",
        "Integridad al eliminar: validaciones dentro de la transacción y limpieza de precios huérfanos.",
        "Interfaz con Tailwind CSS, Radix UI, TanStack Table y flexlayout-react. Exportaciones con xlsx.",
        "Integraciones con Autodesk Platform Services (Viewer, Data Management y Model Properties), servicios web de Oracle y Microsoft Graph.",
      ],
      infrastructure: [
        {
          name: "Azure App Service",
          practice: "Pruebas y producción en planes separados. Un aviso visible marca cuándo la aplicación trabaja contra la base de pruebas.",
        },
        {
          name: "Azure Database for PostgreSQL",
          practice: "Servidor flexible por ambiente.",
        },
        {
          name: "Virtual Network y Private Endpoints",
          practice: "Los recursos se conectan por endpoints privados dentro de una red virtual.",
        },
        {
          name: "Microsoft Entra ID (OIDC)",
          practice: "Inicio de sesión con la cuenta corporativa. Solo entran los usuarios de los grupos autorizados, y cada grupo corresponde a un rol de la aplicación.",
        },
        {
          name: "Microsoft Graph",
          practice: "Token de aplicación (client credentials) para listar los usuarios de cada rol.",
        },
        {
          name: "Application Insights y alertas",
          practice: "Telemetría por ambiente, alertas por correo de CPU y almacenamiento de la base de producción, y detección inteligente de fallos en pruebas.",
        },
        {
          name: "Azure Backup",
          practice: "Copias de seguridad de la base de producción en un almacén de respaldo.",
        },
      ],
      results: [
        "El presupuesto se arma en una sola aplicación: cantidades desde los modelos BIM, precios desde Oracle y APU, en la misma vista.",
        "Tres tipos de presupuesto acompañan el proyecto desde la etapa temprana hasta la construcción.",
        "Cada cambio queda auditado, y los presupuestos cerrados se bloquean para evitar modificaciones.",
        "Aplicación en producción en Azure, con ambientes separados, monitoreo y copias de seguridad.",
      ],
    },
  },
  {
    slug: "infraestructura-cloud",
    seoTitle: "Migración de Supabase a Azure PostgreSQL y SSO con Microsoft Entra ID",
    summary:
      "Migración de dos aplicaciones en producción de Supabase a Azure PostgreSQL e inicio de sesión único con Microsoft Entra ID (OIDC) y roles por grupo.",
    category: "Backend · Cloud",
    company: "Amarilo S.A.S",
    role: "Software Engineer · Full Stack · Tech Lead",
    title: "Cloud & Auth",
    subtitle: "Azure",
    description:
      "Dos aplicaciones web en producción dejaron <strong>Supabase</strong> y pasaron a Azure. Sus bases de datos se migraron a <strong>Azure Database for PostgreSQL</strong>, y el acceso, que dependía de Supabase Auth y de una contraseña compartida, se reemplazó por <strong>inicio de sesión único con Microsoft Entra ID</strong> (OIDC). Cada aplicación admite solo a los usuarios autorizados y asigna los permisos según los grupos de la organización.",
    techKeys: ["nextjs", "typescript", "nodejs", "azure", "postgresql", "Drizzle", "supabase", "git"],
    links: [],
    year: "2025",
    status: { label: "En producción", variant: "production" },
    private: true,
    metrics: [
      { value: "2", label: "Apps migradas de Supabase a Azure", color: "#00FFC8" },
      { value: "SSO", label: "Microsoft Entra ID (OIDC)", color: "#0078D4" },
      { value: "Roles", label: "Asignados desde grupos de Entra ID", color: "#A259FF" },
    ],
    caseStudy: {
      challenge:
        "Dos aplicaciones web en producción dependían de Supabase para su base de datos y su autenticación, fuera de Azure. Cada una manejaba su propio acceso: una con usuarios y contraseñas en Supabase Auth, y la otra con una contraseña compartida para todo el sitio, marcada en el propio código como temporal hasta tener inicio de sesión único. El reto era llevar los datos a Azure y reemplazar ambos mecanismos por la identidad corporativa, con permisos basados en grupos.",
      solution: [
        "Migración de las bases de datos de ambas aplicaciones de Supabase a Azure Database for PostgreSQL.",
        "Inicio de sesión único con Microsoft Entra ID (OIDC) mediante NextAuth, en reemplazo de Supabase Auth y de la contraseña compartida.",
        "Admisión controlada: en una aplicación solo entran los usuarios de los grupos autorizados; en la otra, las cuentas del dominio corporativo.",
        "Roles a partir de los grupos de Entra ID: cinco roles en una aplicación y un grupo administrador en la otra, verificados en el middleware y en el servidor.",
        "Microsoft Graph, con un token de aplicación (client credentials), para listar los usuarios de cada rol.",
        "Retiro del código y las dependencias de Supabase: clientes, middleware, esquema de autenticación y funciones.",
      ],
      responsibilities: [
        "Implementar la autenticación con NextAuth y Microsoft Entra ID, y el control de acceso por grupos y roles.",
        "Adaptar el middleware de rutas protegidas y la autorización de las acciones del servidor a la nueva sesión.",
        "Integrar Microsoft Graph para consultar los miembros de los grupos de cada rol.",
        "Retirar Supabase del código y documentar la arquitectura de cada aplicación en Azure.",
      ],
      architecture: [
        "Next.js con NextAuth y el proveedor de Microsoft Entra ID (OIDC).",
        "Azure Database for PostgreSQL con Drizzle ORM y node-postgres.",
        "Middleware de NextAuth que exige sesión en las rutas privadas, con una segunda verificación del rol en el servidor.",
        "Roles tomados del claim de grupos del token, con los tipos de la sesión extendidos en TypeScript.",
        "Microsoft Graph con client credentials para leer los miembros de los grupos.",
      ],
      results: [
        "Dos aplicaciones en producción funcionan sobre Azure PostgreSQL, sin dependencias de Supabase.",
        "Los usuarios entran con su cuenta corporativa de Microsoft: se retiraron los usuarios de Supabase Auth y la contraseña compartida.",
        "Agregar o quitar a alguien de un grupo de Entra ID cambia su acceso, sin tocar el código.",
      ],
    },
  },
  {
    slug: "design-system-bim",
    seoTitle: "Design System con Atomic Design en React y Figma",
    summary:
      "Sistema de componentes para aplicaciones BIM: de prototipos en Figma a más de 20 componentes React bajo Atomic Design.",
    category: "Frontend · UX/UI",
    company: "Amarilo S.A.S",
    role: "Frontend Developer",
    title: "Design System",
    subtitle: "Atomic BIM",
    description:
      "Se diseñó e implementó un sistema de componentes desde la creación de <strong>prototipos en Figma</strong> hasta la estandarización bajo principios de <strong>Atomic Design</strong> en React + Tailwind, reduciendo la duplicación de UI y acelerando la entrega visual del equipo.",
    techKeys: ["React.js", "typescript", "figma", "nextjs", "tailwind", "CSS3"],
    links: [],
    year: "2024",
    status: { label: "En producción", variant: "production" },
    private: true,
    metrics: [
      { value: "+80%", label: "Adopción usuarios", color: "#00FFC8" },
      { value: "20+", label: "Componentes", color: "#A259FF" },
      { value: "Atomic", label: "Metodología", color: "#8B949E" },
    ],
    caseStudy: {
      challenge:
        "Un conjunto de aplicaciones BIM crecía rápido y cada pantalla nueva repetía botones, formularios y tablas con pequeñas diferencias. La duplicación hacía más lento el desarrollo, generaba inconsistencias visuales y complicaba el mantenimiento. El equipo necesitaba un lenguaje visual común y un catálogo de componentes que se pudiera reutilizar en todos los proyectos.",
      solution: [
        "Prototipos en Figma para definir el lenguaje visual antes de escribir código.",
        "Más de 20 componentes React organizados bajo Atomic Design: átomos, moléculas y organismos.",
        "Estilos con Tailwind CSS y tipado estricto con TypeScript.",
        "Estandarización de patrones de interfaz para que cada equipo construya pantallas a partir de piezas existentes.",
      ],
      responsibilities: [
        "Diseñar los prototipos y el sistema visual en Figma.",
        "Implementar los componentes en React, TypeScript y Tailwind CSS.",
        "Definir la estructura Atomic Design y las convenciones de uso.",
        "Acompañar al equipo en la adopción del sistema en las aplicaciones existentes.",
      ],
      architecture: [
        "Componentes React + TypeScript organizados por niveles de Atomic Design.",
        "Tailwind CSS y CSS3 para estilos consistentes.",
        "Integración en aplicaciones Next.js.",
        "Figma como fuente de verdad del diseño.",
      ],
      results: [
        "Más de 20 componentes reutilizables.",
        "Adopción superior al 80 % entre los usuarios.",
        "Menos duplicación de interfaz y entregas visuales más rápidas.",
      ],
    },
  },
  {
    slug: "offset-co2",
    seoTitle: "Cálculo de CO₂ por ruta con la API de ClimateTrade",
    summary:
      "Sistema de compensación de huella de carbono para logística de última milla: cálculo de CO₂ por ruta e integración con la API de ClimateTrade.",
    category: "Full Stack · API",
    company: "Carryt",
    role: "Full Stack Junior",
    title: "CO₂ Offset",
    subtitle: "ClimateTrade",
    description:
      "Sistema de compensación de huella de carbono integrado con <strong>ClimateTrade</strong>. Calculaba las emisiones por ruta de entrega según <strong>tipo y referencia de vehículo</strong> aplicando fórmulas de sostenibilidad, y automatizaba la compensación mediante siembra de árboles. Se integró la API de ClimateTrade y se desarrolló una <strong>interfaz para la conciliación de datos</strong>, eliminando procesos manuales.",
    techKeys: ["React.js", "express", "nodejs", "typescript", "postgresql", "aws", "git"],
    links: [],
    year: "2023",
    status: { label: "Finalizado", variant: "archived" },
    private: true,
    metrics: [
      { value: "CO₂", label: "Cálculo por ruta", color: "#00FFC8" },
      { value: "API", label: "ClimateTrade", color: "#FF9900" },
      { value: "~40%", label: "Tiempo ahorrado", color: "#A259FF" },
    ],
    caseStudy: {
      challenge:
        "Una operación de logística de última milla necesitaba medir y compensar la huella de carbono de sus entregas a través de ClimateTrade. Las emisiones dependen de cada ruta y del vehículo que la recorre, y la conciliación entre lo calculado y lo compensado se hacía de forma manual, con el tiempo y los errores que eso implica.",
      solution: [
        "Cálculo de emisiones de CO₂ por ruta de entrega según el tipo y la referencia del vehículo, aplicando fórmulas de sostenibilidad.",
        "Integración con la API de ClimateTrade para automatizar la compensación mediante siembra de árboles.",
        "Interfaz de conciliación de datos que reemplazó el proceso manual.",
      ],
      responsibilities: [
        "Integrar la API de ClimateTrade en el backend Node.js y Express.",
        "Implementar el cálculo de emisiones por ruta y vehículo.",
        "Desarrollar en React la interfaz de conciliación de datos.",
        "Persistir rutas, emisiones y compensaciones en PostgreSQL.",
      ],
      architecture: [
        "Frontend en React y TypeScript.",
        "API en Node.js y Express.",
        "PostgreSQL para rutas, emisiones y compensaciones.",
        "Infraestructura en AWS.",
      ],
      results: [
        "Huella de carbono calculada por cada ruta de entrega.",
        "Compensación automatizada a través de ClimateTrade.",
        "Cerca de un 40 % de tiempo ahorrado al eliminar la conciliación manual.",
      ],
    },
  },
  {
    slug: "normalizacion-direcciones",
    seoTitle: "Normalización y geocodificación de direcciones con IA",
    summary:
      "Sistema que normaliza y geocodifica direcciones con IA para logística: coordenadas precisas, validación de ciudad, caché y rutas en mapa.",
    category: "Full Stack · IA",
    company: "Carryt",
    role: "Full Stack Junior",
    title: "Geo Normalizer",
    subtitle: "Cartografía",
    description:
      "Sistema de <strong>normalización y geocodificación de direcciones</strong> para equipos de cartografía y logística. Integraba IA para corregir y estandarizar direcciones según patrones cartográficos, generando coordenadas de alta precisión (lat/lng) con validación de ciudad. Los datos normalizados se persistían como <strong>caché inteligente</strong> para acelerar consultas futuras, y las ubicaciones se renderizaban en mapa para la visualización de rutas de entrega.",
    techKeys: ["React.js", "nodejs", "express", "postgresql", "CSS3", "git"],
    links: [],
    year: "2023",
    status: { label: "Finalizado", variant: "archived" },
    private: true,
    metrics: [
      { value: "GPS", label: "Lat/Lng precisas", color: "#A259FF" },
      { value: "Mapas", label: "Visualización rutas", color: "#FF9900" },
      { value: "IA", label: "Normalización", color: "#0078D4" },
    ],
    caseStudy: {
      challenge:
        "En logística de última milla, una dirección mal escrita es una entrega fallida. Los equipos de cartografía y logística recibían direcciones con formatos inconsistentes, abreviaturas y errores, que no se podían ubicar con precisión en el mapa ni asignar correctamente a una ruta de entrega.",
      solution: [
        "Normalización de direcciones con IA para corregirlas y estandarizarlas según patrones cartográficos.",
        "Geocodificación con coordenadas de alta precisión (latitud y longitud) y validación de ciudad.",
        "Caché inteligente: las direcciones ya normalizadas se guardan para responder al instante las consultas repetidas.",
        "Visualización de las ubicaciones en mapa para planear las rutas de entrega.",
      ],
      responsibilities: [
        "Desarrollar el servicio de normalización y geocodificación en Node.js y Express.",
        "Integrar el modelo de IA en el flujo de corrección de direcciones.",
        "Diseñar la caché de direcciones normalizadas en PostgreSQL.",
        "Construir en React la visualización de ubicaciones y rutas en mapa.",
      ],
      architecture: [
        "API en Node.js y Express.",
        "PostgreSQL como caché de direcciones normalizadas y coordenadas.",
        "Frontend en React y CSS3 con visualización en mapa.",
        "Integración con un servicio de IA para la normalización.",
      ],
      results: [
        "Direcciones estandarizadas con coordenadas precisas y ciudad validada.",
        "Consultas repetidas resueltas desde la caché, sin volver a procesarlas.",
        "Rutas de entrega visibles en mapa para los equipos de cartografía y logística.",
      ],
    },
  },
];
