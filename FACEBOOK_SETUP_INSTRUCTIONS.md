# 🔧 Instrucciones de Configuración Facebook - Paso a Paso

## 🎯 Guía Completa para Configurar Facebook Comments

Esta guía te llevará paso a paso para configurar Facebook Comments en tu CV web profesional.

## 📋 Prerequisitos

- Cuenta de Facebook activa
- Acceso a internet
- CV web desplegado (local o producción)
- 15-20 minutos de tiempo

## 🚀 Paso 1: Crear Aplicación en Facebook Developers

### 1.1 Acceder a Facebook Developers
1. Ve a [developers.facebook.com](https://developers.facebook.com/)
2. Inicia sesión con tu cuenta de Facebook
3. Si es tu primera vez, acepta los términos de servicio

### 1.2 Crear Nueva Aplicación
1. Haz clic en **"Mis Apps"** en el menú superior
2. Haz clic en **"Crear App"** (botón verde)
3. Selecciona **"Business"** como tipo de aplicación
4. Completa la información:
   ```
   Nombre de la app: CV Profesional - Comentarios
   Email de contacto: tu-email@ejemplo.com
   Categoría: Business
   ```
5. Haz clic en **"Crear App"**

### 1.3 Obtener App ID
1. En el dashboard de tu app, copia el **App ID**
2. **IMPORTANTE**: Guarda este ID, lo necesitarás más tarde
3. También copia el **App Secret** (no lo compartas públicamente)

## 🔧 Paso 2: Configurar Dominios Permitidos

### 2.1 Acceder a Configuración Básica
1. En el dashboard de tu app, ve a **"Configuración"** → **"Básico"**
2. En la sección **"App Domains"**, agrega tus dominios:

#### Para Desarrollo Local:
```
localhost
127.0.0.1
```

#### Para Producción:
```
tu-dominio.com
www.tu-dominio.com
```

#### Para GitHub Pages:
```
tu-usuario.github.io
```

### 2.2 Configurar Website URL
1. En la misma página, busca **"Website"**
2. Haz clic en **"Agregar plataforma"** → **"Website"**
3. Ingresa tu URL:
   ```
   https://tu-dominio.com
   ```
4. Haz clic en **"Guardar cambios"**

## 📱 Paso 3: Activar Facebook Comments

### 3.1 Buscar el Producto
1. En el dashboard de tu app, ve a **"Productos"**
2. Busca **"Facebook Comments"** en la lista
3. Haz clic en **"Configurar"**

### 3.2 Configurar Comentarios
1. Acepta los términos de servicio
2. Configura las opciones de moderación:
   - **Moderación automática**: ✅ Habilitada
   - **Filtros de spam**: ✅ Habilitados
   - **Idioma**: Español
3. Haz clic en **"Guardar"**

## 💻 Paso 4: Configurar tu CV

### 4.1 Actualizar facebook-config.js
```javascript
// Reemplaza 'TU_APP_ID_AQUI' con tu App ID real
const FacebookConfig = {
    appId: '1234567890123456', // Tu App ID aquí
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

### 4.2 Actualizar index.html
```html
<!-- Reemplaza 'TU_APP_ID_AQUI' con tu App ID real -->
<script async defer crossorigin="anonymous" 
        src="https://connect.facebook.net/es_ES/sdk.js#xfbml=1&version=v18.0&appId=1234567890123456" 
        nonce="TU_NONCE_AQUI">
</script>
```

### 4.3 Configurar data-href único
```html
<!-- Asegúrate de que data-href sea único para tu CV -->
<div class="fb-comments" 
     data-href="https://tu-dominio.com/cv" 
     data-width="100%" 
     data-numposts="5"
     data-colorscheme="light"
     data-order-by="reverse_time">
</div>
```

## 🧪 Paso 5: Testing y Verificación

### 5.1 Testing Local
1. Abre tu CV en el navegador
2. Ve a la sección de comentarios
3. Verifica que no hay errores en la consola (F12)
4. Intenta publicar un comentario de prueba

### 5.2 Verificar en Facebook Debugger
1. Ve a [Facebook Debugger](https://developers.facebook.com/tools/debug/)
2. Ingresa la URL de tu CV
3. Haz clic en **"Debug"**
4. Verifica que no hay errores

### 5.3 Testing en Diferentes Dispositivos
- **Desktop**: Chrome, Firefox, Safari, Edge
- **Mobile**: iOS Safari, Chrome Mobile
- **Tablet**: iPad, Android tablet

## 🚨 Solución de Problemas Comunes

### Problema 1: "App Not Setup"
**Síntoma**: Los comentarios no se cargan
**Solución**:
1. Verifica que el App ID sea correcto
2. Asegúrate de que el dominio esté en App Domains
3. Verifica que la app esté en modo "Live"

### Problema 2: "Invalid App ID"
**Síntoma**: SDK no se inicializa
**Solución**:
1. Verifica que el App ID sea correcto
2. Asegúrate de que la app esté activa
3. Verifica que el dominio esté autorizado

### Problema 3: Comentarios No Aparecen
**Síntoma**: Plugin se carga pero no muestra comentarios
**Solución**:
1. Verifica que data-href sea único
2. Asegúrate de que la URL sea accesible
3. Verifica que no haya errores de CORS

### Problema 4: Errores de CORS
**Síntoma**: Errores de CORS en consola
**Solución**:
1. Verifica la configuración de headers
2. Asegúrate de que el dominio esté autorizado
3. Verifica que no haya bloqueadores de contenido

## 📊 Configuración Avanzada

### Moderación de Comentarios
1. Ve a **"Productos"** → **"Facebook Comments"** → **"Configuración"**
2. Configura **"Moderación"**:
   - **Moderación automática**: Habilitada
   - **Filtros de spam**: Habilitados
   - **Palabras bloqueadas**: Configurar lista

### Analytics y Métricas
1. Ve a **"Analytics"** en tu app
2. Configura **"Insights"**:
   - **Comentarios**: Número de comentarios
   - **Engagement**: Tasa de engagement
   - **Usuarios**: Usuarios únicos

### Configuración de Seguridad
1. Ve a **"Configuración"** → **"Básico"**
2. Configura **"App Secret"**:
   - **Rotación**: Configurar rotación automática
   - **Acceso**: Limitar acceso al secret

## 🚀 Despliegue a Producción

### 1. Actualizar URLs
```javascript
// En facebook-config.js
const FacebookConfig = {
    appId: 'TU_APP_ID_AQUI',
    version: 'v18.0',
    locale: 'es_ES',
    comments: {
        dataHref: 'https://tu-dominio.com/cv', // URL de producción
        numPosts: 5,
        colorScheme: 'light',
        orderBy: 'reverse_time',
        width: '100%'
    }
};
```

### 2. Configurar Dominios de Producción
1. Ve a **"Configuración"** → **"Básico"**
2. Agrega tu dominio de producción:
   ```
   tu-dominio.com
   www.tu-dominio.com
   ```

### 3. Verificar SSL
1. Asegúrate de que tu sitio use HTTPS
2. Verifica que el certificado SSL sea válido
3. Configura redirects de HTTP a HTTPS

## 📱 Configuración Móvil

### Responsive Design
```css
@media (max-width: 768px) {
    .facebook-comments {
        padding: 1rem;
        margin: 1rem 0;
    }
    
    .fb-comments {
        width: 100% !important;
    }
}
```

### Touch Optimization
```css
.facebook-comments {
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
}
```

## 🔒 Seguridad y Privacidad

### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'nonce-TU_NONCE_AQUI' https://connect.facebook.net; 
               style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; 
               font-src 'self' https://fonts.gstatic.com; 
               img-src 'self' data: https:; 
               connect-src 'self' https://connect.facebook.net;">
```

### Configuración de Privacidad
1. Ve a **"Configuración"** → **"Básico"**
2. Configura **"Privacidad"**:
   - **Datos recopilados**: Solo comentarios públicos
   - **Cookies**: Solo cookies necesarias
   - **Tracking**: Sin tracking adicional

## 📈 Monitoreo y Mantenimiento

### Herramientas de Monitoreo
1. **Facebook Debugger**: Verificar configuración
2. **Google PageSpeed Insights**: Verificar rendimiento
3. **Lighthouse**: Auditoría completa
4. **Console del navegador**: Verificar errores

### Checklist de Mantenimiento
- [ ] Verificar que Facebook Comments funcionen
- [ ] Monitorear errores en consola
- [ ] Verificar que el App ID siga siendo válido
- [ ] Revisar métricas de engagement
- [ ] Actualizar SDK cuando haya nuevas versiones

## 🎯 Mejores Prácticas

### Configuración Recomendada
```javascript
const FacebookConfig = {
    appId: 'TU_APP_ID_AQUI',
    version: 'v18.0', // Última versión estable
    locale: 'es_ES',
    comments: {
        dataHref: 'https://tu-dominio.com/cv',
        numPosts: 5, // Número óptimo para rendimiento
        colorScheme: 'light',
        orderBy: 'reverse_time', // Comentarios más recientes primero
        width: '100%'
    }
};
```

### Optimización de Rendimiento
1. **Carga asíncrona**: SDK se carga de forma asíncrona
2. **Lazy loading**: Cargar comentarios solo cuando sea necesario
3. **Minificación**: Minificar CSS y JavaScript
4. **Compresión**: Habilitar Gzip/Brotli

## 🆘 Soporte y Recursos

### Documentación Oficial
- [Facebook Comments Plugin](https://developers.facebook.com/docs/plugins/comments/)
- [Facebook SDK for JavaScript](https://developers.facebook.com/docs/javascript/)
- [Facebook App Configuration](https://developers.facebook.com/docs/apps/)

### Herramientas de Debug
- [Facebook Debugger](https://developers.facebook.com/tools/debug/)
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/sharing/)

### Comunidad y Soporte
- [Facebook Developers Community](https://developers.facebook.com/community/)
- [Stack Overflow - Facebook SDK](https://stackoverflow.com/questions/tagged/facebook-javascript-sdk)

## ✅ Checklist Final

### Antes de Desplegar
- [ ] App ID configurado correctamente
- [ ] Dominios autorizados en Facebook
- [ ] URLs actualizadas en configuración
- [ ] Testing local completado
- [ ] No hay errores en consola

### Después de Desplegar
- [ ] Página carga correctamente
- [ ] Facebook Comments funcionan
- [ ] Responsive en todos los dispositivos
- [ ] Performance optimizado
- [ ] Analytics configurado

## 🎉 ¡Listo!

Si has seguido todos los pasos, tu CV web profesional ahora tiene Facebook Comments integrados y funcionando correctamente.

### Próximos Pasos
1. **Personalizar**: Ajustar colores y estilos
2. **Optimizar**: Mejorar rendimiento
3. **Analizar**: Revisar métricas de engagement
4. **Expandir**: Considerar otras integraciones sociales

---

**¿Necesitas ayuda?** Revisa la documentación completa en [INFRASTRUCTURE_DOCUMENTATION.md](INFRASTRUCTURE_DOCUMENTATION.md) o [FACEBOOK_INTEGRATION_GUIDE.md](FACEBOOK_INTEGRATION_GUIDE.md)
