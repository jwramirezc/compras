/**
 * FormatoF6View - Vista para Orden de Compra (F6)
 */
class FormatoF6View extends BaseView {
    constructor(containerId) {
        super(containerId);
        if (window.EventManager) {
            this.eventManager = new window.EventManager();
        }
        this.items = [];
    }

    /**
     * Obtiene el template de la vista
     * @returns {string} HTML de la vista
     */
    getTemplate() {
        return `
            <div class="row g-4">
                <!-- Columna Izquierda: Vista Previa -->
                <div class="col-md-6">
                    <div class="card shadow-sm h-100">
                        <div class="card-header bg-secondary text-white">
                            <h5 class="mb-0">
                                <i class="fas fa-eye me-2"></i>Vista Previa del Formulario Diligenciado
                            </h5>
                        </div>
                        <div class="card-body" id="f6Preview" style="background-color: #ffffff;">
                            <div class="alert alert-info" id="f6PreviewAlert">
                                <i class="fas fa-info-circle me-2"></i>
                                Complete el formulario a la derecha para ver la vista previa aquí.
                            </div>
                            
                            <div id="f6PreviewContent" style="display: none !important;">
                                <!-- Vista Previa del F6 -->
                                <div class="form-preview-container" style="font-family: Arial, sans-serif; font-size: 11pt;">
                                    <div class="text-center mb-4">
                                        <h4 class="fw-bold">ORDEN DE COMPRA</h4>
                                    </div>

                                    <div class="row mb-3">
                                        <div class="col-md-6">
                                            <div class="mb-2">
                                                <strong>PROVEEDOR:</strong>
                                                <span id="previewProveedor" class="ms-2">-</span>
                                            </div>
                                            <div class="mb-2">
                                                <strong>NIT:</strong>
                                                <span id="previewNit" class="ms-2">-</span>
                                            </div>
                                            <div class="mb-2">
                                                <strong>DIRECCIÓN:</strong>
                                                <span id="previewDireccion" class="ms-2">-</span>
                                            </div>
                                            <div class="mb-2">
                                                <strong>CONTACTO:</strong>
                                                <span id="previewContacto" class="ms-2">-</span>
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <div class="mb-2">
                                                <strong>FECHA DE ORDEN:</strong>
                                                <span id="previewFechaOrden" class="ms-2">-</span>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Tabla de Ítems en Vista Previa -->
                                    <div class="mt-4">
                                        <h6 class="mb-3">Ítems de la Orden</h6>
                                        <div class="table-responsive">
                                            <table class="table table-hover table-striped table-bordered" id="previewItemsTable">
                                                <thead>
                                                    <tr>
                                                        <th style="text-align: center;">Bien o Servicio</th>
                                                        <th style="text-align: center;">Descripción</th>
                                                        <th style="text-align: center;">Cantidad</th>
                                                        <th style="text-align: center;">Valor Unitario</th>
                                                        <th style="text-align: center;">Valor Total</th>
                                                    </tr>
                                                </thead>
                                                <tbody id="previewItemsTableBody">
                                                    <tr>
                                                        <td colspan="5" class="text-center text-muted">
                                                            No hay ítems registrados
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Columna Derecha: Formulario -->
                <div class="col-md-6">
                    <div class="card shadow-sm h-100">
                        <div class="card-header bg-secondary text-white">
                            <h5 class="mb-0">
                                <i class="fas fa-shopping-cart me-2"></i>Orden de Compra (F6)
                            </h5>
                        </div>
                        <div class="card-body">
                            <form id="f6Form" novalidate>
                                <div class="row g-3">
                                    <!-- Proveedor -->
                                    <div class="col-12">
                                        <label for="f6Proveedor" class="form-label">
                                            Datos del Proveedor <span class="text-danger">*</span>
                                        </label>
                                        <select class="form-select" id="f6Proveedor" name="proveedor" required>
                                            <option value="">Seleccione un proveedor...</option>
                                        </select>
                                        <div class="invalid-feedback"></div>
                                    </div>

                                    <!-- NIT -->
                                    <div class="col-12">
                                        <label for="f6Nit" class="form-label">NIT</label>
                                        <input type="text" class="form-control" id="f6Nit" name="nit">
                                    </div>

                                    <!-- Dirección -->
                                    <div class="col-12">
                                        <label for="f6Direccion" class="form-label">Dirección</label>
                                        <textarea class="form-control" id="f6Direccion" name="direccion" rows="2"></textarea>
                                    </div>

                                    <!-- Contacto -->
                                    <div class="col-12">
                                        <label for="f6Contacto" class="form-label">Contacto</label>
                                        <input type="text" class="form-control" id="f6Contacto" name="contacto">
                                    </div>

                                    <!-- Fecha de Orden -->
                                    <div class="col-12">
                                        <label for="f6FechaOrden" class="form-label">
                                            Fecha de Orden <span class="text-danger">*</span>
                                        </label>
                                        <input type="date" class="form-control" id="f6FechaOrden" name="fechaOrden" required>
                                        <div class="invalid-feedback"></div>
                                    </div>

                                    <!-- Botones -->
                                    <div class="col-12">
                                        <div class="btn-toolbar gap-2">
                                            <button type="button" class="btn btn-primary" id="f6SaveBtn">
                                                <i class="fas fa-save me-2"></i>Guardar
                                            </button>
                                            <button type="button" class="btn btn-success" id="f6AddItemBtn">
                                                <i class="fas fa-plus-circle me-2"></i>Agregar Ítem (I7)
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </form>

                            <!-- Tabla de Ítems I7 -->
                            <div class="mt-4">
                                <h6 class="mb-3">Ítems de la Orden (I7)</h6>
                                <div class="table-responsive">
                                    <table class="table table-hover table-striped table-bordered" id="f6ItemsTable">
                                        <thead>
                                            <tr>
                                                <th style="text-align: center;">Bien o Servicio</th>
                                                <th style="text-align: center;">Descripción</th>
                                                <th style="text-align: center;">Cantidad</th>
                                                <th style="text-align: center;">Valor Unitario</th>
                                                <th style="text-align: center;">Valor Total</th>
                                            </tr>
                                        </thead>
                                        <tbody id="f6ItemsTableBody">
                                            <tr>
                                                <td colspan="5" class="text-center text-muted">
                                                    No hay ítems registrados
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Pobla el selector de proveedores con proveedores únicos de F4
     * @param {Array} proveedores - Array de objetos con proveedor
     */
    populateProveedores(proveedores) {
        const select = document.getElementById('f6Proveedor');
        if (!select) return;

        // Limpiar opciones existentes (excepto la primera)
        while (select.options.length > 1) {
            select.remove(1);
        }

        // Agregar proveedores únicos
        const proveedoresUnicos = [...new Set(proveedores.map(p => p.proveedor).filter(Boolean))];
        proveedoresUnicos.forEach(proveedor => {
            const option = document.createElement('option');
            option.value = proveedor;
            option.textContent = proveedor;
            select.appendChild(option);
        });
    }

    /**
     * Carga datos del proveedor seleccionado
     * @param {Object} proveedorData - Datos del proveedor
     */
    loadProveedorData(proveedorData) {
        if (proveedorData) {
            const nitInput = document.getElementById('f6Nit');
            const direccionInput = document.getElementById('f6Direccion');
            const contactoInput = document.getElementById('f6Contacto');

            if (nitInput) nitInput.value = proveedorData.nit || '';
            if (direccionInput) direccionInput.value = proveedorData.direccion || '';
            if (contactoInput) contactoInput.value = proveedorData.contacto || '';
        }
    }

    /**
     * Actualiza la vista previa
     * @param {Object} data - Datos del formulario
     * @param {boolean} forceShow - Forzar mostrar la vista previa
     */
    updatePreview(data, forceShow = false) {
        const previewAlert = document.getElementById('f6PreviewAlert');
        const previewContent = document.getElementById('f6PreviewContent');

        if (!previewAlert || !previewContent) return;

        const getFieldValue = (fieldId) => {
            const field = document.getElementById(fieldId);
            if (field) {
                if (field.tagName === 'SELECT') {
                    return field.options[field.selectedIndex]?.text || field.value || '';
                }
                return field.value || '';
            }
            return data[fieldId] || '';
        };

        // Actualizar campos en la vista previa
        const proveedor = getFieldValue('f6Proveedor');
        const nit = getFieldValue('f6Nit');
        const direccion = getFieldValue('f6Direccion');
        const contacto = getFieldValue('f6Contacto');
        const fechaOrden = getFieldValue('f6FechaOrden');

        // Actualizar DOM
        const previewProveedor = document.getElementById('previewProveedor');
        const previewNit = document.getElementById('previewNit');
        const previewDireccion = document.getElementById('previewDireccion');
        const previewContacto = document.getElementById('previewContacto');
        const previewFechaOrden = document.getElementById('previewFechaOrden');

        if (previewProveedor) previewProveedor.textContent = proveedor || '-';
        if (previewNit) previewNit.textContent = nit || '-';
        if (previewDireccion) previewDireccion.textContent = direccion || '-';
        if (previewContacto) previewContacto.textContent = contacto || '-';
        if (previewFechaOrden) {
            previewFechaOrden.textContent = fechaOrden ? this.formatDate(fechaOrden) : '-';
        }

        // Verificar si hay datos reales
        const hasRealData = proveedor || nit || direccion || contacto || fechaOrden;

        if (forceShow || hasRealData) {
            previewAlert.style.display = 'none';
            previewContent.setAttribute('style', 'display: block !important;');
        } else {
            previewAlert.style.display = 'block';
            previewContent.setAttribute('style', 'display: none !important;');
        }
    }

    /**
     * Pobla el formulario con datos
     * @param {Object} data - Datos del F6
     */
    populateForm(data) {
        if (!data) return;

        const proveedorSelect = document.getElementById('f6Proveedor');
        const nitInput = document.getElementById('f6Nit');
        const direccionInput = document.getElementById('f6Direccion');
        const contactoInput = document.getElementById('f6Contacto');
        const fechaOrdenInput = document.getElementById('f6FechaOrden');

        if (proveedorSelect && data.proveedor) {
            proveedorSelect.value = data.proveedor;
        }
        if (nitInput) nitInput.value = data.nit || '';
        if (direccionInput) direccionInput.value = data.direccion || '';
        if (contactoInput) contactoInput.value = data.contacto || '';
        if (fechaOrdenInput) fechaOrdenInput.value = data.fechaOrden || '';
    }

    /**
     * Obtiene los datos del formulario
     * @returns {Object} Datos del formulario
     */
    getFormData() {
        const form = document.getElementById('f6Form');
        if (!form) return {};

        const formData = new FormData(form);
        const data = {};

        for (const [key, value] of formData.entries()) {
            data[key] = value;
        }

        return data;
    }

    /**
     * Resetea el formulario
     */
    resetForm() {
        const form = document.getElementById('f6Form');
        if (form) {
            form.reset();
            form.classList.remove('was-validated');
        }

        const previewAlert = document.getElementById('f6PreviewAlert');
        const previewContent = document.getElementById('f6PreviewContent');
        if (previewAlert) previewAlert.style.display = 'block';
        if (previewContent) previewContent.setAttribute('style', 'display: none !important;');

        // Limpiar tabla de ítems
        this.setItems([]);
    }

    /**
     * Actualiza la tabla de ítems I7
     * @param {Array} items - Array de ítems I7
     */
    setItems(items) {
        this.items = items || [];
        this._renderItemsTable();
        this._renderPreviewItemsTable();
    }

    /**
     * Renderiza la tabla de ítems en el formulario
     * @private
     */
    _renderItemsTable() {
        const tbody = document.getElementById('f6ItemsTableBody');
        if (!tbody) return;

        if (!this.items || this.items.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center text-muted">
                        No hay ítems registrados
                    </td>
                </tr>
            `;
            return;
        }

