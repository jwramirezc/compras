/**
 * ItemI2Controller - Controlador para Ítem Solicitado (I2)
 */
class ItemI2Controller extends BaseController {
    constructor(view, service, eventManager = null) {
        super(view, service, eventManager);
        this.currentF1Id = null;
        this.currentItemId = null;
    }

    /**
     * Configura los listeners de eventos
     */
    setupEventListeners() {
        // Botón guardar del modal
        const saveBtn = document.getElementById('itemI2SaveBtn');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => this.handleSaveClick());
        }

        // Resetear formulario al cerrar modal
        const modal = document.getElementById(this.view.modalId);
        if (modal) {
            modal.addEventListener('hidden.bs.modal', () => {
                this.reset();
            });
        }

        // Suscribirse a eventos
        this.subscribe('f1:loaded', (data) => {
            if (data && data.id) {
                this.currentF1Id = data.id;
            }
        });
    }

    /**
     * Maneja el clic del botón guardar
     */
    async handleSaveClick() {
        const formData = this.view.getFormData();
        if (!formData) {
            return;
        }

        if (!this.currentF1Id) {
            this.view.showError('Debe guardar primero la solicitud antes de agregar ítems');
            return;
        }

        // Asignar F1Id
        formData.f1Id = this.currentF1Id;

        try {
            let result;
            if (this.currentItemId) {
                result = this.service.update(this.currentItemId, formData);
            } else {
                result = this.service.create(formData);
            }

            if (result) {
                this.view.showSuccess('Ítem guardado correctamente');
                
                // Emitir evento para actualizar tabla de ítems
                this.emit('i2:saved', {
                    item: result,
                    f1Id: this.currentF1Id
                });

                // Cerrar modal
                this.view.hide();
                this.reset();
            } else {
                this.view.showError('Error al guardar el ítem');
            }
        } catch (error) {
            if (window.ErrorHandler) {
                window.ErrorHandler.handle(error, { action: 'handleSaveClick', formData });
            }
            this.view.showError('Error inesperado al guardar el ítem');
        }
    }

    /**
     * Muestra el modal para agregar un nuevo ítem
     * @param {string} f1Id - ID del F1
     */
    showAddModal(f1Id) {
        if (!f1Id) {
            this.view.showError('Debe guardar primero la solicitud');
            return;
        }

        this.currentF1Id = f1Id;
        this.currentItemId = null;
        this.view.resetForm();
        this.view.show();
    }

    /**
     * Muestra el modal para editar un ítem existente
     * @param {string} itemId - ID del ítem
     */
    showEditModal(itemId) {
        const item = this.service.getById(itemId);
        if (!item) {
            this.view.showError('Ítem no encontrado');
            return;
        }

        this.currentF1Id = item.f1Id;
        this.currentItemId = itemId;
        this.view.populateForm(item);
        this.view.show();
    }

    /**
     * Maneja la eliminación de un ítem
     * @param {string} itemId - ID del ítem
     */
    async handleDelete(itemId) {
        if (!confirm('¿Está seguro de que desea eliminar este ítem?')) {
            return;
        }

        try {
            const item = this.service.getById(itemId);
            if (!item) {
                this.view.showError('Ítem no encontrado');
                return;
            }

            const success = this.service.delete(itemId);
            if (success) {
                this.view.showSuccess('Ítem eliminado correctamente');
                
                // Emitir evento para actualizar tabla de ítems
                this.emit('i2:deleted', {
                    itemId: itemId,
                    f1Id: item.f1Id
                });
            } else {
                this.view.showError('Error al eliminar el ítem');
            }
        } catch (error) {
            if (window.ErrorHandler) {
                window.ErrorHandler.handle(error, { action: 'handleDelete', itemId });
            }
            this.view.showError('Error inesperado al eliminar el ítem');
        }
    }

    /**
     * Resetea el controlador
     */
    reset() {
        this.currentItemId = null;
        this.view.resetForm();
    }

    /**
     * Refresca la vista (no aplica para modal)
     */
    refresh() {
        // No necesario para modal
    }
}

window.ItemI2Controller = ItemI2Controller;
