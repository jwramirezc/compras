/**
 * ErrorHandler - Manejo centralizado de errores
 */
class ErrorHandler {
    constructor() {
        this.errors = [];
        this.maxErrors = 100; // Límite de errores almacenados
    }

    /**
     * Maneja un error
     * @param {Error|*} error - Objeto de error o mensaje
     * @param {Object} context - Contexto adicional del error
     */
    handle(error, context = {}) {
        const errorData = {
            message: error instanceof Error ? error.message : String(error),
            stack: error instanceof Error ? error.stack : null,
            context: context,
            timestamp: new Date().toISOString()
        };

        this.errors.push(errorData);

        // Mantener solo los últimos N errores
        if (this.errors.length > this.maxErrors) {
            this.errors.shift();
        }

        // Log en consola
        console.error('ErrorHandler:', errorData);

        // Emitir evento para que otros componentes puedan reaccionar
        try {
            let EventManagerClass = null;
            if (typeof window !== 'undefined' && window.EventManager) {
                EventManagerClass = window.EventManager;
            } else if (typeof EventManager !== 'undefined') {
                EventManagerClass = EventManager;
            }
            
            if (EventManagerClass) {
                // EventManager es un singleton, así que new siempre retorna la misma instancia
                const eventManager = new EventManagerClass();
                if (eventManager && typeof eventManager.emit === 'function') {
                    eventManager.emit('error:occurred', errorData);
                }
            }
        } catch (error) {
            console.warn('Error al emitir evento de error:', error);
        }

        return errorData;
    }

    /**
     * Obtiene todos los errores registrados
     * @returns {Array} Array de errores
     */
    getErrors() {
        return [...this.errors];
    }

    /**
     * Limpia todos los errores registrados
     */
    clear() {
        this.errors = [];
    }

    /**
     * Muestra un error al usuario (puede personalizarse)
     * @param {string} message - Mensaje a mostrar
     * @param {string} type - Tipo de error (error, warning, info)
     */
    showUserError(message, type = 'error') {
        // Emitir evento para que la UI lo maneje
        try {
            let EventManagerClass = null;
            if (typeof window !== 'undefined' && window.EventManager) {
                EventManagerClass = window.EventManager;
            } else if (typeof EventManager !== 'undefined') {
                EventManagerClass = EventManager;
            }
            
            if (EventManagerClass) {
                // EventManager es un singleton, así que new siempre retorna la misma instancia
                const eventManager = new EventManagerClass();
                if (eventManager && typeof eventManager.emit === 'function') {
                    eventManager.emit('error:user', { message, type });
                }
            }
        } catch (error) {
            console.warn('Error al emitir evento de error de usuario:', error);
        }
    }
}

// Exportar singleton
window.ErrorHandler = new ErrorHandler();
