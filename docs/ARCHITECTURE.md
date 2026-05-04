# Arquitectura del Sistema — Carpolling

> Plataforma web PWA de carpooling sostenible para Bogotá, Colombia.

---

## Tabla de contenido

1. [Diagramas C4](#3-arquitectura-del-sistema)
   - [Nivel 1 — Contexto del sistema](#nivel-1--contexto-del-sistema)
   - [Nivel 2 — Contenedores](#nivel-2--contenedores)
2. [Registro de Decisiones de Arquitectura (ADR)](#4-registro-de-decisiones-de-arquitectura-adr)
   - [ADR-001 TypeScript como lenguaje principal](#adr-001-typescript-como-lenguaje-principal)
   - [ADR-002 React 18 + Vite como framework frontend](#adr-002-react-18--vite-como-framework-frontend)
   - [ADR-003 Tailwind CSS v4 + shadcn/ui para estilos](#adr-003-tailwind-css-v4--shadcnui-para-estilos)
   - [ADR-004 Supabase como plataforma backend (BaaS)](#adr-004-supabase-como-plataforma-backend-baas)
   - [ADR-005 PostgreSQL como base de datos](#adr-005-postgresql-como-base-de-datos)
   - [ADR-006 Arquitectura cliente-servidor con BaaS vs monolito](#adr-006-arquitectura-cliente-servidor-con-baas-vs-monolito)
   - [ADR-007 React Router v7 para navegación](#adr-007-react-router-v7-para-navegación)
   - [ADR-008 Zustand + TanStack Query para gestión de estado](#adr-008-zustand--tanstack-query-para-gestión-de-estado)

---

## 3. Arquitectura del sistema

### Nivel 1 — Contexto del sistema

Muestra quiénes interactúan con Carpolling y qué sistemas externos se involucran.

```mermaid
C4Context
    title Diagrama de Contexto — Carpolling

    Person(pasajero, "Pasajero", "Busca y reserva viajes compartidos en Bogotá")
    Person(conductor, "Conductor", "Registra su vehículo y ofrece viajes en su ruta diaria")

    System(carpolling, "Carpolling", "Plataforma PWA de carpooling sostenible. Conecta conductores y pasajeros, calcula emisiones de CO₂ y gestiona reservas")

    System_Ext(supabase, "Supabase", "Autenticación, base de datos PostgreSQL, almacenamiento de archivos y comunicación en tiempo real")
    System_Ext(maps, "Google Maps API", "Cálculo de rutas, distancias y geocodificación de puntos de encuentro")
    System_Ext(whatsapp, "WhatsApp", "Canal de contacto directo entre pasajero y conductor para coordinar el viaje")
    System_Ext(email, "Resend", "Envío de correos transaccionales: confirmaciones, verificación de cuenta y notificaciones")

    Rel(pasajero, carpolling, "Busca viajes, hace reservas, consulta emisiones", "HTTPS")
    Rel(conductor, carpolling, "Registra vehículo, publica viajes, gestiona reservas", "HTTPS")
    Rel(carpolling, supabase, "Autenticación, lectura/escritura de datos, subida de archivos", "HTTPS / WebSocket")
    Rel(carpolling, maps, "Calcula rutas y distancias entre origen y destino", "REST API")
    Rel(carpolling, whatsapp, "Redirige al pasajero para contactar al conductor", "URL Scheme")
    Rel(carpolling, email, "Envía notificaciones y correos de verificación", "REST API")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

**Actores:**

| Actor | Tipo | Descripción |
|---|---|---|
| Pasajero | Usuario primario | Busca viajes disponibles, realiza reservas y consulta el impacto ambiental de sus viajes |
| Conductor | Usuario primario | Registra su vehículo con SOAT, publica rutas y gestiona las solicitudes de pasajeros |

**Sistemas externos:**

| Sistema | Tipo | Responsabilidad |
|---|---|---|
| Supabase | Backend as a Service | Auth, PostgreSQL, Storage, Realtime, Edge Functions |
| Google Maps API | API externa | Rutas, distancias, geocodificación |
| WhatsApp | Mensajería externa | Contacto directo entre usuarios |
| Resend | Servicio de email | Correos transaccionales y notificaciones |

---

### Nivel 2 — Contenedores

Descompone el sistema Carpolling en sus contenedores técnicos e incluye los servicios de Supabase.

```mermaid
C4Container
    title Diagrama de Contenedores — Carpolling

    Person(pasajero, "Pasajero")
    Person(conductor, "Conductor")

    System_Boundary(frontend_boundary, "Carpolling — Frontend") {
        Container(spa, "React PWA", "React 18 · TypeScript · Vite", "Interfaz web progresiva. Gestiona autenticación, búsqueda de viajes, registro de vehículos y consulta de emisiones de CO₂")
    }

    System_Boundary(supabase_boundary, "Supabase (BaaS)") {
        Container(auth, "Auth Service", "Supabase Auth · JWT", "Registro e inicio de sesión con email/password. Gestiona sesiones y tokens de acceso")
        ContainerDb(db, "Base de datos", "PostgreSQL 15", "Almacena usuarios, vehículos, viajes, reservas, calificaciones y registros de emisiones")
        Container(storage, "Storage", "Supabase Storage · S3", "Almacena fotos de perfil y documentos SOAT de los conductores")
        Container(realtime, "Realtime", "Supabase Realtime · WebSocket", "Notificaciones en tiempo real de nuevas reservas y cambios de estado de viajes")
        Container(functions, "Edge Functions", "Deno · TypeScript", "Lógica de negocio: cálculo de CO₂, validación de SOAT y envío de notificaciones")
    }

    System_Ext(maps, "Google Maps API", "Rutas y geocodificación")
    System_Ext(whatsapp, "WhatsApp", "Contacto entre usuarios")
    System_Ext(email, "Resend", "Correos transaccionales")

    Rel(pasajero, spa, "Usa la aplicación", "HTTPS · PWA")
    Rel(conductor, spa, "Usa la aplicación", "HTTPS · PWA")

    Rel(spa, auth, "Registro, login, gestión de sesión", "Supabase JS SDK")
    Rel(spa, db, "Consulta y escribe datos (viajes, reservas, perfiles)", "PostgREST · Supabase JS SDK")
    Rel(spa, storage, "Sube fotos de perfil y documentos SOAT", "Supabase JS SDK")
    Rel(spa, realtime, "Recibe notificaciones de reservas en tiempo real", "WebSocket")
    Rel(spa, functions, "Invoca lógica de negocio personalizada", "REST / HTTPS")
    Rel(spa, maps, "Solicita rutas y distancias", "REST API · HTTPS")
    Rel(spa, whatsapp, "Redirige contacto conductor-pasajero", "URL Scheme")

    Rel(functions, db, "Lee y escribe datos del negocio", "SQL directo")
    Rel(functions, email, "Envía correos transaccionales", "REST API")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="2")
```

**Responsabilidades por contenedor:**

| Contenedor | Tecnología | Responsabilidad principal |
|---|---|---|
| React PWA | React 18 + TypeScript + Vite | Toda la interfaz de usuario; es el único punto de entrada del usuario |
| Auth Service | Supabase Auth + JWT | Registro, login, sesiones, recuperación de contraseña |
| Base de datos | PostgreSQL 15 | Persistencia de todos los datos del dominio |
| Storage | Supabase Storage | Archivos binarios (imágenes, PDFs) fuera de la BD |
| Realtime | WebSocket (Supabase) | Push de eventos sin polling al cliente |
| Edge Functions | Deno + TypeScript | Lógica que no puede vivir en el cliente (CO₂, validaciones externas) |

---

## 4. Registro de Decisiones de Arquitectura (ADR)

Un ADR documenta **por qué** se tomó una decisión técnica, las alternativas consideradas y las consecuencias aceptadas.

---

### ADR-001: TypeScript como lenguaje principal

**Estado:** Aceptado

**Fecha:** 2026-05

#### Contexto

El proyecto requiere mantener coherencia de tipos entre el frontend (React) y la lógica de negocio (validaciones, modelos de datos). El equipo es pequeño y los errores de tipo en tiempo de ejecución generan bugs difíciles de rastrear en aplicaciones con múltiples capas de estado.

#### Decisión

Usar **TypeScript** en todo el proyecto: componentes, hooks, validaciones, tipos de datos y Edge Functions de Supabase.

#### Alternativas consideradas

| Alternativa | Razón de descarte |
|---|---|
| JavaScript puro | Sin tipos estáticos; mayor riesgo de bugs en refactors y en el paso de props entre componentes |
| Flow | Ecosistema reducido, menor soporte en herramientas modernas |

#### Consecuencias

- ✅ Autocompletado y detección temprana de errores en el IDE
- ✅ Los contratos entre capas (tipos de datos, props, respuestas de API) son explícitos y verificables
- ✅ Facilita la incorporación de nuevos desarrolladores al proyecto
- ⚠️ Requiere una curva de aprendizaje inicial para configurar tipos en casos complejos (generics, tipos de Supabase)

---

### ADR-002: React 18 + Vite como framework frontend

**Estado:** Aceptado

**Fecha:** 2026-05

#### Contexto

Se necesita construir una Progressive Web App (PWA) con múltiples vistas, manejo de estado reactivo y buen rendimiento en dispositivos móviles. El prototipo inicial fue generado en Figma Make, que produce código React.

#### Decisión

Usar **React 18** como librería de UI y **Vite 6** como bundler y servidor de desarrollo.

#### Alternativas consideradas

| Alternativa | Razón de descarte |
|---|---|
| Next.js | SSR innecesario para una app PWA con auth; agrega complejidad de despliegue |
| Vue 3 | El prototipo base ya usa React; migrar implicaría reescribir todo sin beneficio real |
| Angular | Overhead excesivo para el tamaño y equipo del proyecto |
| Create React App | Deprecado; Vite ofrece HMR significativamente más rápido |

#### Consecuencias

- ✅ Hot Module Replacement casi instantáneo en desarrollo
- ✅ Build optimizado con tree-shaking automático
- ✅ React 18 incluye Concurrent Features (transitions, Suspense) para futuras mejoras de UX
- ⚠️ No hay SSR nativo; el SEO depende de metadata estática o soluciones adicionales

---

### ADR-003: Tailwind CSS v4 + shadcn/ui para estilos

**Estado:** Aceptado

**Fecha:** 2026-05

#### Contexto

Se requiere un sistema de diseño consistente, con componentes accesibles listos para usar, que permita personalización profunda sin luchar contra estilos por defecto de una librería de componentes tradicional.

#### Decisión

Usar **Tailwind CSS v4** para utilidades de estilos y **shadcn/ui** (basado en Radix UI) para componentes de UI accesibles. Los componentes de shadcn/ui se copian al proyecto y son propios, no una dependencia externa.

#### Alternativas consideradas

| Alternativa | Razón de descarte |
|---|---|
| Material UI (MUI) | Ya instalado como dependencia pero genera bundle pesado; los estilos por defecto requieren overrides constantes |
| Chakra UI | Mayor tamaño de bundle; menos control sobre los estilos |
| CSS Modules | Más verboso; no da los componentes accesibles que ofrece Radix |
| Bootstrap | Estilos rígidos difíciles de personalizar para el sistema de diseño propio del proyecto |

#### Consecuencias

- ✅ Componentes accesibles (ARIA) sin configuración adicional gracias a Radix UI
- ✅ Total control sobre los estilos; los componentes son código propio
- ✅ Tailwind v4 elimina el archivo de configuración y reduce el CSS en producción
- ⚠️ El markup con clases Tailwind puede volverse verboso; se mitiga con componentes bien encapsulados

---

### ADR-004: Supabase como plataforma backend (BaaS)

**Estado:** Aceptado

**Fecha:** 2026-05

#### Contexto

El proyecto necesita autenticación completa (registro, login, recuperación de contraseña, KYC), base de datos relacional, almacenamiento de archivos (fotos, PDFs SOAT), comunicación en tiempo real y lógica de negocio personalizada. El equipo es pequeño y el tiempo de desarrollo es limitado.

#### Decisión

Usar **Supabase** como Backend as a Service. Supabase provee en un solo servicio gestionado: Auth, PostgreSQL, Storage, Realtime y Edge Functions.

#### Alternativas consideradas

| Alternativa | Razón de descarte |
|---|---|
| Express.js + PostgreSQL (monolito) | ~6-8 semanas para llegar al mismo punto de funcionalidad; requiere gestionar infraestructura, autenticación, WebSockets y almacenamiento por separado |
| NestJS + PostgreSQL | Más estructurado que Express pero con mayor overhead inicial; mismo problema de tiempo |
| Firebase | Base de datos NoSQL (Firestore); no adecuada para datos relacionales como viajes-reservas-usuarios; vendor lock-in más severo |
| PocketBase | Menor ecosistema y comunidad; Edge Functions limitadas |

#### Consecuencias

- ✅ Auth funcional en horas, no semanas
- ✅ Row Level Security (RLS) en PostgreSQL para proteger datos por usuario sin lógica en el servidor
- ✅ Realtime nativo para notificaciones de reservas
- ✅ SDK de JavaScript con tipado automático generado desde el esquema de la BD
- ⚠️ Vendor lock-in con Supabase; migrar requeriría reimplementar Auth, Storage y Realtime
- ⚠️ Las Edge Functions (Deno) tienen un entorno diferente a Node.js; algunas librerías no son compatibles

---

### ADR-005: PostgreSQL como base de datos

**Estado:** Aceptado

**Fecha:** 2026-05

#### Contexto

El dominio de Carpolling tiene relaciones complejas: un viaje tiene un conductor, múltiples pasajeros (reservas), un vehículo y múltiples calificaciones. Se necesitan consultas relacionales, integridad referencial y capacidad de hacer joins eficientes.

#### Decisión

Usar **PostgreSQL 15** (provisto y gestionado por Supabase) como única base de datos del sistema.

#### Alternativas consideradas

| Alternativa | Razón de descarte |
|---|---|
| MongoDB | NoSQL no es adecuado para relaciones complejas entre entidades; joins costosos con `$lookup` |
| MySQL | Compatible pero menor soporte para features avanzadas como JSONB, RLS nativo y funciones de ventana |
| SQLite | No escala para múltiples usuarios concurrentes; sin soporte en Supabase |

#### Consecuencias

- ✅ Integridad referencial garantizada con foreign keys y constraints
- ✅ Row Level Security nativo en PostgreSQL para seguridad a nivel de fila
- ✅ JSONB para datos semiestructurados (preferencias de usuario, metadatos)
- ✅ Funciones de ventana para rankings y estadísticas de emisiones
- ⚠️ Requiere conocimiento de SQL para consultas complejas y diseño de índices

**Esquema principal de tablas:**

```
profiles          (id, full_name, avatar_url, kyc_status, co2_saved_kg, rating, trips_count)
vehicles          (id, owner_id, plate, brand, model, year, fuel_type, soat_expiry, soat_doc_url)
trips             (id, driver_id, vehicle_id, origin, destination, departure_at, seats_available, price, co2_per_seat_kg, status)
bookings          (id, trip_id, passenger_id, seats, status, created_at)
ratings           (id, trip_id, rater_id, ratee_id, score, comment)
emissions_logs    (id, trip_id, distance_km, co2_kg, calculated_at)
```

---

### ADR-006: Arquitectura cliente-servidor con BaaS vs monolito

**Estado:** Aceptado

**Fecha:** 2026-05

#### Contexto

Se evaluó si construir un backend propio (monolito o microservicios) o usar una solución BaaS gestionada. La decisión impacta directamente el tiempo de desarrollo, la complejidad operacional y la capacidad del equipo.

#### Decisión

Adoptar una **arquitectura cliente-servidor donde el cliente (React PWA) consume directamente los servicios de Supabase** mediante su SDK, y delega la lógica de negocio compleja a Edge Functions. No existe un servidor backend intermedio propio.

```
[React PWA] ──SDK──▶ [Supabase Auth]
[React PWA] ──SDK──▶ [Supabase PostgREST → PostgreSQL]
[React PWA] ──SDK──▶ [Supabase Storage]
[React PWA] ──WS───▶ [Supabase Realtime]
[React PWA] ──HTTP─▶ [Supabase Edge Functions]
```

#### Alternativas consideradas

| Alternativa | Ventajas | Razón de descarte |
|---|---|---|
| Monolito Express/NestJS | Control total, sin vendor lock-in | 6-8 semanas adicionales; infraestructura propia (Docker, CI/CD, deployment) |
| API REST propia + Supabase solo como BD | Capa de seguridad adicional | Duplica el trabajo sin beneficio claro en esta etapa |
| Microservicios | Escalabilidad independiente | Sobre-ingeniería para el tamaño actual del proyecto |

#### Consecuencias

- ✅ Time-to-market significativamente menor
- ✅ Sin servidores propios que mantener; la infraestructura es responsabilidad de Supabase
- ✅ Escalabilidad automática gestionada por Supabase
- ⚠️ La lógica de negocio sensible debe vivir en Edge Functions o en RLS, nunca solo en el cliente
- ⚠️ Si Supabase cambia su modelo de precios o depreca un servicio, la migración es costosa

---

### ADR-007: React Router v7 para navegación

**Estado:** Aceptado

**Fecha:** 2026-05

#### Contexto

El proyecto inició con navegación basada en estado (`useState` en `App.tsx`), lo que no permite URLs navegables, manejo del botón atrás del navegador, deep linking ni rutas protegidas declarativas.

#### Decisión

Migrar a **React Router v7** para gestionar la navegación. Las rutas serán declarativas y existirán rutas protegidas que redirigen al login si el usuario no está autenticado.

#### Alternativas consideradas

| Alternativa | Razón de descarte |
|---|---|
| TanStack Router | Excelente tipado pero menor madurez de ecosistema que React Router |
| Next.js App Router | Requeriría migrar todo el proyecto a Next.js |
| Wouter | Más ligero pero con menos features (sin loaders, sin actions) |

#### Consecuencias

- ✅ URLs navegables y compartibles para cada pantalla
- ✅ Soporte nativo del botón atrás del navegador
- ✅ Rutas protegidas declarativas mediante wrappers de autenticación
- ✅ Compatible con PWA y navegación offline
- ⚠️ Requiere refactorizar el `App.tsx` actual que usa estado para cambiar de pantalla

---

### ADR-008: Zustand + TanStack Query para gestión de estado

**Estado:** Propuesto

**Fecha:** 2026-05

#### Contexto

La aplicación necesita dos tipos de estado claramente diferenciados:
1. **Estado del cliente:** sesión del usuario, filtros de búsqueda, preferencias UI
2. **Estado del servidor:** datos de viajes, reservas, perfil — que viven en Supabase y necesitan caché, invalidación y sincronización

#### Decisión

Usar **Zustand** para estado global del cliente y **TanStack Query v5** para estado del servidor (fetching, caching, sincronización con Supabase).

#### Alternativas consideradas

| Alternativa | Razón de descarte |
|---|---|
| Redux Toolkit | Boilerplate excesivo para el tamaño del proyecto; TanStack Query ya maneja el estado del servidor |
| Context API + useReducer | Sin caché, sin invalidación automática, re-renders innecesarios en árboles grandes |
| Jotai / Recoil | Zustand es más simple y tiene mejor DX para casos de uso simples |
| SWR | TanStack Query tiene más features (mutations, optimistic updates, devtools) |

#### Consecuencias

- ✅ Zustand: API mínima, sin boilerplate, fácil de usar con TypeScript
- ✅ TanStack Query: caché automático, re-fetch en foco de ventana, estados de loading/error integrados
- ✅ Separación clara entre estado local (Zustand) y estado remoto (TanStack Query)
- ⚠️ Dos librerías de estado pueden confundir si no se define claramente qué va en cada una
- ⚠️ La integración de TanStack Query con Supabase Realtime requiere invalidación manual de queries cuando llegan eventos en tiempo real
