// Configuración de vistas disponibles
const VIEWS = {
    'index': { file: 'views/index', title: 'Inicio', public: true },
    'login': { file: 'views/login', title: 'Login', public: true },
    'dashboard': { file: 'views/dashboard', title: 'Dashboard', public: false },
    'profile': { file: 'views/profile', title: 'Perfil', public: false }
};

const CONFIG = {
    APP_NAME: "Demo - Appsscript Avanzado"
}

function doGet(e) {
    /* Determinar la página que se va a renderizar */
    const page = e.parameter.page;
    const view = VIEWS[page];

    // Vista no encontrada
    if (!view) {
        return renderError('Página no encontrada', 404);
    }

    // Verificar si requiere autenticación
    if (!view.public && !isAuthenticated()) {
        return redirectTo('login');
    }

    return renderPage(page);
}

/**
 * Renderiza una página con sistema de templates
 */
function renderPage(page) {
    const view = VIEWS[page];
    const template = HtmlService.createTemplateFromFile(view.file);

    // Inyectar configuración global
    template.config = CONFIG;
    template.user = getCurrentUser(1);

    return template.evaluate()
        .setTitle(`${view.title} - ${CONFIG.APP_NAME}`)
        .setFaviconUrl(CONFIG.FAVICON_URL)
        .addMetaTag('viewport', 'width=device-width, initial-scale=1')
        .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * SISTEMA DE INCLUDES - Permite modularizar el HTML
 * Uso: <?!= include('partials/header') ?>
 */
function include(filename) {
    return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Renderizar página de error
 */
function renderError(message, code = 500) {
    Logger.log("Entrando renderError")
    /* Generamos el template */
    const template = HtmlService.createTemplateFromFile('views/error');

    /* Atributos que quiero llenar */
    template.errorMessage = message;
    template.errorCode = code;

    /* Regresar la plantilla "evaluada" */
    return template.evaluate().setTitle('Error');
}

/**
 * Redirección (desde servidor)
 */
function redirectTo(page) {
    const template = HtmlService.createHtmlOutput(`
    <script>
      window.top.location.href = '<?= ScriptApp.getService().getUrl() ?>?page=${page}';
    </script>
  `);
    return template;
}


function isAuthenticated() {
    const user = getCurrentUser(2);
    return user !== null && user !== undefined;
}

function getCurrentUser(c) {

    // Implementación real pendiente:
    if(c==1){
    return {
        name: "Usuario Demo",
        email: "demo@example.com",
        role: "user"
    };
    }else{
      return null;
    }
}









