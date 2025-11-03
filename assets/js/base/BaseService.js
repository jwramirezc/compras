/**
 * BaseService - Clase base para servicios con CRUD genérico
 * Implementa patrón Template Method
 */
class BaseService {
    constructor(model, storageKey) {
        this.model = model;
        this.storageKey = storageKey;
        this.eventManager = window.EventManager || null;
        this.storage = window.StorageManager || null;
        this.errorHandler = window.ErrorHandler || null;
    }

    /**
     * Crea un nuevo registro
     * @param {Object} data - Datos del registro
     * @returns {Object|null} Registro creado o null si hay error
     */
    create(data) {
        try {
            // Validar datos usando el modelo
            const validation = this.model.validate(data);
            if (!validation.valid) {
                if (this.errorHandler) {
                    this.errorHandler.showUserError(validation.message, 'error');
                }
                return null;
            }

            // Preparar datos con el modelo
            const preparedData = this.model.prepare(data);
            
            // Generar ID si no existe
            if (!preparedData.id) {
                preparedData.id = this._generateId();
            }

            // Timestamps
            preparedData.createdAt = new Date().toISOString();
            preparedData.updatedAt = new Date().toISOString();

            // Guardar en storage
            const allRecords = this.getAll();
            allRecords.push(preparedData);
            this._saveAll(allRecords);

            // Emitir evento
            if (this.eventManager) {
                this.eventManager.emit(`${this.model.name.toLowerCase()}:created`, preparedData);
            }

            return preparedData;
        } catch (error) {
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'create', data });
            }
            return null;
        }
    }

    /**
     * Obtiene todos los registros
     * @returns {Array} Array de registros
     */
    getAll() {
        try {
            const data = this.storage ? this.storage.get(this.storageKey) : null;
            return data || [];
        } catch (error) {
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'getAll' });
            }
            return [];
        }
    }

    /**
     * Obtiene un registro por ID
     * @param {string} id - ID del registro
     * @returns {Object|null} Registro encontrado o null
     */
    getById(id) {
        try {
            const allRecords = this.getAll();
            return allRecords.find(record => record.id === id) || null;
        } catch (error) {
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'getById', id });
            }
            return null;
        }
    }

    /**
     * Actualiza un registro existente
     * @param {string} id - ID del registro
     * @param {Object} data - Datos a actualizar
     * @returns {Object|null} Registro actualizado o null si hay error
     */
    update(id, data) {
        try {
            const allRecords = this.getAll();
            const index = allRecords.findIndex(record => record.id === id);

            if (index === -1) {
                if (this.errorHandler) {
                    this.errorHandler.showUserError('Registro no encontrado', 'error');
                }
                return null;
            }

            // Validar datos
            const validation = this.model.validate({ ...allRecords[index], ...data });
            if (!validation.valid) {
                if (this.errorHandler) {
                    this.errorHandler.showUserError(validation.message, 'error');
                }
                return null;
            }

            // Preparar y actualizar
            const updatedData = this.model.prepare({ ...allRecords[index], ...data });
            updatedData.updatedAt = new Date().toISOString();
            
            allRecords[index] = updatedData;
            this._saveAll(allRecords);

            // Emitir evento
            if (this.eventManager) {
                this.eventManager.emit(`${this.model.name.toLowerCase()}:updated`, updatedData);
            }

            return updatedData;
        } catch (error) {
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'update', id, data });
            }
            return null;
        }
    }

    /**
     * Elimina un registro
     * @param {string} id - ID del registro
     * @returns {boolean} true si se eliminó correctamente
     */
    delete(id) {
        try {
            const allRecords = this.getAll();
            const index = allRecords.findIndex(record => record.id === id);

            if (index === -1) {
                if (this.errorHandler) {
                    this.errorHandler.showUserError('Registro no encontrado', 'error');
                }
                return false;
            }

            const deletedRecord = allRecords[index];
            allRecords.splice(index, 1);
            this._saveAll(allRecords);

            // Emitir evento
            if (this.eventManager) {
                this.eventManager.emit(`${this.model.name.toLowerCase()}:deleted`, deletedRecord);
            }

            return true;
        } catch (error) {
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'delete', id });
            }
            return false;
        }
    }

    /**
     * Guarda todos los registros en storage
     * @param {Array} records - Array de registros
     * @private
     */
    _saveAll(records) {
        if (this.storage) {
            this.storage.set(this.storageKey, records);
        }
    }

    /**
     * Genera un ID único
     * @returns {string} ID generado
     * @private
     */
    _generateId() {
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
}

window.BaseService = BaseService;
