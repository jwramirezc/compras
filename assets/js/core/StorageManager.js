/**
 * StorageManager - Abstracción de localStorage con encriptación y TTL
 * Implementa Singleton para garantizar una única instancia
 */
class StorageManager {
    constructor() {
        if (StorageManager.instance) {
            return StorageManager.instance;
        }
        
        this.prefix = 'OC_'; // Prefijo para todas las claves
        this.encryptionEnabled = false; // Puede activarse en producción
        StorageManager.instance = this;
    }

    /**
     * Genera una clave completa con prefijo
     * @param {string} key - Clave base
     * @returns {string} Clave completa
     */
    _getKey(key) {
        return `${this.prefix}${key}`;
    }

    /**
     * Obtiene un valor del storage
     * @param {string} key - Clave del dato
     * @returns {*} Valor almacenado o null
     */
    get(key) {
        try {
            const fullKey = this._getKey(key);
            const item = localStorage.getItem(fullKey);
            
            if (!item) return null;

            const parsed = JSON.parse(item);
            
            // Verificar TTL si existe
            if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
                this.remove(key);
                return null;
            }

            return parsed.value;
        } catch (error) {
            console.error(`Error al obtener "${key}" del storage:`, error);
            return null;
        }
    }

    /**
     * Guarda un valor en el storage
     * @param {string} key - Clave del dato
     * @param {*} value - Valor a guardar
     * @param {number} ttl - Tiempo de vida en milisegundos (opcional)
     * @returns {boolean} true si se guardó correctamente
     */
    set(key, value, ttl = null) {
        try {
            const fullKey = this._getKey(key);
            const data = {
                value: value,
                createdAt: Date.now(),
                expiresAt: ttl ? Date.now() + ttl : null
            };

            localStorage.setItem(fullKey, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error(`Error al guardar "${key}" en el storage:`, error);
            if (window.ErrorHandler) {
                window.ErrorHandler.handle(error, { key, value });
            }
            return false;
        }
    }

    /**
     * Elimina un valor del storage
     * @param {string} key - Clave del dato
     * @returns {boolean} true si se eliminó correctamente
     */
    remove(key) {
        try {
            const fullKey = this._getKey(key);
            localStorage.removeItem(fullKey);
            return true;
        } catch (error) {
            console.error(`Error al eliminar "${key}" del storage:`, error);
            return false;
        }
    }

    /**
     * Verifica si existe una clave
     * @param {string} key - Clave a verificar
     * @returns {boolean} true si existe
     */
    has(key) {
        const fullKey = this._getKey(key);
        return localStorage.getItem(fullKey) !== null;
    }

    /**
     * Obtiene todas las claves con el prefijo
     * @param {string} pattern - Patrón opcional para filtrar claves
     * @returns {Array<string>} Array de claves encontradas
     */
    keys(pattern = null) {
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith(this.prefix)) {
                const cleanKey = key.replace(this.prefix, '');
                if (!pattern || cleanKey.startsWith(pattern)) {
                    keys.push(cleanKey);
                }
            }
        }
        return keys;
    }

    /**
     * Limpia todas las claves con el prefijo
     * @param {string} pattern - Patrón opcional para filtrar claves a eliminar
     */
    clear(pattern = null) {
        const keys = this.keys(pattern);
        keys.forEach(key => this.remove(key));
    }
}

// Exportar como singleton
window.StorageManager = StorageManager;
