/**
 * FormatoF4View - Vista para Cotizaciones (F4)
 */
class FormatoF4View extends BaseView {
    constructor(containerId) {
        super(containerId);
        if (window.EventManager) {
            this.eventManager = new window.EventManager();
        }
    }

    /**
     * Obtiene el template de la vista
     * @returns {string} HTML de la vista
     */
    getTemplate() {
        return `
            <div id="f4Container">
                <!-- Encabezado F1 -->
                <div id="f4F1Header" class="card shadow-sm mb-4">
                    <div class="card-header bg-light">
                        <div class="d-flex align-items-center">
                            <i class="fas fa-file-lines me-3 text-primary"></i>
                            <div>
                                <h5 class="mb-0 fw-semibold">Solicitud de Compra</h5>
                                <small class="text-muted">Información principal</small>
                            </div>
                        </div>
                    </div>
                    <div class="card-body">
                        <div class="row g-3" id="f4F1HeaderContent">
                            <div class="col-md-6">
                                <div class="mb-2">
                                    <strong class="text-muted">Radicado:</strong>
                                    <span id="f4Radicado" class="ms-2">-</span>
                                </div>
                                <div class="mb-2">
                                    <strong class="text-muted">Solicitante:</strong>
                                    <span id="f4NombreSolicitante" class="ms-2">-</span>
                                </div>
                                <div class="mb-2">
                                    <strong class="text-muted">Fecha de solicitud:</strong>
                                    <span id="f4FechaSolicitud" class="ms-2">-</span>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="mb-2">
                                    <strong class="text-muted">Área:</strong>
                                    <span id="f4AreaSolicitud" class="ms-2">-</span>
                                </div>
                                <div class="mb-2">
                                    <strong class="text-muted">Tipo de producto:</strong>
                                    <span id="f4TipoProducto" class="ms-2">-</span>
                                </div>
                                <div class="mb-2">
                                    <strong class="text-muted">Presupuesto total:</strong>
                                    <span id="f4PresupuestoCompra" class="ms-2">-</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Selector de Ítem y Formulario -->
                <div id="f4FormSection">
                    <div class="card shadow-sm mb-4">
                        <div class="card-header bg-secondary text-white">
                            <h5 class="mb-0">
                                <i class="fas fa-file-invoice-dollar me-2"></i>Nueva Cotización (F4)
                            </h5>
                        </div>
                        <div class="card-body">
                            <!-- Selector de Ítem -->
                            <div class="mb-4">
                                <label for="f4ItemSelector" class="form-label">
                                    <strong>Seleccione el ítem a cotizar <span class="text-danger">*</span></strong>
                                </label>
                                <select class="form-select form-select-lg" id="f4ItemSelector" required>
                                    <option value="">Seleccione un ítem...</option>
                                </select>
                                <div class="invalid-feedback">Por favor seleccione un ítem</div>
                            </div>

                            <!-- Formulario de Cotización (inicialmente oculto) -->
                            <div id="f4CotizacionFormContainer" style="display: none;">
                                <!-- Información del ítem seleccionado -->
                                <div class="alert alert-info mb-3" id="f4ItemInfo">
                                    <strong>Ítem seleccionado:</strong> <span id="f4ItemNombre">-</span><br>
                                    <small>Unidad: <span id="f4ItemUnidad">-</span></small>
                                </div>

                                <!-- Formulario de cotización -->
                                <form id="f4CotizacionForm" class="needs-validation" novalidate>
                                    <div class="row g-3">
                                        <div class="col-12">
                                            <label for="f4Proveedor" class="form-label">
                                                Proveedor <span class="text-danger">*</span>
                                            </label>
                                            <select class="form-select" id="f4Proveedor" 
                                                    name="proveedor" required>
                                                <option value="">Seleccione...</option>
                                                <option value="Proveedor A">Proveedor A</option>
                                                <option value="Proveedor B">Proveedor B</option>
                                                <option value="Proveedor C">Proveedor C</option>
                                                <option value="Proveedor D">Proveedor D</option>
                                            </select>
                                            <div class="invalid-feedback"></div>
                                        </div>
                                        <div class="col-12">
                                            <label for="f4ValorTotal" class="form-label">
                                                Valor total cotizado <span class="text-danger">*</span>
                                            </label>
                                            <input type="number" class="form-control" 
                                                   id="f4ValorTotal" 
                                                   name="valorTotalCotizado" 
                                                   step="0.01" min="0" required>
                                            <div class="invalid-feedback"></div>
                                        </div>
                                        <div class="col-12">
                                            <label for="f4TiempoEntrega" class="form-label">
                                                Tiempo de entrega (días) <span class="text-danger">*</span>
                                            </label>
                                            <input type="number" class="form-control" 
                                                   id="f4TiempoEntrega" 
                                                   name="tiempoEntregaDias" 
                                                   min="0" required>
                                            <div class="invalid-feedback"></div>
                                        </div>
                                        <div class="col-12">
                                            <label for="f4CondicionPago" class="form-label">
                                                Condición de pago <span class="text-danger">*</span>
                                            </label>
                                            <input type="text" class="form-control" 
                                                   id="f4CondicionPago" 
                                                   name="condicionPago" required>
                                            <div class="invalid-feedback"></div>
                                        </div>
                                        <div class="col-12">
                                            <button type="submit" class="btn btn-primary">
                                                <i class="fas fa-save me-2"></i>
                                                Guardar cotización
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    <!-- Tabla de Cotizaciones -->
                    <div class="card shadow-sm">
                        <div class="card-header bg-secondary text-white">
                            <h5 class="mb-0">
                                <i class="fas fa-list me-2"></i>Cotizaciones Registradas
                            </h5>
                        </div>
                        <div class="card-body">
                            <div id="f4CotizacionesTableContainer">
                                <div class="alert alert-info">
                                    <i class="fas fa-info-circle me-2"></i>
                                    Seleccione un ítem para ver sus cotizaciones.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Renderiza el encabezado de F1
     * @param {Object} f1Data - Datos del F1
     */
    renderF1Header(f1Data) {
        if (!f1Data) {
            const header = document.getElementById('f4F1Header');
            if (header) {
                header.style.display = 'none';
            }
            return;
        }

        const radicado = document.getElementById('f4Radicado');
        const nombreSolicitante = document.getElementById('f4NombreSolicitante');
        const fechaSolicitud = document.getElementById('f4FechaSolicitud');
        const areaSolicitud = document.getElementById('f4AreaSolicitud');
        const tipoProducto = document.getElementById('f4TipoProducto');
        const presupuestoCompra = document.getElementById('f4PresupuestoCompra');

        if (radicado) radicado.textContent = f1Data.radicado || '-';
        if (nombreSolicitante) nombreSolicitante.textContent = f1Data.nombreSolicitante || '-';
        if (fechaSolicitud) {
            fechaSolicitud.textContent = f1Data.fechaSolicitud 
                ? this.formatDate(f1Data.fechaSolicitud) 
                : '-';
        }
        if (areaSolicitud) areaSolicitud.textContent = f1Data.areaSolicitud || '-';
        if (tipoProducto) tipoProducto.textContent = f1Data.tipoProducto || '-';
        if (presupuestoCompra) {
            presupuestoCompra.textContent = f1Data.presupuestoCompra 
                ? this.formatCurrency(f1Data.presupuestoCompra) 
                : '-';
        }

        const header = document.getElementById('f4F1Header');
        if (header) {
            header.style.display = 'block';
        }
    }

    /**
     * Renderiza el selector de ítems y configura el formulario
     * @param {Array} items - Array de ítems I2
     * @param {Object} cotizacionesByItem - Objeto con cotizaciones agrupadas por i2Id
     */
    renderItems(items, cotizacionesByItem = {}) {
        const selector = document.getElementById('f4ItemSelector');
        if (!selector) return;

        // Limpiar selector
        selector.innerHTML = '<option value="">Seleccione un ítem...</option>';

        if (!items || items.length === 0) {
            selector.disabled = true;
            selector.innerHTML = '<option value="">No hay ítems registrados</option>';
            return;
        }

        // Llenar selector con ítems
        items.forEach(item => {
            const option = document.createElement('option');
            option.value = item.id;
            option.textContent = `${item.productoServicio || 'Sin nombre'} - ${item.unidades || '-'}`;
            option.setAttribute('data-item', JSON.stringify(item));
            selector.appendChild(option);
        });

        // Guardar datos para uso posterior
        this.items = items;
        this.cotizacionesByItem = cotizacionesByItem;

        // Adjuntar listener al selector
        selector.addEventListener('change', (e) => {
            const itemId = e.target.value;
            if (itemId) {
                const selectedOption = e.target.querySelector(`option[value="${itemId}"]`);
                const itemData = selectedOption ? JSON.parse(selectedOption.getAttribute('data-item')) : null;
                this._showItemForm(itemId, itemData);
                this._showItemCotizaciones(itemId);
            } else {
                this._hideItemForm();
                this._hideItemCotizaciones();
            }
        });
    }

    /**
     * Muestra el formulario para el ítem seleccionado
     * @param {string} itemId - ID del ítem
     * @param {Object} itemData - Datos del ítem
     * @private
     */
    _showItemForm(itemId, itemData) {
        const formContainer = document.getElementById('f4CotizacionFormContainer');
        const itemInfo = document.getElementById('f4ItemInfo');
        const itemNombre = document.getElementById('f4ItemNombre');
        const itemUnidad = document.getElementById('f4ItemUnidad');
        const form = document.getElementById('f4CotizacionForm');

        if (formContainer) {
            formContainer.style.display = 'block';
        }

        if (itemData) {
            if (itemNombre) itemNombre.textContent = itemData.productoServicio || '-';
            if (itemUnidad) itemUnidad.textContent = itemData.unidades || '-';
        }

        // Guardar itemId en el formulario para referencia
        if (form) {
            form.setAttribute('data-item-id', itemId);
        }
    }

    /**
     * Oculta el formulario
     * @private
     */
    _hideItemForm() {
        const formContainer = document.getElementById('f4CotizacionFormContainer');
        const form = document.getElementById('f4CotizacionForm');
        
        if (formContainer) {
            formContainer.style.display = 'none';
        }

        if (form) {
            form.reset();
            form.classList.remove('was-validated');
            form.removeAttribute('data-item-id');
        }
    }

    /**
     * Muestra las cotizaciones del ítem seleccionado
     * @param {string} itemId - ID del ítem
     * @private
     */
    _showItemCotizaciones(itemId) {
        const container = document.getElementById('f4CotizacionesTableContainer');
        if (!container) return;

        const cotizaciones = this.cotizacionesByItem[itemId] || [];
        container.innerHTML = this._renderCotizacionesTable(cotizaciones);
    }

    /**
     * Oculta las cotizaciones
     * @private
     */
    _hideItemCotizaciones() {
        const container = document.getElementById('f4CotizacionesTableContainer');
        if (container) {
            container.innerHTML = `
                <div class="alert alert-info">
                    <i class="fas fa-info-circle me-2"></i>
                    Seleccione un ítem para ver sus cotizaciones.
                </div>
            `;
        }
    }


    /**
     * Renderiza la tabla de cotizaciones
     * @param {Array} cotizaciones - Array de cotizaciones
     * @returns {string} HTML de la tabla
     * @private
     */
    _renderCotizacionesTable(cotizaciones) {
        if (!cotizaciones || cotizaciones.length === 0) {
            return `
                <div class="alert alert-warning">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    No hay cotizaciones registradas para este ítem.
                </div>
            `;
        }

        let tableRows = '';
        cotizaciones.forEach((cot) => {
            tableRows += `
                <tr>
                    <td>${cot.proveedor || '-'}</td>
                    <td style="text-align: right;">${this.formatCurrency(cot.valorTotalCotizado || 0)}</td>
                    <td style="text-align: right;">${cot.tiempoEntregaDias || '-'}</td>
                    <td>${cot.condicionPago || '-'}</td>
                </tr>
            `;
        });

        return `
            <div class="table-responsive">
                <table class="table table-hover table-striped table-bordered">
                    <thead>
                        <tr>
                            <th style="text-align: center;">Proveedor</th>
                            <th style="text-align: center;">Valor total cotizado</th>
                            <th style="text-align: center;">Tiempo de entrega (días)</th>
                            <th style="text-align: center;">Condición de pago</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tableRows}
                    </tbody>
                </table>
            </div>
        `;
    }

    /**
     * Adjunta event listeners al formulario de cotización
     * @private
     */
    _attachFormEventListeners() {
        const form = document.getElementById('f4CotizacionForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            e.stopPropagation();

            if (form.checkValidity()) {
                const itemId = form.getAttribute('data-item-id');
                
                if (!itemId) {
                    this.showError('Por favor seleccione un ítem');
                    return;
                }

                if (this.eventManager && typeof this.eventManager.emit === 'function') {
                    this.eventManager.emit('f4:form:submit', {
                        itemId: itemId,
                        formData: this._getFormData(form)
                    });
                }
            } else {
                form.classList.add('was-validated');
            }
        });
    }

    /**
     * Obtiene los datos del formulario
     * @param {HTMLFormElement} form - Elemento del formulario
     * @returns {Object} Datos del formulario
     * @private
     */
    _getFormData(form) {
        const formData = new FormData(form);
        return {
            proveedor: formData.get('proveedor') || '',
            valorTotalCotizado: formData.get('valorTotalCotizado') || '',
            tiempoEntregaDias: formData.get('tiempoEntregaDias') || '',
            condicionPago: formData.get('condicionPago') || ''
        };
    }

    /**
     * Actualiza la tabla de cotizaciones del ítem seleccionado
     * @param {string} itemId - ID del ítem
     * @param {Array} cotizaciones - Array de cotizaciones
     */
    updateItemCotizaciones(itemId, cotizaciones) {
        const selector = document.getElementById('f4ItemSelector');
        const currentItemId = selector ? selector.value : null;

        // Solo actualizar si es el ítem actualmente seleccionado
        if (currentItemId === itemId) {
            const tableContainer = document.getElementById('f4CotizacionesTableContainer');
            if (tableContainer) {
                tableContainer.innerHTML = this._renderCotizacionesTable(cotizaciones);
            }

            // Actualizar cotizacionesByItem
            if (this.cotizacionesByItem) {
                this.cotizacionesByItem[itemId] = cotizaciones;
            }

            // Limpiar formulario pero mantener el ítem seleccionado
            const form = document.getElementById('f4CotizacionForm');
            if (form && form.getAttribute('data-item-id') === itemId) {
                form.reset();
                form.classList.remove('was-validated');
                // No limpiar el selector, mantenerlo seleccionado para repetir el proceso
            }
        }
    }

    /**
     * Limpia el formulario y mantiene el ítem seleccionado
     */
    clearForm() {
        const form = document.getElementById('f4CotizacionForm');
        if (form) {
            form.reset();
            form.classList.remove('was-validated');
            // El selector se mantiene con el ítem seleccionado
        }
    }

    /**
     * Formatea un número como moneda colombiana
     * @param {number|string} value - Valor a formatear
     * @returns {string} Valor formateado
     */
    formatCurrency(value) {
        if (!value && value !== 0) return '-';
        const num = typeof value === 'string' ? parseFloat(value) : value;
        if (isNaN(num)) return '-';
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(num);
    }

    /**
     * Formatea una fecha ISO
     * @param {string} dateString - Fecha en formato ISO
     * @returns {string} Fecha formateada
     */
    formatDate(dateString) {
        if (!dateString) return '-';
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('es-CO', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            });
        } catch (error) {
            return '-';
        }
    }

    /**
     * Adjunta event listeners generales
     */
    attachEventListeners() {
        // Adjuntar listener al formulario principal
        this._attachFormEventListeners();
    }
}

window.FormatoF4View = FormatoF4View;

