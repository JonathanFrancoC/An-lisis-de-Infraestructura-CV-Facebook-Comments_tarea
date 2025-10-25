// Facebook SDK Configuration
// This file contains the configuration for Facebook Comments integration

const FacebookConfig = {
    // Replace with your actual Facebook App ID
    appId: '1320687172496572', // App ID real de Facebook
    
    // App version
    version: 'v18.0',
    
    // Language
    locale: 'es_ES',
    
    // Comments configuration
    comments: {
        // Unique URL for your CV (replace with your actual domain)
        dataHref: 'https://tu-usuario.github.io/cv-profesional',
        
        // Number of posts to show
        numPosts: 5,
        
        // Color scheme: 'light' or 'dark'
        colorScheme: 'light',
        
        // Order: 'reverse_time' or 'time'
        orderBy: 'reverse_time',
        
        // Width (100% for responsive)
        width: '100%'
    },
    
    // Development settings
    development: {
        // Local development URL
        localUrl: 'http://localhost:3000',
        
        // Test domain
        testDomain: 'localhost'
    },
    
    // Production settings
    production: {
        // Production domain
        domain: 'https://tu-dominio.com',
        
        // SSL required for production
        ssl: true
    }
};

// Facebook SDK initialization function
function initializeFacebookSDK() {
    // Check if Facebook SDK is already loaded
    if (typeof FB !== 'undefined') {
        console.log('Facebook SDK already initialized');
        return;
    }

    // Load Facebook SDK asynchronously
    const script = document.createElement('script');
    script.async = true;
    script.defer = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://connect.facebook.net/${FacebookConfig.locale}/sdk.js#xfbml=1&version=${FacebookConfig.version}&appId=${FacebookConfig.appId}`;
    
    // Add nonce for security
    script.nonce = 'TU_NONCE_AQUI';
    
    // Add error handling
    script.onerror = function() {
        console.error('Failed to load Facebook SDK');
        showFacebookError();
    };
    
    // Add to document
    document.head.appendChild(script);
}

// Facebook SDK ready callback
window.fbAsyncInit = function() {
    FB.init({
        appId: FacebookConfig.appId,
        cookie: true,
        xfbml: true,
        version: FacebookConfig.version
    });
    
    // Check login status
    FB.getLoginStatus(function(response) {
        console.log('Facebook login status:', response.status);
    });
    
    // Parse XFBML elements
    FB.XFBML.parse();
    
    console.log('Facebook SDK initialized successfully');
};

// Error handling for Facebook Comments
function showFacebookError() {
    const commentsContainer = document.querySelector('.facebook-comments');
    if (commentsContainer) {
        commentsContainer.innerHTML = `
            <div class="facebook-error" style="
                text-align: center; 
                padding: 2rem; 
                background: #fef2f2; 
                border: 1px solid #fecaca; 
                border-radius: 8px;
                color: #dc2626;
            ">
                <h3>⚠️ Comentarios no disponibles</h3>
                <p>Los comentarios de Facebook están temporalmente no disponibles.</p>
                <p>Por favor, contacta directamente a través de los enlaces de contacto.</p>
                <button onclick="retryFacebookComments()" style="
                    background: #dc2626; 
                    color: white; 
                    border: none; 
                    padding: 0.5rem 1rem; 
                    border-radius: 4px; 
                    cursor: pointer;
                    margin-top: 1rem;
                ">Reintentar</button>
            </div>
        `;
    }
}

// Retry Facebook Comments
function retryFacebookComments() {
    console.log('Retrying Facebook Comments initialization...');
    initializeFacebookSDK();
}

// Check if running on localhost
function isLocalhost() {
    return window.location.hostname === 'localhost' || 
           window.location.hostname === '127.0.0.1' ||
           window.location.hostname === '0.0.0.0';
}

// Get appropriate data-href based on environment
function getDataHref() {
    if (isLocalhost()) {
        return FacebookConfig.development.localUrl;
    }
    return FacebookConfig.comments.dataHref;
}

// Initialize Facebook Comments with proper configuration
function initializeFacebookComments() {
    const commentsContainer = document.querySelector('.fb-comments');
    if (commentsContainer) {
        // Set the data-href attribute
        commentsContainer.setAttribute('data-href', getDataHref());
        commentsContainer.setAttribute('data-numposts', FacebookConfig.comments.numPosts);
        commentsContainer.setAttribute('data-colorscheme', FacebookConfig.comments.colorScheme);
        commentsContainer.setAttribute('data-order-by', FacebookConfig.comments.orderBy);
        commentsContainer.setAttribute('data-width', FacebookConfig.comments.width);
        
        console.log('Facebook Comments configured with data-href:', getDataHref());
    }
}

// Export configuration for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FacebookConfig;
}

// Make functions globally available
window.FacebookConfig = FacebookConfig;
window.initializeFacebookSDK = initializeFacebookSDK;
window.initializeFacebookComments = initializeFacebookComments;
window.retryFacebookComments = retryFacebookComments;
