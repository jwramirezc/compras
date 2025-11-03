/**
 * EventManager - Sistema de eventos pub/sub (Patrón Observer)
 * Implementa Singleton para garantizar una única instancia
 */
class EventManager {
    constructor() {
        if (EventManager.instance) {
            return EventManager.instance;
        }
        
        this.listeners = {};
        EventManager.instance = this;
    }

    /**
     * Suscribe un listener a un evento
     * @param {string} event - Nombre del evento
     * @param {Function} callback - Función a ejecutar cuando se emita el evento
     * @returns {Function} Función para desuscribirse
     */
    on(event, callback) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(callback);

        // Retorna función para desuscribirse
        return () => this.off(event, callback);
    }

    /**
     * Desuscribe un listener de un evento
     * @param {string} event - Nombre del evento
     * @param {Function} callback - Función a remover
     */
    off(event, callback) {
        if (!this.listeners[event]) return;

        this.listeners[event] = this.listeners[event].filter(
            listener => listener !== callback
        );

        if (this.listeners[event].length === 0) {
            delete this.listeners[event];
        }
    }

    /**
     * Emite un evento y ejecuta todos los listeners suscritos
     * @param {string} event - Nombre del evento
     * @param {*} data - Datos a pasar a los listeners
     */
    emit(event, data = null) {
        if (!this.listeners[event]) return;

        this.listeners[event].forEach(callback => {
            try {
                callback(data);
            } catch (error) {
                console.error(`Error en listener del evento "${event}":`, error);
                if (window.ErrorHandler) {
                    window.ErrorHandler.handle(error, { event, data });
                }
            }
        });
    }

    /**
     * Limpia todos los listeners de un evento específico
     * @param {string} event - Nombre del evento (opcional, si no se proporciona limpia todo)
     */
    clear(event = null) {
        if (event) {
            delete this.listeners[event];
        } else {
            this.listeners = {};
        }
    }
}

// Exportar como singleton
window.EventManager = EventManager;
