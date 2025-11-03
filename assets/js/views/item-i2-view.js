/**
 * ItemI2View - Vista para Ítem Solicitado (I2)
 * Se muestra en un modal Bootstrap
 */
class ItemI2View extends BaseView {
    constructor(containerId = null) {
        super(containerId || 'itemI2Modal');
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
                                            Producto o servicio <span class="text-danger">*</span>
                                        </label>
                                        <input type="text" class="form-control" id="itemProductoServicio" 
                                               name="productoServicio" required>
                                        <div class="invalid-feedback"></div>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-12 mb-3">
                                        <label for="itemDescripcionDetallada" class="form-label">Descripción detallada</label>
                                        <textarea class="form-control" id="itemDescripcionDetallada" 
                                                  name="descripcionDetallada" rows="3"></textarea>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-4 mb-3">
                                        <label for="itemCantidad" class="form-label">
                                            Cantidad <span class="text-danger">*</span>
                                        </label>
                                        <input type="number" class="form-control" id="itemCantidad" 
                                               name="cantidad" min="1" step="1" required>
                                        <div class="invalid-feedback"></div>
                                    </div>

                                    <div class="col-md-4 mb-3">
                                        <label for="itemUnidadMedida" class="form-label">
                                            Unidad de medida <span class="text-danger">*</span>
                                        </label>
                                        <select class="form-select" id="itemUnidadMedida" name="unidadMedida" required>
                                            <option value="">Seleccione...</option>
                                            <option value="Unidad">Unidad</option>
                                            <option value="Caja">Caja</option>
                                            <option value="Metro">Metro</option>
                                            <option value="Litro">Litro</option>
                                            <option value="Otro">Otro</option>
                                        </select>
                                        <div class="invalid-feedback"></div>
                                    </div>

                                    <div class="col-md-4 mb-3" id="itemUnidadMedidaOtroContainer" style="display: none;">
                                        <label for="itemUnidadMedidaOtro" class="form-label">
                                            ¿Cuál? <span class="text-danger">*</span>
                                        </label>
                                        <input type="text" class="form-control" id="itemUnidadMedidaOtro" 
                                               name="unidadMedidaOtro">
                                        <div class="invalid-feedback"></div>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label for="itemValorUnitario" class="form-label">
                                            Valor unitario (COP) <span class="text-danger">*</span>
                                        </label>
                                        <input type="text" class="form-control" id="itemValorUnitario" 
                                               name="valorUnitario" required>
                                        <div class="invalid-feedback"></div>
                                    </div>

                                    <div class="col-md-6 mb-3">
                                        <label for="itemValorTotal" class="form-label">Valor total (COP)</label>
                                        <input type="text" class="form-control" id="itemValorTotal" 
                                               name="valorTotal" readonly>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label for="itemProveedorSugerido" class="form-label">Proveedor sugerido</label>
                                        <input type="text" class="form-control" id="itemProveedorSugerido" 
                                               name="proveedorSugerido">
                                    </div>

                                    <div class="col-md-6 mb-3">
                                        <label for="itemPrioridadCompra" class="form-label">Prioridad de compra</label>
                                        <select class="form-select" id="itemPrioridadCompra" name="prioridadCompra">
                                            <option value="Alta">Alta</option>
                                            <option value="Media" selected>Media</option>
                                            <option value="Baja">Baja</option>
                                        </select>
                                    </div>
                                </div>

                                <div class="row">
                                    <div class="col-md-12 mb-3">
                                        <label for="itemObservaciones" class="form-label">Observaciones</label>
                                        <textarea class="form-control" id="itemObservaciones" 
                                                  name="observaciones" rows="3"></textarea>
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
        // Listener para mostrar/ocultar campo "Otro" según unidad de medida
        const unidadMedida = document.getElementById('itemUnidadMedida');
        const otroContainer = document.getElementById('itemUnidadMedidaOtroContainer');
        
        if (unidadMedida && otroContainer) {
            unidadMedida.addEventListener('change', (e) => {
                if (e.target.value === 'Otro') {
                    otroContainer.style.display = 'block';
                    document.getElementById('itemUnidadMedidaOtro').required = true;
                } else {
                    otroContainer.style.display = 'none';
                    document.getElementById('itemUnidadMedidaOtro').required = false;
                    document.getElementById('itemUnidadMedidaOtro').value = '';
                }
            });
        }

        // Calcular valor total automáticamente
        const cantidad = document.getElementById('itemCantidad');
        const valorUnitario = document.getElementById('itemValorUnitario');
        const valorTotal = document.getElementById('itemValorTotal');

        if (cantidad && valorUnitario && valorTotal) {
            const calculateTotal = () => {
                const cant = parseInt(cantidad.value) || 0;
                const valor = this._parseCurrency(valorUnitario.value) || 0;
                const total = cant * valor;
                valorTotal.value = this.formatCurrency(total);
            };

            cantidad.addEventListener('input', calculateTotal);
            valorUnitario.addEventListener('blur', (e) => {
                // Formatear cuando pierde el foco
                const value = e.target.value;
                const numeric = this._parseCurrency(value);
                if (!isNaN(numeric) && numeric > 0) {
                    e.target.value = this.formatCurrency(numeric);
                }
                calculateTotal();
            });
            valorUnitario.addEventListener('input', calculateTotal);
        }
    }

    /**
     * Parsea un valor de moneda a número
     * @param {string} value - Valor formateado
     * @returns {number} Valor numérico
     * @private
     */
    _parseCurrency(value) {
        if (!value) return 0;
        const numeric = value.toString().replace(/[^\d]/g, '');
        return parseFloat(numeric) || 0;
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
            'productoServicio', 'descripcionDetallada', 'cantidad',
            'unidadMedida', 'unidadMedidaOtro', 'valorUnitario',
            'proveedorSugerido', 'prioridadCompra', 'observaciones'
        ];

        fields.forEach(field => {
            const input = form.querySelector(`[name="${field}"]`);
            if (input && item[field] !== undefined && item[field] !== null) {
                if (field === 'valorUnitario' || field === 'valorTotal') {
                    input.value = this.formatCurrency(item[field]);
                } else {
                    input.value = item[field];
                }
            }
        });

        // Manejar campo "Otro" para unidad de medida
        if (item.unidadMedida === 'Otro') {
            const otroContainer = document.getElementById('itemUnidadMedidaOtroContainer');
            if (otroContainer) {
                otroContainer.style.display = 'block';
            }
        }

        // Calcular y mostrar valor total
        const valorTotal = document.getElementById('itemValorTotal');
        if (valorTotal && item.valorTotal) {
            valorTotal.value = this.formatCurrency(item.valorTotal);
        }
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

        for (const [key, value] of formData.entries()) {
            data[key] = value.trim();
        }

        // Parsear valores numéricos y de moneda
        if (data.cantidad) {
            data.cantidad = parseInt(data.cantidad);
        }
        if (data.valorUnitario) {
            data.valorUnitario = this._parseCurrency(data.valorUnitario);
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
            
            // Ocultar campo "Otro"
            const otroContainer = document.getElementById('itemUnidadMedidaOtroContainer');
            if (otroContainer) {
                otroContainer.style.display = 'none';
            }

            // Limpiar valor total
            const valorTotal = document.getElementById('itemValorTotal');
            if (valorTotal) {
                valorTotal.value = '';
            }
        }
    }

    /**
     * Muestra el modal
     */
    show() {
        this.toggleModal(this.modalId, true);
    }

    /**
     * Oculta el modal
     */
    hide() {
        this.toggleModal(this.modalId, false);
    }
}

window.ItemI2View = ItemI2View;
