/**
 * ItemI7View - Vista para Ítem de Orden de Compra (I7)
 * Se muestra en un modal Bootstrap
 */
class ItemI7View extends BaseView {
    constructor(containerId = null) {
        super(containerId || 'itemI7ModalContainer');
        this.modalId = 'itemI7Modal';
    }

    /**
     * Obtiene el template del modal
     * @returns {string} HTML del modal
     */
    getTemplate() {
        return `
            <div class="modal fade" id="${this.modalId}" tabindex="-1" aria-labelledby="itemI7ModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="itemI7ModalLabel">
                                <i class="fas fa-plus-circle me-2"></i>Agregar Ítem a la Orden de Compra (I7)
                            </h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <form id="itemI7Form" novalidate>
                                <div class="row">
                                    <div class="col-md-12 mb-3">
                                        <label for="itemI7BienServicio" class="form-label">
                                            Bien o Servicio <span class="text-danger">*</span>
                                        </label>
                                        <select class="form-select" id="itemI7BienServicio" 
                                               name="bienServicio" required>
                                            <option value="">Seleccione un bien o servicio...</option>
                                        </select>
                                        <div class="invalid-feedback">Por favor seleccione un bien o servicio</div>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-12 mb-3">
                                        <label for="itemI7Descripcion" class="form-label">Descripción</label>
                                        <textarea class="form-control" id="itemI7Descripcion" 
                                                  name="descripcion" rows="3"></textarea>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label for="itemI7Cantidad" class="form-label">
                                            Cantidad <span class="text-danger">*</span>
                                        </label>
                                        <input type="number" class="form-control" id="itemI7Cantidad" 
                                               name="cantidad" step="0.01" min="0" required>
                                        <div class="invalid-feedback">Por favor ingrese una cantidad válida</div>
                                    </div>
                                    <div class="col-md-6 mb-3">
                                        <label for="itemI7ValorUnitario" class="form-label">
                                            Valor Unitario <span class="text-danger">*</span>
                                        </label>
                                        <input type="number" class="form-control" id="itemI7ValorUnitario" 
                                               name="valorUnitario" step="0.01" min="0" required>
                                        <div class="invalid-feedback">Por favor ingrese un valor unitario válido</div>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-12 mb-3">
                                        <label for="itemI7ValorTotal" class="form-label">Valor Total</label>
                                        <input type="text" class="form-control" id="itemI7ValorTotal" 
                                               name="valorTotal" readonly style="background-color: #e9ecef;">
                                        <small class="form-text text-muted">Se calcula automáticamente</small>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                                <i class="fas fa-times me-2"></i>Cancelar
                            </button>
                            <button type="button" class="btn btn-primary" id="itemI7SaveBtn">
                                <i class="fas fa-save me-2"></i>Guardar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Pobla el selector de bienes/servicios con opciones de F4
     * @param {Array} opciones - Array de objetos con bienServicio
     */
    populateBienesServicios(opciones) {
        const select = document.getElementById('itemI7BienServicio');
        if (!select) return;

        // Limpiar opciones existentes (excepto la primera)
        while (select.options.length > 1) {
            select.remove(1);
        }

        // Agregar opciones
        opciones.forEach(opcion => {
            const option = document.createElement('option');
            option.value = opcion.id || opcion.value || '';
            option.textContent = opcion.text || opcion.bienServicio || opcion.productoServicio || '-';
            option.setAttribute('data-item', JSON.stringify(opcion));
            select.appendChild(option);
        });
    }

    /**
     * Carga datos del bien/servicio seleccionado
     * @param {Object} itemData - Datos del ítem
     */
    loadItemData(itemData) {
        if (itemData) {
            const descripcionInput = document.getElementById('itemI7Descripcion');
            const cantidadInput = document.getElementById('itemI7Cantidad');
            const valorUnitarioInput = document.getElementById('itemI7ValorUnitario');

            if (descripcionInput) descripcionInput.value = itemData.descripcion || itemData.especificaciones || '';
            if (cantidadInput) cantidadInput.value = itemData.cantidad || itemData.unidades || '';
            if (valorUnitarioInput) valorUnitarioInput.value = itemData.valorUnitario || itemData.valorTotalCotizado || '';
            
            // Calcular total
            this._calculateTotal();
        }
    }

    /**
     * Calcula el valor total automáticamente
     * @private
     */
    _calculateTotal() {
        const cantidadInput = document.getElementById('itemI7Cantidad');
        const valorUnitarioInput = document.getElementById('itemI7ValorUnitario');
        const valorTotalInput = document.getElementById('itemI7ValorTotal');

        if (cantidadInput && valorUnitarioInput && valorTotalInput) {
            const cantidad = parseFloat(cantidadInput.value) || 0;
            const valorUnitario = parseFloat(valorUnitarioInput.value) || 0;
            const valorTotal = cantidad * valorUnitario;

            valorTotalInput.value = this.formatCurrency(valorTotal);
        }
    }

    /**
     * Pobla el formulario con datos
     * @param {Object} item - Datos del ítem
     */
    populateForm(item) {
        if (!item) return;

        const bienServicioSelect = document.getElementById('itemI7BienServicio');
        const descripcionInput = document.getElementById('itemI7Descripcion');
        const cantidadInput = document.getElementById('itemI7Cantidad');
        const valorUnitarioInput = document.getElementById('itemI7ValorUnitario');
        const valorTotalInput = document.getElementById('itemI7ValorTotal');

        if (bienServicioSelect && item.bienServicio) {
            bienServicioSelect.value = item.bienServicio;
        }
        if (descripcionInput) descripcionInput.value = item.descripcion || '';
        if (cantidadInput) cantidadInput.value = item.cantidad || '';
        if (valorUnitarioInput) valorUnitarioInput.value = item.valorUnitario || '';
        if (valorTotalInput) valorTotalInput.value = this.formatCurrency(item.valorTotal || 0);
    }

    /**
     * Obtiene los datos del formulario
     * @returns {Object} Datos del formulario
     */
    getFormData() {
        const form = document.getElementById('itemI7Form');
        if (!form) return {};

        const formData = new FormData(form);
        const data = {};

        for (const [key, value] of formData.entries()) {
            data[key] = value;
        }

        // Calcular valor total
        const cantidad = parseFloat(data.cantidad) || 0;
        const valorUnitario = parseFloat(data.valorUnitario) || 0;
        data.valorTotal = cantidad * valorUnitario;

        return data;
    }

    /**
     * Resetea el formulario
     */
    resetForm() {
        const form = document.getElementById('itemI7Form');
        if (form) {
            form.reset();
            form.classList.remove('was-validated');
            
            // Limpiar valor total
            const valorTotalInput = document.getElementById('itemI7ValorTotal');
            if (valorTotalInput) valorTotalInput.value = '';
        }
    }

    /**
     * Muestra el modal
     */
    show() {
        const modalElement = document.getElementById(this.modalId);
        if (modalElement) {
            const modal = new bootstrap.Modal(modalElement);
            modal.show();
        } else {
            console.error(`❌ ItemI7View: No se encontró el modal con ID ${this.modalId}`);
        }
    }

    /**
     * Oculta el modal
     */
    hide() {
        const modalElement = document.getElementById(this.modalId);
        if (modalElement) {
            const modal = bootstrap.Modal.getInstance(modalElement);
            if (modal) {
                modal.hide();
            } else {
                modalElement.style.display = 'none';
                document.body.classList.remove('modal-open');
            }
        }
        
        // Limpiar backdrop después de un delay
        setTimeout(() => {
            this._cleanupModal();
        }, 300);
    }

    /**
     * Limpia el modal y backdrop
     * @private
     */
    _cleanupModal() {
        // Remover clases del body
        document.body.classList.remove('modal-open');
        document.body.style.paddingRight = '';

        // Remover backdrop
        const backdrops = document.querySelectorAll('.modal-backdrop');
        backdrops.forEach(backdrop => backdrop.remove());

        // Remover clases del modal
        const modalElement = document.getElementById(this.modalId);
        if (modalElement) {
            modalElement.classList.remove('show');
            modalElement.setAttribute('aria-hidden', 'true');
            modalElement.style.display = 'none';
        }
    }

    /**
     * Formatea un número como moneda colombiana
     * @param {number|string} value - Valor a formatear
     * @returns {string} Valor formateado
     */
    formatCurrency(value) {
        if (!value && value !== 0) return '';
        const num = typeof value === 'string' ? parseFloat(value) : value;
        if (isNaN(num)) return '';
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
        }).format(num);
    }

    /**
     * Adjunta event listeners
     */
    attachEventListeners() {
        // Listener para cargar datos del bien/servicio al seleccionarlo
        const bienServicioSelect = document.getElementById('itemI7BienServicio');
        if (bienServicioSelect) {
            bienServicioSelect.addEventListener('change', (e) => {
                const selectedOption = e.target.options[e.target.selectedIndex];
                if (selectedOption && selectedOption.value) {
                    const itemData = JSON.parse(selectedOption.getAttribute('data-item') || '{}');
                    this.loadItemData(itemData);
                }
            });
        }

        // Listeners para calcular total automáticamente
        const cantidadInput = document.getElementById('itemI7Cantidad');
        const valorUnitarioInput = document.getElementById('itemI7ValorUnitario');

        if (cantidadInput) {
            cantidadInput.addEventListener('input', () => {
                this._calculateTotal();
            });
        }

        if (valorUnitarioInput) {
            valorUnitarioInput.addEventListener('input', () => {
                this._calculateTotal();
            });
        }

        // Listener para limpiar backdrop cuando se cierra el modal
        const modalElement = document.getElementById(this.modalId);
        if (modalElement) {
            modalElement.addEventListener('hidden.bs.modal', () => {
                setTimeout(() => {
                    this._cleanupModal();
                }, 100);
            });

            // Listener para click en backdrop
            modalElement.addEventListener('click', (e) => {
                if (e.target === modalElement) {
                    setTimeout(() => {
                        this._cleanupModal();
                    }, 100);
                }
            });
        }
    }
}

window.ItemI7View = ItemI7View;

