# Luis Mendes - Landing Page

Una página web moderna y responsiva para presentar a Luis Mendes, un motivador profesional. El sitio está construido con React, Redux, Vite y utiliza un enfoque mobile-first.

## 🚀 Características

- **Design Mobile-First**: Diseño responsive que se adapta perfectamente a todos los dispositivos
- **5 Secciones**: Hero, Sobre Mí, Servicios, Testimonios y Contacto
- **Hero Dinámico**: Sección hero con imagen con filtro y quotes cambiantes automáticas
- **State Management**: Redux para gestión centralizada del estado
- **Formulario de Contacto**: Hook personalizado para manejo de formularios
- **API Integration**: Axios configurado para llamadas HTTP
- **Variables de Entorno**: Configuración segura con `.env`
- **Animaciones Suaves**: Transiciones y efectos visuales pulidos

## 📁 Estructura del Proyecto

```
src/
├── components/           # Componentes reutilizables
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Testimonials.jsx
│   ├── Contact.jsx
│   ├── Header.jsx
│   ├── Footer.jsx
│   └── index.js
├── pages/               # Páginas principales
│   ├── Home.jsx
│   └── index.js
├── hooks/              # Custom hooks
│   ├── useForm.js
│   └── index.js
├── redux/              # State management
│   ├── store.js
│   ├── quoteSlice.js
│   └── contactSlice.js
├── services/           # API services
│   └── apiClient.js
├── styles/             # Archivos CSS (Mobile-first)
│   ├── global.css
│   ├── Header.css
│   ├── Hero.css
│   ├── About.css
│   ├── Services.css
│   ├── Testimonials.css
│   ├── Contact.css
│   └── Footer.css
├── App.jsx
└── main.jsx
```

## 🛠️ Instalación

1. **Instalar dependencias**:

```bash
npm install
```

2. **Configurar variables de entorno**:

```bash
# .env
VITE_API_BASE_URL=http://localhost:3001
VITE_APP_TITLE=Luis Mendes - Motivador
```

3. **Iniciar servidor de desarrollo**:

```bash
npm run dev
```

El sitio estará disponible en `http://localhost:3000`

## 📦 Dependencias Principales

- **React 18**: Framework UI
- **Redux Toolkit**: State management simplificado
- **React-Redux**: Bindings para React
- **React Router DOM**: Enrutamiento (preparado para expansión)
- **Axios**: Cliente HTTP
- **Vite**: Build tool rápido

## 🎨 Componentes Principales

### Hero

- Sección con imagen de fondo con filtro de color
- Quotes cambiantes automáticamente cada 8 segundos
- Botón para cambiar manualmente de quote
- Animaciones suaves

### About

- Información sobre el motivador
- Tres valores principales con iconos
- Diseño responsivo con grid

### Services

- 6 servicios diferentes
- Cards con hover effects
- Grid responsivo (1 col mobile, 2 tablets, 3 desktop)

### Testimonials

- Tarjetas de testimonios con rating
- Imágenes de usuario con información
- Efecto hover dinámico

### Contact

- Formulario completo con validación
- Información de contacto
- Hook personalizado para manejo del estado del formulario
- Integración con Redux

## 🎯 Hook Personalizado: useForm

El hook `useForm` proporciona todo lo necesario para manejar formularios:

```javascript
const form = useForm({
  name: "",
  email: "",
  // ... otros campos
});

// Acceso a valores y funciones
form.values; // Valores actuales
form.errors; // Errores de validación
form.touched; // Campos tocados
form.isSubmitting; // Estado de envío
form.handleChange; // Para inputs
form.handleBlur; // Para validación al salir
form.handleSubmit; // Para submit del formulario
form.resetForm; // Limpiar formulario
```

## 🔌 Redux Store

### Quote Slice

- `currentQuote`: Quote actual mostrado
- `quotes`: Array de todas las quotes
- Acciones: `setNextQuote`, `setPreviousQuote`, `setRandomQuote`

### Contact Slice

- `submitted`: Estado del envío
- `data`: Datos del contacto
- `loading`: Estado de carga
- `error`: Mensajes de error

## 🌐 API Client

Configurado con Axios en `src/services/apiClient.js`:

- Base URL desde variables de entorno
- Interceptores de request/response
- Timeout de 10 segundos

## 📱 Mobile-First Approach

Todos los estilos CSS están diseñados mobile-first:

- Estilos base para móvil
- Media queries para tablets (768px)
- Media queries para desktop (1024px)

## 🚀 Desarrollo

### Scripts Disponibles

```bash
npm run dev      # Iniciar servidor de desarrollo
npm run build    # Build para producción
npm run preview  # Preview del build
```

## 📝 Variables de Entorno

```env
VITE_API_BASE_URL=http://localhost:3001
VITE_APP_TITLE=Luis Mendes - Motivador
```

Las variables se acceden en el código con `import.meta.env.VITE_*`

## 🎨 Paleta de Colores

- Primary: `#ff6b6b` (Rojo)
- Secondary: `#4ecdc4` (Verde azulado)
- Dark: `#2c3e50` (Gris oscuro)
- Light: `#ecf0f1` (Gris claro)

## 📄 Licencia

Todos los derechos reservados © 2026 Luis Mendes

## 👨‍💻 Autor

Desarrollado para Luis Mendes
