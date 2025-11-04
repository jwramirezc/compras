/**
 * BaseService - Clase base para servicios con CRUD genérico
 * Implementa patrón Template Method
 */
class BaseService {
  constructor(model, storageKey) {
    this.model = model;
    this.storageKey = storageKey;

    // Obtener instancias de EventManager y StorageManager (son singletons)
    try {
      if (window.EventManager) {
        this.eventManager = new window.EventManager();
      } else {
        this.eventManager = null;
      }
    } catch (error) {
      console.warn('Error al instanciar EventManager:', error);
      this.eventManager = null;
    }

    try {
      if (window.StorageManager) {
        this.storage = new window.StorageManager();
      } else {
        this.storage = null;
      }
    } catch (error) {
      console.warn('Error al instanciar StorageManager:', error);
      this.storage = null;
    }

    this.errorHandler = window.ErrorHandler || null;
  }

  /**
   * Crea un nuevo registro
   * @param {Object} data - Datos del registro
   * @returns {Object|null} Registro creado o null si hay error
   */
  create(data) {
    try {
      console.log('🔍 BaseService.create: Datos recibidos:', data);

      // Validar datos usando el modelo
      const validation = this.model.validate(data);
      console.log(
        '🔍 BaseService.create: Resultado de validación:',
        validation
      );

      if (!validation.valid) {
        console.error(
          '❌ BaseService.create: Validación falló:',
          validation.message
        );
        if (this.errorHandler) {
          this.errorHandler.showUserError(validation.message, 'error');
        }
        return null;
      }

      // Preparar datos con el modelo
      const preparedData = this.model.prepare(data);
      console.log('🔍 BaseService.create: Datos preparados:', preparedData);

      // Generar ID si no existe
      if (!preparedData.id) {
        preparedData.id = this._generateId();
        console.log('🔍 BaseService.create: ID generado:', preparedData.id);
      }

      // Timestamps
      preparedData.createdAt = new Date().toISOString();
      preparedData.updatedAt = new Date().toISOString();

      // Guardar en storage
      const allRecords = this.getAll();
      console.log(
        '🔍 BaseService.create: Registros existentes:',
        allRecords.length
      );
      allRecords.push(preparedData);
      const saveResult = this._saveAll(allRecords);
      console.log('🔍 BaseService.create: Resultado de _saveAll:', saveResult);

      // Emitir evento
      if (this.eventManager) {
        this.eventManager.emit(
          `${this.model.name.toLowerCase()}:created`,
          preparedData
        );
      }

      console.log(
        '✅ BaseService.create: Registro creado exitosamente:',
        preparedData
      );
      return preparedData;
    } catch (error) {
      console.error('❌ BaseService.create: Error capturado:', error);
      console.error('❌ BaseService.create: Stack:', error.stack);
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
      if (!this.storage || typeof this.storage.get !== 'function') {
        return [];
      }
      const data = this.storage.get(this.storageKey);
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
        this.eventManager.emit(
          `${this.model.name.toLowerCase()}:updated`,
          updatedData
        );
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
        this.eventManager.emit(
          `${this.model.name.toLowerCase()}:deleted`,
          deletedRecord
        );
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
    try {
      if (!this.storage || typeof this.storage.set !== 'function') {
        console.error(
          'StorageManager no está disponible o no tiene método set'
        );
        return;
      }
      this.storage.set(this.storageKey, records);
    } catch (error) {
      console.error('Error al guardar en storage:', error);
      if (this.errorHandler) {
        this.errorHandler.handle(error, {
          action: '_saveAll',
          storageKey: this.storageKey,
        });
      }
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
