/**
 * ItemI2View - Vista para Ítem Solicitado (I2)
 * Se muestra en un modal Bootstrap
 */
class ItemI2View extends BaseView {
    constructor(containerId = null) {
        super(containerId || 'itemI2ModalContainer');
        this.modalId = 'itemI2Modal';
    }

    /**
     * Obtiene el template del modal
     * @returns {string} HTML del modal
     */
    getTemplate() {
        return `
            <div class="modal fade" id="${this.modalId}" tabindex="-1" aria-labelledby="itemI2ModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="itemI2ModalLabel">
                                <i class="fas fa-plus-circle me-2"></i>Agregar Ítem a la Solicitud
                            </h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <form id="itemI2Form" novalidate>
                                <div class="row">
                                    <div class="col-md-12 mb-3">
                                        <label for="itemProductoServicio" class="form-label">
                                            Producto/Servicio <span class="text-danger">*</span>
                                        </label>
                                        <input type="text" class="form-control" id="itemProductoServicio" 
                                               name="productoServicio" required>
                                        <div class="invalid-feedback"></div>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-12 mb-3">
                                        <label for="itemEspecificaciones" class="form-label">Especificaciones</label>
                                        <textarea class="form-control" id="itemEspecificaciones" 
                                                  name="especificaciones" rows="4"></textarea>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-12 mb-3">
                                        <label for="itemUnidades" class="form-label">
                                            Unidades <span class="text-danger">*</span>
                                        </label>
                                        <input type="text" class="form-control" id="itemUnidades" 
                                               name="unidades" required>
                                        <div class="invalid-feedback"></div>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-12 mb-3">
                                        <label for="itemObservaciones" class="form-label">Observaciones</label>
                                        <textarea class="form-control" id="itemObservaciones" 
                                                  name="observaciones" rows="3"></textarea>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-12 mb-3">
                                        <label for="itemAdjuntos" class="form-label">Adjuntos</label>
                                        <input type="file" class="form-control" id="itemAdjuntos" 
                                               name="adjuntos" multiple>
                                        <small class="form-text text-muted">Puede seleccionar múltiples archivos</small>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                                <i class="fas fa-times me-2"></i>Cancelar
                            </button>
                            <button type="button" class="btn btn-secondary" id="itemI2SaveBtn">
                                <i class="fas fa-save me-2"></i>Guardar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Adjunta listeners a los elementos
     */
    attachEventListeners() {
        // No hay listeners especiales para los nuevos campos
        
        // Listener para limpiar backdrop cuando se cierra el modal con data-bs-dismiss
        const modalElement = document.getElementById(this.modalId);
        if (modalElement) {
            // Evento cuando el modal se oculta completamente (usando Bootstrap)
            modalElement.addEventListener('hidden.bs.modal', () => {
                console.log('📢 ItemI2View: Evento hidden.bs.modal recibido, limpiando backdrop');
                this._cleanupModal();
            });
            
            // También limpiar cuando se hace clic en el backdrop o fuera del modal
            modalElement.addEventListener('click', (e) => {
                if (e.target === modalElement) {
                    // Se hizo clic en el backdrop (fuera del modal-content)
                    console.log('📢 ItemI2View: Clic en backdrop detectado');
                    // Bootstrap manejará el cierre, pero nos aseguramos de limpiar después
                    setTimeout(() => {
                        this._cleanupModal();
                    }, 300);
                }
            });
        }
    }

    /**
     * Pobla el formulario con datos
     * @param {Object} item - Datos del ítem
     */
    populateForm(item) {
        if (!item) return;

        const form = document.getElementById('itemI2Form');
        if (!form) return;

        const fields = [
            'productoServicio', 'especificaciones', 'unidades', 'observaciones'
        ];

        fields.forEach(field => {
            const input = form.querySelector(`[name="${field}"]`);
            if (input && item[field] !== undefined && item[field] !== null) {
                input.value = item[field];
            }
        });

        // Manejar adjuntos (archivos)
        // Los archivos no se pueden prellenar por seguridad del navegador
        // Pero podemos mostrar información sobre archivos existentes si es necesario
    }

    /**
     * Obtiene los datos del formulario
     * @returns {Object|null} Datos del formulario o null si no es válido
     */
    getFormData() {
        const form = document.getElementById('itemI2Form');
        if (!form || !this.validateForm(form)) {
            return null;
        }

        const formData = new FormData(form);
        const data = {};

        // Obtener campos de texto
        const textFields = ['productoServicio', 'especificaciones', 'unidades', 'observaciones'];
        textFields.forEach(field => {
            const input = form.querySelector(`[name="${field}"]`);
            if (input) {
                data[field] = input.value.trim();
            }
        });

        // Obtener archivos adjuntos
        const adjuntosInput = form.querySelector('[name="adjuntos"]');
        if (adjuntosInput && adjuntosInput.files && adjuntosInput.files.length > 0) {
            // Guardar nombres de archivos (en una implementación real, se subirían al servidor)
            const fileNames = [];
            for (let i = 0; i < adjuntosInput.files.length; i++) {
                fileNames.push(adjuntosInput.files[i].name);
            }
            data.adjuntos = fileNames.join(', ');
        } else {
            data.adjuntos = '';
        }

        return data;
    }

    /**
     * Resetea el formulario
     */
    resetForm() {
        const form = document.getElementById('itemI2Form');
        if (form) {
            form.reset();
            form.classList.remove('was-validated');
        }
    }

    /**
     * Muestra el modal
     */
    show() {
        console.log('🔵 ItemI2View.show: Intentando mostrar modal con ID:', this.modalId);
        const modalElement = document.getElementById(this.modalId);
        console.log('🔵 ItemI2View.show: Elemento modal encontrado:', !!modalElement);
        
        if (!modalElement) {
            console.error('❌ ItemI2View.show: No se encontró el elemento modal con ID:', this.modalId);
            console.error('🔍 ItemI2View.show: Buscando todos los elementos con clase "modal":', document.querySelectorAll('.modal').length);
            return;
        }
        
        try {
            this.toggleModal(this.modalId, true);
            console.log('✅ ItemI2View.show: toggleModal llamado exitosamente');
        } catch (error) {
            console.error('❌ ItemI2View.show: Error al mostrar modal:', error);
        }
    }

    /**
     * Oculta el modal
     */
    hide() {
        console.log('🔵 ItemI2View.hide: Ocultando modal...');
        const modalElement = document.getElementById(this.modalId);
        
        if (!modalElement) {
            console.warn('⚠️ ItemI2View.hide: Modal no encontrado, limpiando backdrop manualmente');
            this._cleanupModal();
            return;
        }
        
        try {
            // Usar Bootstrap Modal API si está disponible
            if (typeof bootstrap !== 'undefined' && bootstrap.Modal) {
                const modal = bootstrap.Modal.getInstance(modalElement);
                if (modal) {
                    console.log('✅ ItemI2View.hide: Usando Bootstrap Modal API para cerrar');
                    modal.hide();
                    
                    // Limpiar después de un pequeño delay para asegurar que Bootstrap termine
                    setTimeout(() => {
                        this._cleanupModal();
                    }, 300);
                } else {
                    console.log('⚠️ ItemI2View.hide: No hay instancia de Bootstrap Modal, limpiando manualmente');
                    this._cleanupModal();
                }
            } else {
                console.log('⚠️ ItemI2View.hide: Bootstrap no disponible, limpiando manualmente');
                this._cleanupModal();
            }
        } catch (error) {
            console.error('❌ ItemI2View.hide: Error al ocultar modal:', error);
            this._cleanupModal();
        }
    }
    
    /**
     * Limpia el modal y el backdrop manualmente
     * @private
     */
    _cleanupModal() {
        console.log('🧹 ItemI2View._cleanupModal: Limpiando modal y backdrop...');
        
        const modalElement = document.getElementById(this.modalId);
        if (modalElement) {
            // Remover clases del modal
            modalElement.classList.remove('show');
            modalElement.style.display = 'none';
            modalElement.setAttribute('aria-hidden', 'true');
            modalElement.removeAttribute('aria-modal');
        }
        
        // Remover backdrop si existe
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) {
            console.log('🧹 ItemI2View._cleanupModal: Removiendo backdrop');
            backdrop.remove();
        }
        
        // Remover backdrop por ID si existe
        const backdropById = document.getElementById('modalBackdrop');
        if (backdropById) {
            console.log('🧹 ItemI2View._cleanupModal: Removiendo backdrop por ID');
            backdropById.remove();
        }
        
        // Remover clase modal-open del body
        if (document.body.classList.contains('modal-open')) {
            console.log('🧹 ItemI2View._cleanupModal: Removiendo clase modal-open del body');
            document.body.classList.remove('modal-open');
        }
        
        // Remover padding-right que Bootstrap agrega
        if (document.body.style.paddingRight) {
            console.log('🧹 ItemI2View._cleanupModal: Removiendo padding-right del body');
            document.body.style.paddingRight = '';
        }
        
        console.log('✅ ItemI2View._cleanupModal: Limpieza completada');
    }
}

window.ItemI2View = ItemI2View;
