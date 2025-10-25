# 🚀 CV Profesional con Facebook Comments

[![Deploy Status](https://img.shields.io/badge/status-deployed-success)](https://tu-dominio.com)
[![Facebook Comments](https://img.shields.io/badge/facebook-comments-blue)](https://developers.facebook.com/docs/plugins/comments/)
[![Responsive](https://img.shields.io/badge/responsive-mobile%20%7C%20tablet%20%7C%20desktop-green)](https://tu-dominio.com)
[![Accessibility](https://img.shields.io/badge/accessibility-WCAG%202.1%20AA-purple)](https://www.w3.org/WAI/WCAG21/quickref/)

Un CV web profesional moderno, responsive y accesible con integración de Facebook Comments para engagement social.

## 🎯 Características Principales

### ✨ Diseño y UX
- **Responsive Design**: Optimizado para móvil, tablet y desktop
- **Accesibilidad**: Cumple estándares WCAG 2.1 AA
- **Performance**: Carga rápida y optimizada
- **SEO**: Optimizado para motores de búsqueda
- **PWA Ready**: Preparado para Progressive Web App

### 🔧 Tecnologías
- **HTML5**: Estructura semántica moderna
- **CSS3**: Flexbox, Grid, animaciones y variables CSS
- **JavaScript ES6+**: Funcionalidad interactiva avanzada
- **Facebook SDK**: Integración de comentarios sociales
- **Font Awesome**: Iconografía profesional
- **Google Fonts**: Tipografía optimizada

### 📱 Facebook Comments
- **Integración Nativa**: SDK oficial de Facebook
- **Moderación Automática**: Filtros de spam y contenido
- **Responsive**: Adaptación automática a dispositivos
- **Analytics**: Métricas de engagement social
- **Seguridad**: Configuración de seguridad robusta

## 🚀 Inicio Rápido

### Prerequisitos
- Navegador web moderno
- Cuenta en Facebook Developers
- Servidor web (opcional para desarrollo local)

### Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/cv-profesional-facebook-comments.git
cd cv-profesional-facebook-comments
```

2. **Configurar Facebook App**
   - Ve a [Facebook Developers](https://developers.facebook.com/)
   - Crea una nueva aplicación
   - Obtén tu App ID
   - Configura dominios permitidos

3. **Configurar la aplicación**
```javascript
// En facebook-config.js
const FacebookConfig = {
    appId: 'TU_APP_ID_AQUI', // Reemplaza con tu App ID
    version: 'v18.0',
    locale: 'es_ES',
    comments: {
        dataHref: 'https://tu-dominio.com/cv', // URL única de tu CV
        numPosts: 5,
        colorScheme: 'light',
        orderBy: 'reverse_time',
        width: '100%'
    }
};
```

4. **Ejecutar localmente**
```bash
# Opción 1: Python
python -m http.server 8000

# Opción 2: Node.js
npx serve .

# Opción 3: PHP
php -S localhost:8000
```

5. **Abrir en navegador**
```
http://localhost:8000
```

## 📁 Estructura del Proyecto

```
cv-profesional-facebook-comments/
├── index.html                      # Página principal del CV
├── styles.css                      # Estilos CSS principales
├── script.js                       # Funcionalidad JavaScript
├── facebook-config.js             # Configuración Facebook SDK
├── package.json                   # Metadatos y dependencias
├── README.md                      # Documentación principal
├── INFRASTRUCTURE_DOCUMENTATION.md # Documentación técnica
├── FACEBOOK_INTEGRATION_GUIDE.md   # Guía de integración Facebook
└── DEPLOYMENT_GUIDE.md            # Guía de despliegue
```

## 🔧 Configuración Detallada

### Facebook Developers Setup

#### 1. Crear Aplicación
1. Ve a [Facebook Developers](https://developers.facebook.com/)
2. Haz clic en "Crear App"
3. Selecciona "Business" como tipo de app
4. Completa la información requerida

#### 2. Configurar Producto Facebook Comments
1. En el dashboard de tu app, ve a "Productos"
2. Busca "Facebook Comments" y haz clic en "Configurar"
3. Acepta los términos de servicio
4. Configura las opciones de moderación

#### 3. Configurar Dominios
```
App Domains:
- tu-dominio.com
- www.tu-dominio.com
- localhost (para desarrollo)
```

### Configuración de Seguridad

#### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'nonce-TU_NONCE_AQUI' https://connect.facebook.net; 
               style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; 
               font-src 'self' https://fonts.gstatic.com; 
               img-src 'self' data: https:; 
               connect-src 'self' https://connect.facebook.net;">
```

## 🚀 Despliegue

### Opciones de Hosting

#### 1. GitHub Pages (Gratuito)
```bash
# Subir a GitHub
git add .
git commit -m "Initial commit"
git push origin main

# Configurar en GitHub Settings → Pages
# Source: Deploy from a branch
# Branch: main
# Folder: / (root)
```

#### 2. Netlify (Recomendado)
```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Desplegar
netlify deploy --prod --dir .
```

#### 3. Vercel (Optimizado)
```bash
# Instalar Vercel CLI
npm install -g vercel

# Desplegar
vercel --prod
```

### Configuración Post-Despliegue

#### 1. Actualizar URLs en Facebook
```
Website URL: https://tu-dominio.com
App Domains: tu-dominio.com
```

#### 2. Configurar data-href único
```javascript
// En facebook-config.js
comments: {
    dataHref: 'https://tu-dominio.com/cv', // URL única de tu CV
    // ... resto de configuración
}
```

## 🧪 Testing

### Testing Local
```bash
# Verificar que no hay errores
python -m http.server 8000
# Abrir http://localhost:8000
```

### Testing de Facebook Comments
1. **Verificar SDK**: Revisar consola del navegador
2. **Probar comentarios**: Publicar un comentario de prueba
3. **Verificar moderación**: Comentarios inapropiados se filtran
4. **Testing responsive**: Probar en móvil y desktop

### Herramientas de Testing
- **Google PageSpeed Insights**: [pagespeed.web.dev](https://pagespeed.web.dev/)
- **Facebook Debugger**: [developers.facebook.com/tools/debug](https://developers.facebook.com/tools/debug/)
- **Lighthouse**: Auditoría completa de performance

## 📊 Performance y Optimización

### Métricas Objetivo
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1

### Optimizaciones Implementadas
- **Lazy Loading**: Carga diferida de recursos
- **Minificación**: CSS y JavaScript optimizados
- **Compresión**: Gzip/Brotli habilitado
- **Caching**: Headers de caché apropiados
- **CDN**: Recursos estáticos desde CDN

## ♿ Accesibilidad

### Nivel de Conformidad: WCAG 2.1 AA

#### Características Implementadas
- **Navegación por teclado**: Tab order lógico
- **Screen readers**: ARIA labels y roles
- **Alto contraste**: Soporte para modo de alto contraste
- **Movimiento reducido**: Respeta prefers-reduced-motion
- **Skip links**: Navegación rápida
- **Focus indicators**: Indicadores visuales claros

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile First */
@media (max-width: 480px)  { /* Mobile */ }
@media (max-width: 768px)  { /* Tablet */ }
@media (max-width: 1024px) { /* Desktop */ }
@media (min-width: 1025px) { /* Large Desktop */ }
```

### Características Responsive
- **Navegación móvil**: Hamburger menu
- **Grid adaptativo**: CSS Grid responsive
- **Tipografía fluida**: Escalado automático
- **Imágenes responsivas**: Optimización automática
- **Touch-friendly**: Botones optimizados para touch

## 🔒 Seguridad

### Medidas Implementadas
- **HTTPS**: SSL/TLS obligatorio
- **CSP**: Content Security Policy
- **Nonce**: Tokens únicos para scripts
- **XSS Protection**: Sanitización de inputs
- **CSRF Protection**: Tokens anti-CSRF

### Configuración de Headers
```http
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

## 📈 Analytics y Monitoreo

### Google Analytics 4
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Facebook Analytics
- **Insights**: Métricas de engagement
- **Comments**: Número de comentarios
- **Users**: Usuarios únicos
- **Reach**: Alcance de comentarios

## 🛠️ Desarrollo

### Estructura de Código
- **HTML5**: Semántica moderna
- **CSS3**: Variables, Grid, Flexbox
- **JavaScript**: ES6+, módulos, async/await
- **Facebook SDK**: Integración oficial

### Mejores Prácticas
- **Mobile First**: Diseño responsive
- **Progressive Enhancement**: Funcionalidad básica sin JS
- **Accessibility First**: Accesibilidad desde el inicio
- **Performance**: Optimización continua

## 📚 Documentación Adicional

### Archivos de Documentación
- **[INFRASTRUCTURE_DOCUMENTATION.md](INFRASTRUCTURE_DOCUMENTATION.md)**: Documentación técnica completa
- **[FACEBOOK_INTEGRATION_GUIDE.md](FACEBOOK_INTEGRATION_GUIDE.md)**: Guía de integración Facebook
- **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)**: Guía de despliegue

### Recursos Externos
- [Facebook Developers](https://developers.facebook.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Web.dev](https://web.dev/)

## 🤝 Contribución

### Cómo Contribuir
1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

### Guías de Contribución
- **Código**: Sigue las convenciones existentes
- **Testing**: Prueba en múltiples navegadores
- **Documentación**: Actualiza la documentación
- **Accesibilidad**: Mantén estándares WCAG 2.1 AA

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 🆘 Soporte

### Problemas Comunes
1. **Facebook Comments no cargan**: Verificar App ID y dominios
2. **Errores de CORS**: Verificar configuración de headers
3. **Problemas de SSL**: Asegurar certificado válido
4. **Performance lento**: Optimizar imágenes y recursos

### Contacto
- **Email**: contacto@micv.com
- **GitHub Issues**: [Crear issue](https://github.com/tu-usuario/cv-profesional-facebook-comments/issues)
- **Documentación**: [Ver documentación completa](INFRASTRUCTURE_DOCUMENTATION.md)

## 🎯 Roadmap

### Próximas Características
- [ ] **PWA**: Service Worker y manifest
- [ ] **Dark Mode**: Tema oscuro
- [ ] **Multiidioma**: Soporte para múltiples idiomas
- [ ] **Analytics Avanzado**: Métricas detalladas
- [ ] **SEO Mejorado**: Schema markup
- [ ] **Performance**: Optimizaciones adicionales

### Versiones
- **v1.0.0**: Versión inicial con Facebook Comments
- **v1.1.0**: PWA y optimizaciones
- **v1.2.0**: Dark mode y multiidioma
- **v2.0.0**: Rediseño completo

---

## 🏆 Créditos

Desarrollado con ❤️ usando tecnologías modernas y mejores prácticas de desarrollo web.

**Tecnologías utilizadas:**
- HTML5, CSS3, JavaScript ES6+
- Facebook SDK v18.0
- Font Awesome 6.0.0
- Google Fonts (Inter)

**Inspirado en:**
- [Modern CSS](https://moderncss.dev/)
- [Web.dev](https://web.dev/)
- [Facebook Developers](https://developers.facebook.com/)

---

<div align="center">

**[🌐 Ver en vivo](https://tu-dominio.com)** | **[📚 Documentación](INFRASTRUCTURE_DOCUMENTATION.md)** | **[🚀 Desplegar](DEPLOYMENT_GUIDE.md)**

</div>
