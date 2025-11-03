/**
 * FormatoF1View - Vista para Solicitud de Compra (F1)
 */
class FormatoF1View extends BaseView {
    constructor(containerId) {
        super(containerId);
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
                        <div class="card-body" id="f1Preview" style="background-color: #ffffff;">
                            <div class="alert alert-info" id="previewAlert">
                                <i class="fas fa-info-circle me-2"></i>
                                Complete el formulario a la derecha para ver la vista previa aquí.
                            </div>
                            
                            <div id="f1PreviewContent" style="display: none;">
                                <!-- Formato de Solicitud Estructurado -->
                                <div class="form-preview-container" style="font-family: Arial, sans-serif; font-size: 11pt;">
                                    <!-- Encabezado -->
                                    <div class="text-center mb-4 pb-3 border-bottom">
                                        <h4 class="mb-1" style="font-weight: bold; letter-spacing: 1px;">SOLICITUD DE COMPRA - F1</h4>
                                    </div>

                                    <!-- Sección Superior: Dos Columnas -->
                                    <div class="row mb-3">
                                        <!-- Columna Izquierda -->
                                        <div class="col-md-6">
                                            <div class="preview-field mb-3 pb-2 border-bottom" style="border-style: dashed !important; border-color: #dee2e6 !important;">
                                                <div class="d-flex justify-content-between align-items-center">
                                                    <strong style="font-size: 10pt;">NOMBRE DEL SOLICITANTE:</strong>
                                                    <div id="previewNombreSolicitante" class="preview-value" style="color: #6c757d; font-weight: 500; min-width: 60%; text-align: right;">-</div>
                                                </div>
                                            </div>
                                            <div class="preview-field mb-3 pb-2 border-bottom" style="border-style: dashed !important; border-color: #dee2e6 !important;">
                                                <div class="d-flex justify-content-between align-items-center">
                                                    <strong style="font-size: 10pt;">ÁREA DE LA SOLICITUD:</strong>
                                                    <div id="previewAreaSolicitud" class="preview-value" style="color: #6c757d; font-weight: 500; min-width: 60%; text-align: right;">-</div>
                                                </div>
                                            </div>
                                        </div>

                                        <!-- Columna Derecha -->
                                        <div class="col-md-6">
                                            <div class="preview-field mb-3 pb-2 border-bottom" style="border-style: dashed !important; border-color: #dee2e6 !important;">
                                                <div class="d-flex justify-content-between align-items-center">
                                                    <strong style="font-size: 10pt;">FECHA DE LA SOLICITUD:</strong>
                                                    <div id="previewFechaSolicitud" class="preview-value" style="color: #6c757d; font-weight: 500; min-width: 60%; text-align: right;">-</div>
                                                </div>
                                            </div>
                                            <div class="preview-field mb-3 pb-2 border-bottom" style="border-style: dashed !important; border-color: #dee2e6 !important;">
                                                <div class="d-flex justify-content-between align-items-center">
                                                    <strong style="font-size: 10pt;">RADICADO:</strong>
                                                    <div id="previewRadicado" class="preview-value" style="color: #6c757d; font-weight: 500; min-width: 60%; text-align: right;">-</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Sección Media: Información de Producto y Compra -->
                                    <div class="row mb-3">
                                        <div class="col-12">
                                            <div class="preview-field mb-2 pb-2 border-bottom" style="border-style: dashed !important; border-color: #dee2e6 !important;">
                                                <div class="d-flex justify-content-between align-items-center">
                                                    <strong style="font-size: 10pt;">TIPO DE PRODUCTO:</strong>
                                                    <div id="previewTipoProducto" class="preview-value" style="color: #6c757d; font-weight: 500; min-width: 60%; text-align: right;">-</div>
                                                </div>
                                            </div>
                                            <div class="preview-field mb-2 pb-2 border-bottom" style="border-style: dashed !important; border-color: #dee2e6 !important;">
                                                <div class="d-flex justify-content-between align-items-center">
                                                    <strong style="font-size: 10pt;">TIPO DE COMPRA:</strong>
                                                    <div id="previewTipoCompra" class="preview-value" style="color: #6c757d; font-weight: 500; min-width: 60%; text-align: right;">-</div>
                                                </div>
                                            </div>
                                            <div class="preview-field mb-2 pb-2 border-bottom" id="previewTipoCompraOtroContainer" style="display: none; border-style: dashed !important; border-color: #dee2e6 !important;">
                                                <div class="d-flex justify-content-between align-items-center">
                                                    <strong style="font-size: 10pt;">OTRO ¿CUÁL?:</strong>
                                                    <div id="previewTipoCompraOtro" class="preview-value" style="color: #6c757d; font-weight: 500; min-width: 60%; text-align: right;">-</div>
                                                </div>
                                            </div>
                                            <div class="preview-field mb-2 pb-2 border-bottom" style="border-style: dashed !important; border-color: #dee2e6 !important;">
                                                <div class="d-flex justify-content-between align-items-center">
                                                    <strong style="font-size: 10pt;">PRESUPUESTO COMPRA:</strong>
                                                    <div id="previewPresupuestoCompra" class="preview-value" style="color: #6c757d; font-weight: 500; min-width: 60%; text-align: right;">-</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Sección Estado -->
                                    <div class="row mb-3">
                                        <div class="col-12">
                                            <div class="preview-field mb-2 pb-2 border-bottom" style="border-style: dashed !important; border-color: #dee2e6 !important;">
                                                <div class="d-flex justify-content-between align-items-center">
                                                    <strong style="font-size: 10pt;">ESTADO DE LA SOLICITUD:</strong>
                                                    <div id="previewEstado" class="preview-value" style="color: #6c757d; font-weight: 500; min-width: 60%; text-align: right;">-</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Tabla de Productos I2 -->
                                    <div class="row mb-3">
                                        <div class="col-12">
                                            <div class="border p-2" style="background-color: #f8f9fa;">
                                                <h6 class="mb-2" style="font-weight: bold; font-size: 10pt;">PRODUCTOS I2</h6>
                                                <table class="table table-sm table-bordered mb-0" id="previewItemsTable" style="font-size: 9pt;">
                                                    <thead style="background-color: #e9ecef;">
                                                        <tr>
                                                            <th style="width: 20%;">PRODUCTO/SERVICIO</th>
                                                            <th style="width: 20%;">ESPECIFICACIONES</th>
                                                            <th style="width: 15%;">UNIDADES</th>
                                                            <th style="width: 20%;">OBSERVACIONES</th>
                                                            <th style="width: 15%;">ADJUNTOS</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody id="previewItemsTableBody">
                                                        <tr>
                                                            <td colspan="5" class="text-center text-muted" style="padding: 20px;">
                                                                No hay ítems registrados
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Observaciones Adicionales -->
                                    <div class="row mb-3" id="previewObservacionesContainer" style="display: none;">
                                        <div class="col-12">
                                            <div class="preview-field pb-2 border-bottom" style="border-style: dashed !important; border-color: #dee2e6 !important;">
                                                <div>
                                                    <strong style="font-size: 10pt;">OBSERVACIONES ADICIONALES:</strong>
                                                    <div id="previewObservacionesAdicionales" class="preview-value mt-1" style="color: #6c757d; font-weight: 500; min-height: 40px; padding: 8px; background-color: #f8f9fa; border-radius: 4px;">-</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Sección de Firma -->
                                    <div class="row mt-4 pt-3 border-top">
                                        <div class="col-12">
                                            <div class="text-center p-4" style="background-color: #f8f9fa; border: 1px dashed #dee2e6; min-height: 120px;">
                                                <strong style="font-size: 10pt;">Firma de los Miembros de la ruta de aprobación</strong>
                                                <div class="mt-3" style="min-height: 80px;">
                                                    <!-- Área para firmas -->
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Columna Derecha: Formulario -->
                <div class="col-md-6">
                    <div class="card shadow-sm">
                        <div class="card-header bg-secondary text-white">
                            <h4 class="mb-0">
                                <i class="fas fa-file-lines me-2"></i>Formulario F1 - Solicitud de Compra
                            </h4>
                        </div>
                        <div class="card-body">
                            <form id="formatoF1Form" novalidate>
                                <div class="mb-3">
                                    <label for="f1Radicado" class="form-label">Radicado</label>
                                    <input type="text" class="form-control" id="f1Radicado" 
                                           name="radicado" readonly>
                                </div>

                                <div class="mb-3">
                                    <label for="f1NombreSolicitante" class="form-label">
                                        Nombre del solicitante <span class="text-danger">*</span>
                                    </label>
                                    <input type="text" class="form-control" id="f1NombreSolicitante" 
                                           name="nombreSolicitante" required>
                                    <div class="invalid-feedback"></div>
                                </div>

                                <div class="mb-3">
                                    <label for="f1FechaSolicitud" class="form-label">
                                        Fecha de solicitud <span class="text-danger">*</span>
                                    </label>
                                    <input type="datetime-local" class="form-control" id="f1FechaSolicitud" 
                                           name="fechaSolicitud" required>
                                    <div class="invalid-feedback"></div>
                                </div>

                                <div class="mb-3">
                                    <label for="f1AreaSolicitud" class="form-label">
                                        Área de solicitud <span class="text-danger">*</span>
                                    </label>
                                    <select class="form-select" id="f1AreaSolicitud" name="areaSolicitud" required>
                                        <option value="">Seleccione...</option>
                                        <option value="Administración">Administración</option>
                                        <option value="Recursos Humanos">Recursos Humanos</option>
                                        <option value="Contabilidad">Contabilidad</option>
                                        <option value="Compras">Compras</option>
                                        <option value="Almacén">Almacén</option>
                                        <option value="Mantenimiento">Mantenimiento</option>
                                        <option value="Tecnología">Tecnología</option>
                                        <option value="Operaciones">Operaciones</option>
                                        <option value="Otra">Otra</option>
                                    </select>
                                    <div class="invalid-feedback"></div>
                                </div>

                                <div class="mb-3">
                                    <label for="f1PresupuestoCompra" class="form-label">
                                        Presupuesto de compra <span class="text-danger">*</span>
                                    </label>
                                    <input type="text" class="form-control" id="f1PresupuestoCompra" 
                                           name="presupuestoCompra" required>
                                    <div class="invalid-feedback"></div>
                                </div>

                                <div class="mb-3">
                                    <label for="f1TipoProducto" class="form-label">
                                        Tipo de producto <span class="text-danger">*</span>
                                    </label>
                                    <select class="form-select" id="f1TipoProducto" name="tipoProducto" required>
                                        <option value="">Seleccione...</option>
                                        <option value="Acarreos">Acarreos</option>
                                        <option value="Aseo y cafetería">Aseo y cafetería</option>
                                        <option value="Papelería">Papelería</option>
                                        <option value="Mantenimiento">Mantenimiento</option>
                                        <option value="Tecnología">Tecnología</option>
                                        <option value="Otros">Otros</option>
                                    </select>
                                    <div class="invalid-feedback"></div>
                                </div>

                                <div class="mb-3">
                                    <label for="f1TipoCompra" class="form-label">
                                        Tipo de compra <span class="text-danger">*</span>
                                    </label>
                                    <select class="form-select" id="f1TipoCompra" name="tipoCompra" required>
                                        <option value="">Seleccione...</option>
                                        <option value="Servicio">Servicio</option>
                                        <option value="Insumo">Insumo</option>
                                        <option value="Contrato">Contrato</option>
                                        <option value="Otro">Otro</option>
                                    </select>
                                    <div class="invalid-feedback"></div>
                                </div>

                                <div class="mb-3" id="f1TipoCompraOtroContainer" style="display: none;">
                                    <label for="f1TipoCompraOtro" class="form-label">
                                        Otro, ¿cuál? <span class="text-danger">*</span>
                                    </label>
                                    <input type="text" class="form-control" id="f1TipoCompraOtro" 
                                           name="tipoCompraOtro">
                                    <div class="invalid-feedback"></div>
                                </div>

                                <div class="mb-3">
                                    <label for="f1Estado" class="form-label">Estado</label>
                                    <select class="form-select" id="f1Estado" name="estado" readonly disabled>
                                        <option value="Solicitada">Solicitada</option>
                                        <option value="Aprobada">Aprobada</option>
                                        <option value="Rechazada">Rechazada</option>
                                        <option value="En revisión">En revisión</option>
                                    </select>
                                </div>

                                <div class="mb-3">
                                    <label for="f1ObservacionesAdicionales" class="form-label">Observaciones adicionales</label>
                                    <textarea class="form-control" id="f1ObservacionesAdicionales" 
                                              name="observacionesAdicionales" rows="3"></textarea>
                                </div>

                                <div class="btn-toolbar gap-2" role="toolbar">
                                    <button type="button" class="btn btn-secondary" id="f1SaveBtn">
                                        <i class="fas fa-save me-2"></i>Guardar
                                    </button>
                                    <button type="button" class="btn btn-secondary" id="f1AddItemBtn">
                                        <i class="fas fa-plus me-2"></i>Agregar Ítem
                                    </button>
                                    <button type="button" class="btn btn-outline-secondary" id="f1ResetBtn">
                                        <i class="fas fa-redo me-2"></i>Nuevo
                                    </button>
                                </div>
                            </form>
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
        // Listener para mostrar/ocultar campo "Otro" según tipo de compra
        const tipoCompra = document.getElementById('f1TipoCompra');
        const otroContainer = document.getElementById('f1TipoCompraOtroContainer');
        
        if (tipoCompra && otroContainer) {
            tipoCompra.addEventListener('change', (e) => {
                if (e.target.value === 'Otro') {
                    otroContainer.style.display = 'block';
                    document.getElementById('f1TipoCompraOtro').required = true;
                } else {
                    otroContainer.style.display = 'none';
                    document.getElementById('f1TipoCompraOtro').required = false;
                    document.getElementById('f1TipoCompraOtro').value = '';
                }
                this.updatePreview();
            });
        }

        // Formatear presupuesto cuando pierde el foco
        const presupuesto = document.getElementById('f1PresupuestoCompra');
        if (presupuesto) {
            presupuesto.addEventListener('blur', (e) => {
                const value = e.target.value;
                const numeric = this._parseCurrency(value);
                if (!isNaN(numeric) && numeric > 0) {
                    e.target.value = this.formatCurrency(numeric);
                }
                this.updatePreview();
            });
        }

        // Actualizar vista previa en tiempo real
        const form = document.getElementById('formatoF1Form');
        if (form) {
            const inputs = form.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.addEventListener('input', () => this.updatePreview());
                input.addEventListener('change', () => this.updatePreview());
            });
        }
    }

    /**
     * Actualiza la vista previa con los datos del formulario
     */
    updatePreview() {
        const form = document.getElementById('formatoF1Form');
        if (!form) return;

        const formData = new FormData(form);
        const previewContent = document.getElementById('f1PreviewContent');
        const alertInfo = previewContent?.previousElementSibling;

        // Verificar si hay datos para mostrar
        let hasData = false;
        
        // Actualizar campos de vista previa
        const fields = {
            'radicado': 'previewRadicado',
            'nombreSolicitante': 'previewNombreSolicitante',
            'fechaSolicitud': 'previewFechaSolicitud',
            'areaSolicitud': 'previewAreaSolicitud',
            'presupuestoCompra': 'previewPresupuestoCompra',
            'tipoProducto': 'previewTipoProducto',
            'tipoCompra': 'previewTipoCompra',
            'tipoCompraOtro': 'previewTipoCompraOtro',
            'estado': 'previewEstado',
            'observacionesAdicionales': 'previewObservacionesAdicionales'
        };

        for (const [fieldName, previewId] of Object.entries(fields)) {
            const value = formData.get(fieldName) || '';
            const previewEl = document.getElementById(previewId);
            
            if (previewEl) {
                if (fieldName === 'fechaSolicitud' && value) {
                    const date = new Date(value);
                    previewEl.textContent = this.formatDate(date.toISOString());
                } else if (fieldName === 'presupuestoCompra' && value) {
                    const numeric = this._parseCurrency(value);
                    previewEl.textContent = this.formatCurrency(numeric);
                } else if (fieldName === 'estado' && value) {
                    previewEl.textContent = value;
                    previewEl.style.color = '#6c757d';
                    previewEl.style.fontWeight = '500';
                } else if (fieldName === 'observacionesAdicionales' && value) {
                    previewEl.textContent = value || '-';
                    previewEl.style.whiteSpace = 'pre-wrap';
                } else {
                    previewEl.textContent = value || '-';
                }

                if (value && value.trim()) {
                    hasData = true;
                }
            }
        }

        // Manejar campo "Otro" en vista previa
        const tipoCompra = formData.get('tipoCompra');
        const previewOtroContainer = document.getElementById('previewTipoCompraOtroContainer');
        if (previewOtroContainer) {
            if (tipoCompra === 'Otro') {
                previewOtroContainer.style.display = 'block';
            } else {
                previewOtroContainer.style.display = 'none';
            }
        }

        // Mostrar/ocultar contenido según si hay datos
        if (previewContent) {
            if (hasData) {
                previewContent.style.display = 'block';
                const previewAlert = document.getElementById('previewAlert');
                if (previewAlert) {
                    previewAlert.style.display = 'none';
                }
            } else {
                previewContent.style.display = 'none';
                const previewAlert = document.getElementById('previewAlert');
                if (previewAlert) {
                    previewAlert.style.display = 'block';
                }
            }
        }

        // Mostrar/ocultar observaciones según si tiene contenido
        const observaciones = formData.get('observacionesAdicionales') || '';
        const observacionesContainer = document.getElementById('previewObservacionesContainer');
        if (observacionesContainer) {
            if (observaciones.trim()) {
                observacionesContainer.style.display = 'block';
            } else {
                observacionesContainer.style.display = 'none';
            }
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
     * @param {Object} data - Datos del F1
     */
    populateForm(data) {
        if (!data) return;

        const form = document.getElementById('formatoF1Form');
        if (!form) return;

        const fields = [
            'radicado', 'nombreSolicitante', 'areaSolicitud',
            'tipoProducto', 'tipoCompra', 'tipoCompraOtro',
            'estado', 'observacionesAdicionales'
        ];

        fields.forEach(field => {
            const input = form.querySelector(`[name="${field}"]`);
            if (input && data[field] !== undefined && data[field] !== null) {
                input.value = data[field];
            }
        });

        // Manejar fecha
        const fechaInput = form.querySelector('[name="fechaSolicitud"]');
        if (fechaInput && data.fechaSolicitud) {
            const date = new Date(data.fechaSolicitud);
            const localDateTime = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
                .toISOString()
                .slice(0, 16);
            fechaInput.value = localDateTime;
        }

        // Manejar presupuesto
        const presupuestoInput = form.querySelector('[name="presupuestoCompra"]');
        if (presupuestoInput && data.presupuestoCompra) {
            presupuestoInput.value = this.formatCurrency(data.presupuestoCompra);
        }

        // Manejar campo "Otro" para tipo de compra
        if (data.tipoCompra === 'Otro') {
            const otroContainer = document.getElementById('f1TipoCompraOtroContainer');
            if (otroContainer) {
                otroContainer.style.display = 'block';
            }
        }

        // Estado es readonly, pero mostrarlo visualmente
        const estadoSelect = form.querySelector('[name="estado"]');
        if (estadoSelect && data.estado) {
            estadoSelect.value = data.estado;
        }

        // Actualizar vista previa
        this.updatePreview();
    }

    /**
     * Obtiene los datos del formulario
     * @returns {Object|null} Datos del formulario o null si no es válido
     */
    getFormData() {
        const form = document.getElementById('formatoF1Form');
        if (!form || !this.validateForm(form)) {
            return null;
        }

        const formData = new FormData(form);
        const data = {};

        for (const [key, value] of formData.entries()) {
            data[key] = value.trim();
        }

        // Parsear valores numéricos y de moneda
        if (data.presupuestoCompra) {
            data.presupuestoCompra = this._parseCurrency(data.presupuestoCompra);
        }

        // Convertir fecha a ISO
        if (data.fechaSolicitud) {
            const date = new Date(data.fechaSolicitud);
            data.fechaSolicitud = date.toISOString();
        }

        // Limpiar campo "Otro" si no aplica
        if (data.tipoCompra !== 'Otro') {
            data.tipoCompraOtro = null;
        }

        return data;
    }

    /**
     * Resetea el formulario
     */
    resetForm() {
        const form = document.getElementById('formatoF1Form');
        if (form) {
            form.reset();
            form.classList.remove('was-validated');
            
            // Ocultar campo "Otro"
            const otroContainer = document.getElementById('f1TipoCompraOtroContainer');
            if (otroContainer) {
                otroContainer.style.display = 'none';
            }

            // Limpiar ítems
            this.setItems([]);
            
            // Limpiar vista previa
            this.updatePreview();
        }
    }

    /**
     * Establece los ítems a mostrar en la tabla
     * @param {Array} items - Array de ítems
     */
    setItems(items) {
        this.items = items || [];
        this._renderPreviewItemsTable();
    }

    /**
     * Renderiza la tabla de ítems en la vista previa
     * @private
     */
    _renderPreviewItemsTable() {
        const tbody = document.getElementById('previewItemsTableBody');
        const countBadge = document.getElementById('previewItemsCount');

        if (!tbody) return;

        if (this.items.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center text-muted" style="padding: 20px;">
                        No hay ítems registrados
                    </td>
                </tr>
            `;
            if (countBadge) countBadge.textContent = '0';
            return;
        }

        tbody.innerHTML = this.items.map((item) => {
            const unidad = item.unidadMedida === 'Otro' ? (item.unidadMedidaOtro || '') : (item.unidadMedida || '');
            const cantidadTexto = item.cantidad ? `${item.cantidad} ${unidad}` : '-';
            
            return `
                <tr style="font-size: 9pt;">
                    <td style="padding: 8px;">${item.productoServicio || '-'}</td>
                    <td style="padding: 8px;">${item.descripcionDetallada || '-'}</td>
                    <td style="padding: 8px; text-align: center;">${cantidadTexto}</td>
                    <td style="padding: 8px;">${item.observaciones || '-'}</td>
                    <td style="padding: 8px; text-align: center;">-</td>
                </tr>
            `;
        }).join('');

        if (countBadge) countBadge.textContent = this.items.length.toString();
    }
}

window.FormatoF1View = FormatoF1View;
