# Sistema de Login - Smart Insights

## Descripción
Se ha implementado un sistema de autenticación completo para la aplicación Smart Insights de Vincero. El sistema incluye:

- **Página de Login**: Interfaz moderna y responsive para autenticación
- **Protección de Rutas**: Las páginas principales están protegidas y requieren autenticación
- **Contexto de Autenticación**: Manejo centralizado del estado de autenticación
- **Persistencia de Sesión**: La sesión se mantiene en localStorage
- **Logout**: Botón para cerrar sesión en el header del dashboard

## Características del Login

### 🔐 Autenticación Demo
- **Cualquier email y contraseña** son válidos para propósitos de demostración
- Simula un delay de 1 segundo para simular una llamada a API real
- No requiere backend real

### 🎨 Diseño
- Interfaz moderna con gradiente de fondo
- Logo de Vincero integrado
- Campos de email y contraseña con validación
- Botón para mostrar/ocultar contraseña
- Indicador de carga durante la autenticación
- Mensajes de error informativos

### 📱 Responsive
- Diseño optimizado para móviles y desktop
- Adaptación automática del layout según el tamaño de pantalla

## Estructura de Archivos

```
src/
├── contexts/
│   └── AuthContext.tsx          # Contexto de autenticación
├── components/
│   ├── ProtectedRoute.tsx       # Componente de protección de rutas
│   └── DashboardHeader.tsx      # Header actualizado con logout
├── pages/
│   └── Login.tsx                # Página de login
└── App.tsx                      # App principal con rutas protegidas
```

## Flujo de Autenticación

1. **Usuario no autenticado** → Redirigido a `/login`
2. **Usuario ingresa credenciales** → Validación y simulación de API
3. **Autenticación exitosa** → Redirigido a `/` (dashboard principal)
4. **Usuario autenticado** → Acceso completo a la aplicación
5. **Logout** → Cierre de sesión y redirección a login

## Uso

### Para Usuarios
1. Navega a la aplicación
2. Serás redirigido automáticamente al login
3. Ingresa cualquier email y contraseña
4. Accede al dashboard principal
5. Usa el menú de usuario para cerrar sesión

### Para Desarrolladores
- El sistema está listo para integrar con un backend real
- Solo necesitas modificar la función `login` en `AuthContext.tsx`
- Las rutas están protegidas automáticamente
- El estado de autenticación se maneja globalmente

## Personalización

### Cambiar Credenciales Demo
Edita `src/contexts/AuthContext.tsx` en la función `login`:

```typescript
// Ejemplo: Solo permitir credenciales específicas
if (email === 'admin@vincero.com' && password === 'admin123') {
  // Login exitoso
}
```

### Cambiar Estilos
- Modifica `src/index.css` para cambiar el gradiente de fondo
- Actualiza `src/pages/Login.tsx` para personalizar la interfaz
- Ajusta colores y estilos en los componentes

### Agregar Validaciones
- Implementa validaciones adicionales en `Login.tsx`
- Agrega reglas de contraseña en el contexto de autenticación
- Integra con librerías de validación como Zod o Yup

## Seguridad (Para Producción)

⚠️ **Importante**: Este es un sistema de demo. Para producción:

1. **Implementa HTTPS** obligatorio
2. **Usa JWT o sesiones seguras** en lugar de localStorage
3. **Agrega rate limiting** para prevenir ataques de fuerza bruta
4. **Implementa 2FA** para mayor seguridad
5. **Usa hashing de contraseñas** (bcrypt, Argon2)
6. **Agrega logs de auditoría** para intentos de login
7. **Implementa bloqueo de cuentas** después de intentos fallidos

## Tecnologías Utilizadas

- **React 18** con TypeScript
- **React Router DOM** para navegación
- **Context API** para estado global
- **Tailwind CSS** para estilos
- **Shadcn/ui** para componentes
- **Lucide React** para iconos

## Próximos Pasos

1. ✅ Sistema de login básico implementado
2. 🔄 Integración con backend real
3. 🔄 Recuperación de contraseña
4. 🔄 Registro de usuarios
5. 🔄 Perfiles de usuario
6. 🔄 Roles y permisos
7. 🔄 Auditoría de sesiones

---

**Desarrollado para Vincero Smart Insights** 🚀