        let html = '';
        this.items.forEach(item => {
            html += `
                <tr>
                    <td>${item.bienServicio || '-'}</td>
                    <td>${item.descripcion || '-'}</td>
                    <td style="text-align: right;">${item.cantidad || 0}</td>
                    <td style="text-align: right;">${this.formatCurrency(item.valorUnitario || 0)}</td>
                    <td style="text-align: right;">${this.formatCurrency(item.valorTotal || 0)}</td>
                </tr>
            `;
        });

        tbody.innerHTML = html;
    }

    /**
     * Renderiza la tabla de ítems en la vista previa
     * @private
     */
    _renderPreviewItemsTable() {
        const tbody = document.getElementById('previewItemsTableBody');
        if (!tbody) return;

        if (!this.items || this.items.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center text-muted">
                        No hay ítems registrados
                    </td>
                </tr>
            `;
            return;
        }

        let html = '';
        this.items.forEach(item => {
            html += `
                <tr>
                    <td>${item.bienServicio || '-'}</td>
                    <td>${item.descripcion || '-'}</td>
                    <td style="text-align: right;">${item.cantidad || 0}</td>
                    <td style="text-align: right;">${this.formatCurrency(item.valorUnitario || 0)}</td>
                    <td style="text-align: right;">${this.formatCurrency(item.valorTotal || 0)}</td>
                </tr>
            `;
        });

        tbody.innerHTML = html;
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
            minimumFractionDigits: 0,
        }).format(num);
    }

    /**
     * Formatea una fecha ISO
     * @param {string} dateString - Fecha en formato ISO o YYYY-MM-DD
     * @returns {string} Fecha formateada
     */
    formatDate(dateString) {
        if (!dateString) return '-';
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('es-CO', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
            });
        } catch (error) {
            return '-';
        }
    }

    /**
     * Muestra un mensaje de éxito
     * @param {string} message - Mensaje a mostrar
     */
    showSuccess(message) {
        console.log('✅ ' + message);
    }

    /**
     * Muestra un mensaje de error
     * @param {string} message - Mensaje a mostrar
     */
    showError(message) {
        console.error('❌ ' + message);
    }

    /**
     * Adjunta event listeners
     */
    attachEventListeners() {
        // Listener para cargar datos del proveedor al seleccionarlo
        const proveedorSelect = document.getElementById('f6Proveedor');
        if (proveedorSelect) {
            proveedorSelect.addEventListener('change', (e) => {
                const proveedor = e.target.value;
                if (this.onProveedorChange) {
                    this.onProveedorChange(proveedor);
                }
            });
        }
    }
}

window.FormatoF6View = FormatoF6View;

