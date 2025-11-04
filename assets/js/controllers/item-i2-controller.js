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

        // Resetear formulario y limpiar backdrop al cerrar modal
        const modal = document.getElementById(this.view.modalId);
        if (modal) {
            // Evento cuando el modal se oculta completamente
            modal.addEventListener('hidden.bs.modal', () => {
                console.log('📢 ItemI2Controller: Evento hidden.bs.modal recibido');
                this.reset();
                
                // Limpiar backdrop y clases manualmente después de que Bootstrap cierre el modal
                setTimeout(() => {
                    console.log('🧹 ItemI2Controller: Limpiando backdrop después de cerrar modal');
                    if (this.view && typeof this.view._cleanupModal === 'function') {
                        this.view._cleanupModal();
                    } else {
                        // Fallback: limpiar manualmente si el método no está disponible
                        this._cleanupModalFallback();
                    }
                }, 100);
            });
            
            // Evento cuando el modal comienza a ocultarse
            modal.addEventListener('hide.bs.modal', () => {
                console.log('📢 ItemI2Controller: Evento hide.bs.modal recibido (modal comenzando a cerrarse)');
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
        console.log('🔵 ItemI2Controller.handleSaveClick: Iniciando guardado de ítem');
        
        const formData = this.view.getFormData();
        if (!formData) {
            console.warn('⚠️ ItemI2Controller.handleSaveClick: No se obtuvieron datos del formulario');
            return;
        }

        console.log('🔵 ItemI2Controller.handleSaveClick: Datos del formulario:', formData);

        if (!this.currentF1Id) {
            console.error('❌ ItemI2Controller.handleSaveClick: No hay f1Id asignado');
            this.view.showError('Debe guardar primero la solicitud antes de agregar ítems');
            return;
        }

        // Asignar F1Id para relacionar el ítem con el formato de solicitud
        formData.f1Id = this.currentF1Id;
        console.log('✅ ItemI2Controller.handleSaveClick: f1Id asignado:', formData.f1Id);

        try {
            let result;
            const isNewItem = !this.currentItemId;
            
            if (this.currentItemId) {
                console.log('🔄 ItemI2Controller.handleSaveClick: Actualizando ítem existente:', this.currentItemId);
                result = this.service.update(this.currentItemId, formData);
            } else {
                console.log('➕ ItemI2Controller.handleSaveClick: Creando nuevo ítem');
                result = this.service.create(formData);
            }

            if (result) {
                console.log('✅ ItemI2Controller.handleSaveClick: Ítem guardado exitosamente:', result);
                
                // Verificar que se guardó en localStorage
                const savedItem = this.service.getById(result.id);
                if (savedItem) {
                    console.log('✅ ItemI2Controller.handleSaveClick: Ítem verificado en localStorage:', savedItem);
                } else {
                    console.error('❌ ItemI2Controller.handleSaveClick: El ítem no se encontró en localStorage después de guardar');
                }

                // Verificar la relación con F1
                const itemsByF1 = this.service.getByF1Id(this.currentF1Id);
                console.log(`✅ ItemI2Controller.handleSaveClick: Total de ítems para F1 ${this.currentF1Id}:`, itemsByF1.length);
                
                // Mostrar mensaje de éxito
                if (isNewItem) {
                    this.view.showSuccess('Ítem agregado correctamente');
                } else {
                    this.view.showSuccess('Ítem actualizado correctamente');
                }
                
                // Emitir evento para actualizar tabla de ítems
                console.log('📢 ItemI2Controller.handleSaveClick: Emitiendo evento i2:saved');
                this.emit('i2:saved', {
                    item: result,
                    f1Id: this.currentF1Id
                });

                // Cerrar modal después de un pequeño delay para que el usuario vea el mensaje de éxito
                setTimeout(() => {
                    console.log('🔵 ItemI2Controller.handleSaveClick: Cerrando modal...');
                    this.view.hide();
                    this.reset();
                }, 500);
            } else {
                console.error('❌ ItemI2Controller.handleSaveClick: No se obtuvo resultado del guardado');
                this.view.showError('Error al guardar el ítem');
            }
        } catch (error) {
            console.error('❌ ItemI2Controller.handleSaveClick: Error inesperado:', error);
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
        console.log('🔵 ItemI2Controller.showAddModal: Iniciando con f1Id:', f1Id);
        
        if (!f1Id) {
            console.error('❌ ItemI2Controller.showAddModal: f1Id no proporcionado');
            this.view.showError('Debe guardar primero la solicitud');
            return;
        }

        this.currentF1Id = f1Id;
        this.currentItemId = null;
        console.log('✅ ItemI2Controller.showAddModal: Reseteando formulario...');
        this.view.resetForm();
        
        // Asegurar que el modal existe en el DOM antes de intentar mostrarlo
        const modalId = this.view.modalId;
        console.log('🔍 ItemI2Controller.showAddModal: Modal ID:', modalId);
        let modalElement = document.getElementById(modalId);
        console.log('🔍 ItemI2Controller.showAddModal: Elemento modal encontrado:', !!modalElement);
        
        if (!modalElement) {
            console.error('❌ ItemI2Controller.showAddModal: El modal no existe en el DOM. Reintentando...');
            // Esperar un poco y reintentar
            setTimeout(() => {
                modalElement = document.getElementById(modalId);
                if (modalElement) {
                    this._showModal(modalElement);
                } else {
                    console.error('❌ ItemI2Controller.showAddModal: El modal aún no existe después del timeout');
                    this.view.showError('Error: El formulario de items no está disponible');
                }
            }, 200);
            return;
        }
        
        this._showModal(modalElement);
    }
    
    /**
     * Muestra el modal usando Bootstrap Modal API
     * @param {HTMLElement} modalElement - Elemento del modal
     * @private
     */
    _showModal(modalElement) {
        try {
            console.log('✅ ItemI2Controller._showModal: Mostrando modal...');
            
            // Verificar que Bootstrap esté disponible
            if (typeof bootstrap === 'undefined' || !bootstrap.Modal) {
                console.error('❌ ItemI2Controller._showModal: Bootstrap no está disponible');
                // Fallback: mostrar manualmente agregando clases
                modalElement.classList.add('show');
                modalElement.style.display = 'block';
                document.body.classList.add('modal-open');
                
                // Agregar backdrop
                const backdrop = document.createElement('div');
                backdrop.className = 'modal-backdrop fade show';
                backdrop.id = 'modalBackdrop';
                document.body.appendChild(backdrop);
                return;
            }
            
            // Obtener o crear instancia de Bootstrap Modal
            let bsModal = bootstrap.Modal.getInstance(modalElement);
            if (!bsModal) {
                console.log('🔵 ItemI2Controller._showModal: Creando nueva instancia de Bootstrap Modal');
                bsModal = new bootstrap.Modal(modalElement, {
                    backdrop: true,
                    keyboard: true,
                    focus: true
                });
            }
            
            // Mostrar el modal
            console.log('✅ ItemI2Controller._showModal: Llamando a bsModal.show()...');
            bsModal.show();
            
            // Verificar que se mostró correctamente
            setTimeout(() => {
                const isVisible = modalElement.classList.contains('show');
                const isDisplayBlock = modalElement.style.display === 'block' || window.getComputedStyle(modalElement).display === 'block';
                console.log('🔍 ItemI2Controller._showModal: Modal visible:', isVisible);
                console.log('🔍 ItemI2Controller._showModal: Modal display block:', isDisplayBlock);
                
                if (!isVisible && !isDisplayBlock) {
                    console.warn('⚠️ ItemI2Controller._showModal: El modal no se mostró correctamente, intentando forzar...');
                    // Forzar visualización manualmente
                    modalElement.classList.add('show');
                    modalElement.style.display = 'block';
                    modalElement.setAttribute('aria-hidden', 'false');
                    modalElement.setAttribute('aria-modal', 'true');
                    
                    // Agregar backdrop si no existe
                    if (!document.getElementById('modalBackdrop')) {
                        const backdrop = document.createElement('div');
                        backdrop.className = 'modal-backdrop fade show';
                        backdrop.id = 'modalBackdrop';
                        document.body.appendChild(backdrop);
                        document.body.classList.add('modal-open');
                    }
                }
            }, 150);
            
        } catch (error) {
            console.error('❌ ItemI2Controller._showModal: Error al mostrar modal:', error);
            console.error('Stack:', error.stack);
            
            // Fallback: mostrar manualmente
            try {
                modalElement.classList.add('show');
                modalElement.style.display = 'block';
                modalElement.setAttribute('aria-hidden', 'false');
                modalElement.setAttribute('aria-modal', 'true');
                
                const backdrop = document.createElement('div');
                backdrop.className = 'modal-backdrop fade show';
                backdrop.id = 'modalBackdrop';
                document.body.appendChild(backdrop);
                document.body.classList.add('modal-open');
            } catch (fallbackError) {
                console.error('❌ ItemI2Controller._showModal: Error en fallback:', fallbackError);
                this.view.showError('Error al mostrar el formulario de items');
            }
        }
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
     * Limpia el backdrop del modal (fallback si el método de la vista no está disponible)
     * @private
     */
    _cleanupModalFallback() {
        console.log('🧹 ItemI2Controller._cleanupModalFallback: Limpiando backdrop manualmente...');
        
        // Remover backdrop si existe
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) {
            console.log('🧹 ItemI2Controller._cleanupModalFallback: Removiendo backdrop');
            backdrop.remove();
        }
        
        // Remover backdrop por ID si existe
        const backdropById = document.getElementById('modalBackdrop');
        if (backdropById) {
            console.log('🧹 ItemI2Controller._cleanupModalFallback: Removiendo backdrop por ID');
            backdropById.remove();
        }
        
        // Remover clase modal-open del body
        if (document.body.classList.contains('modal-open')) {
            console.log('🧹 ItemI2Controller._cleanupModalFallback: Removiendo clase modal-open del body');
            document.body.classList.remove('modal-open');
        }
        
        // Remover padding-right que Bootstrap agrega
        if (document.body.style.paddingRight) {
            console.log('🧹 ItemI2Controller._cleanupModalFallback: Removiendo padding-right del body');
            document.body.style.paddingRight = '';
        }
        
        console.log('✅ ItemI2Controller._cleanupModalFallback: Limpieza completada');
    }

    /**
     * Refresca la vista (no aplica para modal)
     */
    refresh() {
        // No necesario para modal
    }
}

window.ItemI2Controller = ItemI2Controller;
