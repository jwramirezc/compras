/**
 * BaseController - Clase base para controladores
 * Maneja eventos y coordina flujos entre vistas y servicios
 */
class BaseController {
    constructor(view, service, eventManager = null) {
        this.view = view;
        this.service = service;
        this.eventManager = eventManager || (window.EventManager ? new window.EventManager() : null);
        this.unsubscribeCallbacks = [];
        this.currentId = null;
    }

    /**
     * Inicializa el controlador
     */
    init() {
        // Primero renderizar la vista para que existan los elementos del DOM
        this.view.render();
        // Luego configurar los event listeners
        this.setupEventListeners();
        // Finalmente refrescar con datos
        this.refresh();
    }

    /**
     * Configura los listeners de eventos (debe ser implementado por clases hijas)
     */
    setupEventListeners() {
        // Debe ser sobrescrito por clases hijas
    }

    /**
     * Refresca la vista con los datos actuales
     */
    refresh() {
        // Debe ser sobrescrito por clases hijas
    }

    /**
     * Suscribe un evento
     * @param {string} event - Nombre del evento
     * @param {Function} callback - Función a ejecutar
     */
    subscribe(event, callback) {
        if (this.eventManager) {
            const unsubscribe = this.eventManager.on(event, callback);
            this.unsubscribeCallbacks.push(unsubscribe);
            return unsubscribe;
        }
        return null;
    }

    /**
     * Emite un evento
     * @param {string} event - Nombre del evento
     * @param {*} data - Datos a pasar
     */
    emit(event, data = null) {
        if (this.eventManager) {
            this.eventManager.emit(event, data);
        }
    }

    /**
     * Maneja el guardado de datos
     * @param {Object} data - Datos a guardar
     */
    async handleSave(data) {
        try {
            let result;
            if (this.currentId) {
                result = this.service.update(this.currentId, data);
            } else {
                result = this.service.create(data);
                if (result) {
                    this.currentId = result.id;
                }
            }

            if (result) {
                this.view.showSuccess('Datos guardados correctamente');
                this.refresh();
            } else {
                this.view.showError('Error al guardar los datos');
            }
        } catch (error) {
            if (window.ErrorHandler) {
                window.ErrorHandler.handle(error, { action: 'handleSave', data });
            }
            this.view.showError('Error inesperado al guardar');
        }
    }

    /**
     * Maneja la eliminación de datos
     * @param {string} id - ID del registro a eliminar
     */
    async handleDelete(id) {
        if (!confirm('¿Está seguro de que desea eliminar este registro?')) {
            return;
        }

        try {
            const success = this.service.delete(id);
            if (success) {
                this.view.showSuccess('Registro eliminado correctamente');
                if (this.currentId === id) {
                    this.currentId = null;
                }
                this.refresh();
            } else {
                this.view.showError('Error al eliminar el registro');
            }
        } catch (error) {
            if (window.ErrorHandler) {
                window.ErrorHandler.handle(error, { action: 'handleDelete', id });
            }
            this.view.showError('Error inesperado al eliminar');
        }
    }

    /**
     * Carga un registro para edición
     * @param {string} id - ID del registro
     */
    loadRecord(id) {
        const record = this.service.getById(id);
        if (record) {
            this.currentId = id;
            this.view.populateForm(record);
        } else {
            this.view.showError('Registro no encontrado');
        }
    }

    /**
     * Limpia el formulario y resetea el estado
     */
    reset() {
        this.currentId = null;
        this.view.resetForm();
        this.refresh();
    }

    /**
     * Destruye el controlador y limpia listeners
     */
    destroy() {
        this.unsubscribeCallbacks.forEach(unsubscribe => {
            if (typeof unsubscribe === 'function') {
                unsubscribe();
            }
        });
        this.unsubscribeCallbacks = [];
    }
}

window.BaseController = BaseController;
