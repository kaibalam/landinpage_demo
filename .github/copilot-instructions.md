# Luis Mendes Landing Page - Instrucciones de Desarrollo

## Descripción del Proyecto

Página web moderna y responsiva de presentación para Luis Mendes, un motivador profesional. Construida con React, Redux, Vite y diseño mobile-first.

## Características Implementadas

✅ **Framework & Build**
- React 18 con Vite
- Hot Module Replacement (HMR)
- Optimizado para desarrollo y producción

✅ **State Management**
- Redux Toolkit para gestión centralizada
- Dos slices: quotes y contact
- Fácil escalabilidad

✅ **Componentes**
- Header con navegación responsive
- Hero con quotes dinámicas
- About, Services, Testimonials, Contact
- Footer
- Estructura modular y reutilizable

✅ **Hooks Personalizados**
- `useForm`: Gestión completa de formularios
- Soporte para validación, touched, errores

✅ **Servicios**
- Cliente Axios configurado
- Interceptores para request/response
- Variables de entorno para URLs

✅ **Estilos**
- Mobile-first approach
- CSS modular por componente
- Paleta de colores consistente
- Animaciones suaves
- Media queries para responsividad

## Estructura de Carpetas

```
src/
├── components/      # Componentes React
├── pages/          # Páginas principales
├── hooks/          # Custom hooks
├── redux/          # State management
├── services/       # API clients
├── styles/         # Archivos CSS
├── App.jsx
└── main.jsx
```

## Cómo Ejecutar

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Variables de entorno**:
   - Copiar `.env.example` a `.env`
   - Configurar URLs según ambiente

3. **Desarrollo**:
   ```bash
   npm run dev
   ```
   Acceder a `http://localhost:3000`

4. **Producción**:
   ```bash
   npm run build
   npm run preview
   ```

## Extensiones Recomendadas

- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- ESLint
- Tailwind CSS IntelliSense (opcional, si se usa)

## Notas de Desarrollo

- Los componentes están en JSX
- Usamos CSS vanilla (no Tailwind) para máxima personalización
- Las quotes se cargan desde Redux store
- El formulario de contacto usa el hook personalizado
- Todas las imágenes son de Unsplash como placeholder

## Próximos Pasos Opcionales

- [ ] Agregar autenticación
- [ ] Conectar a backend real
- [ ] Agregar blog/recursos
- [ ] SEO optimization
- [ ] Analytics
- [ ] Dark mode toggle
- [ ] Multi-idioma (i18n)
- [ ] Testing (Jest, React Testing Library)
