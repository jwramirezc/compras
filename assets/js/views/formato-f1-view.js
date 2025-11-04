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
                            
                            <div id="f1PreviewContent" style="display: none !important;">
                                <!-- Formato de Solicitud Estructurado -->
                                <div class="form-preview-container" style="font-family: Arial, sans-serif; font-size: 11pt;">
                                    <!-- Encabezado -->
                                    <div class="mb-4 pb-3 border-bottom">
                                        <h4 class="mb-0 text-center" style="font-weight: bold; letter-spacing: 1px;">SOLICITUD DE COMPRA - F1</h4>
                                    </div>

                                    <!-- Estado de la Solicitud -->
                                    <div class="row mb-3">
                                        <div class="col-12">
                                            <div class="d-flex justify-content-end align-items-center mb-3 pb-2 border-bottom" style="border-style: dashed !important; border-color: #dee2e6 !important;">
                                                <strong style="font-size: 10pt; margin-right: 10px;">Estado de la Solicitud:</strong>
                                                <span id="previewEstado" class="badge" style="font-size: 11pt; padding: 8px 16px;">Solicitado</span>
                                            </div>
                                        </div>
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
                                            <div class="preview-field mb-2 pb-2 border-bottom" style="border-style: dashed !important; border-color: #dee2e6 !important;">
                                                <div class="d-flex justify-content-between align-items-center">
                                                    <strong style="font-size: 10pt;">PRESUPUESTO COMPRA:</strong>
                                                    <div id="previewPresupuestoCompra" class="preview-value" style="color: #6c757d; font-weight: 500; min-width: 60%; text-align: right;">-</div>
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
                                <!-- Campo RADICADO - Oculto (se muestra solo en vista previa) -->
                                <div class="mb-3" style="display: none !important;">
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
                                        <!-- SERVICIO -->
                                        <optgroup label="--- Servicio ---">
                                            <option value="Acarreos">Acarreos</option>
                                            <option value="Viajes">Viajes</option>
                                            <option value="Mantenimiento servicios">Mantenimiento servicios</option>
                                            <option value="Mantenimiento vehículos">Mantenimiento vehículos</option>
                                        </optgroup>
                                        <!-- INSUMO -->
                                        <optgroup label="--- Insumo ---">
                                            <option value="Aseo y cafetería">Aseo y cafetería</option>
                                            <option value="Atención a empleados – Bienestar">Atención a empleados – Bienestar</option>
                                            <option value="Dulcería y licores">Dulcería y licores</option>
                                            <option value="Mantenimiento materiales">Mantenimiento materiales</option>
                                        </optgroup>
                                        <!-- COMPRA ELEMENTOS -->
                                        <optgroup label="--- Compra Elementos ---">
                                            <option value="Lucky puntos">Lucky puntos</option>
                                            <option value="Bonos Promocionales">Bonos Promocionales</option>
                                            <option value="Electromenores comercial">Electromenores comercial</option>
                                            <option value="Elementos de publicidad y mercadeo">Elementos de publicidad y mercadeo</option>
                                            <option value="Elementos de seguridad">Elementos de seguridad</option>
                                            <option value="Elementos SST">Elementos SST</option>
                                            <option value="Elementos tecnológicos">Elementos tecnológicos</option>
                                            <option value="Mantenimiento infraestructura">Mantenimiento infraestructura</option>
                                            <option value="Promocionales mercadeo">Promocionales mercadeo</option>
                                            <option value="Regalos GH">Regalos GH</option>
                                            <option value="Útiles y papelería">Útiles y papelería</option>
                                        </optgroup>
                                        <!-- COMPRA DOTACIÓN -->
                                        <optgroup label="--- Compra Dotación ---">
                                            <option value="Dotación: Compra dotación">Dotación: Compra dotación</option>
                                        </optgroup>
                                        <!-- COMPRA GENERAL -->
                                        <optgroup label="--- Compra General ---">
                                            <option value="Donación">Donación</option>
                                        </optgroup>
                                        <!-- ACTIVO FIJO -->
                                        <optgroup label="--- Activo Fijo ---">
                                            <option value="Elementos cómputo y electrónica">Elementos cómputo y electrónica</option>
                                            <option value="Mantenimiento maquinaria y equipo">Mantenimiento maquinaria y equipo</option>
                                        </optgroup>
                                    </select>
                                    <div class="invalid-feedback"></div>
                                </div>

                                <!-- Campo TIPO DE COMPRA - Oculto (se asigna automáticamente) -->
                                <div class="mb-3" style="display: none;">
                                    <label for="f1TipoCompra" class="form-label">
                                        Tipo de compra <span class="text-danger">*</span>
                                    </label>
                                    <select class="form-select" id="f1TipoCompra" name="tipoCompra" required>
                                        <option value="">Seleccione primero el tipo de producto</option>
                                        <option value="Servicio">Servicio</option>
                                        <option value="Insumo">Insumo</option>
                                        <option value="Compra Elementos">Compra Elementos</option>
                                        <option value="Compra Dotación">Compra Dotación</option>
                                        <option value="Compra General">Compra General</option>
                                        <option value="Activo Fijo">Activo Fijo</option>
                                    </select>
                                    <div class="invalid-feedback"></div>
                                </div>

                                <!-- Campo ESTADO - Oculto (se asigna automáticamente) -->
                                <div class="mb-3" style="display: none;">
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
        // Listener para asignar automáticamente el tipo de compra según el tipo de producto
        const tipoProducto = document.getElementById('f1TipoProducto');
        const tipoCompra = document.getElementById('f1TipoCompra');
        
        if (tipoProducto && tipoCompra) {
            tipoProducto.addEventListener('change', (e) => {
                const tipoProductoSeleccionado = e.target.value;
                
                if (tipoProductoSeleccionado) {
                    // Obtener el tipo de compra correspondiente desde el modelo
                    const model = new FormatoF1Model();
                    const tipoCompraAsignado = model.getTipoCompraByTipoProducto(tipoProductoSeleccionado);
                    
                    if (tipoCompraAsignado) {
                        // Habilitar temporalmente para asignar el valor
                        tipoCompra.disabled = false;
                        tipoCompra.value = tipoCompraAsignado;
                        // Deshabilitar nuevamente pero mantener visible
                        tipoCompra.disabled = true;
                        tipoCompra.style.backgroundColor = '#e9ecef';
                        tipoCompra.style.cursor = 'not-allowed';
                        tipoCompra.style.opacity = '1';
                    } else {
                        tipoCompra.value = '';
                        tipoCompra.disabled = true;
                        tipoCompra.style.backgroundColor = '#e9ecef';
                    }
                } else {
                    tipoCompra.value = '';
                    tipoCompra.disabled = true;
                    tipoCompra.style.backgroundColor = '#e9ecef';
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

        // NO actualizar vista previa en tiempo real
        // La vista previa solo se mostrará después de hacer clic en Guardar
    }

    /**
     * Actualiza la vista previa con los datos del formulario
     * @param {boolean} forceShow - Si es true, fuerza mostrar la vista previa
     */
    updatePreview(forceShow = false) {
        const form = document.getElementById('formatoF1Form');
        if (!form) return;

        const formData = new FormData(form);
        const previewContent = document.getElementById('f1PreviewContent');
        const previewAlert = document.getElementById('previewAlert');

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
            'estado': 'previewEstado',
            'observacionesAdicionales': 'previewObservacionesAdicionales'
        };

        for (const [fieldName, previewId] of Object.entries(fields)) {
            let value = formData.get(fieldName) || '';
            
            // Para campos disabled, obtener el valor directamente del elemento
            if (fieldName === 'tipoCompra') {
                const tipoCompraSelect = form.querySelector('[name="tipoCompra"]');
                if (tipoCompraSelect) {
                    value = tipoCompraSelect.value || '';
                }
            }
            
            const previewEl = document.getElementById(previewId);
            
            if (previewEl) {
                if (fieldName === 'radicado') {
                    // Obtener el valor del campo oculto directamente
                    const radicadoInput = form.querySelector('[name="radicado"]');
                    if (radicadoInput) {
                        value = radicadoInput.value || '';
                    }
                    
                    // Solo generar radicado si no existe y hay fecha de solicitud
                    // NO regenerar si ya existe un radicado válido
                    if (!value || value.trim() === '') {
                        const fechaSolicitud = formData.get('fechaSolicitud');
                        if (fechaSolicitud) {
                            const model = new FormatoF1Model();
                            value = model.generateRadicado(fechaSolicitud);
                            // Actualizar el campo oculto
                            if (radicadoInput) {
                                radicadoInput.value = value;
                            }
                        }
                    }
                    
                    previewEl.textContent = value || '-';
                    if (value && value.trim()) {
                        hasData = true;
                    }
                } else if (fieldName === 'fechaSolicitud' && value) {
                    const date = new Date(value);
                    previewEl.textContent = this.formatDate(date.toISOString());
                    
                    // Solo generar el radicado si no existe (primera vez)
                    // NO regenerar si ya existe un radicado válido
                    const radicadoInput = form.querySelector('[name="radicado"]');
                    if (radicadoInput) {
                        const radicadoValue = radicadoInput.value;
                        // Solo generar si no hay radicado o si es un formato antiguo (no tiene año)
                        if (!radicadoValue || radicadoValue.trim() === '' || !radicadoValue.match(/^SC-\d{5}-\d{4}$/)) {
                            const model = new FormatoF1Model();
                            const nuevoRadicado = model.generateRadicado(value);
                            radicadoInput.value = nuevoRadicado;
                            const previewRadicado = document.getElementById('previewRadicado');
                            if (previewRadicado) {
                                previewRadicado.textContent = nuevoRadicado;
                            }
                        }
                    }
                } else if (fieldName === 'presupuestoCompra' && value) {
                    // NO hacer nada con el radicado cuando cambia el presupuesto
                    // Solo actualizar el valor del presupuesto en la vista previa
                    const numeric = this._parseCurrency(value);
                    previewEl.textContent = this.formatCurrency(numeric);
                    if (numeric > 0) {
                        hasData = true;
                    }
                } else if (fieldName === 'estado') {
                    // Actualizar badge del estado con colores según el estado
                    // Usar "Solicitado" por defecto si no hay valor
                    const estadoValue = value || 'Solicitado';
                    previewEl.textContent = estadoValue;
                    previewEl.className = 'badge';
                    previewEl.style.fontSize = '11pt';
                    previewEl.style.padding = '8px 16px';
                    
                    // Asignar color según el estado
                    if (estadoValue === 'Solicitada' || estadoValue === 'Solicitado') {
                        previewEl.classList.add('bg-warning', 'text-dark');
                    } else if (estadoValue === 'Aprobada' || estadoValue === 'Aprobado') {
                        previewEl.classList.add('bg-success');
                    } else if (estadoValue === 'Rechazada' || estadoValue === 'Rechazado') {
                        previewEl.classList.add('bg-danger');
                    } else if (estadoValue === 'En revisión') {
                        previewEl.classList.add('bg-info');
                    } else {
                        previewEl.classList.add('bg-secondary');
                    }
                    
                    // El estado siempre tiene valor (por defecto "Solicitado")
                    hasData = true;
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


        // Mostrar/ocultar contenido según si hay datos Y si se fuerza mostrar
        if (previewContent) {
            if (hasData && forceShow) {
                // Solo mostrar si hay datos Y se fuerza mostrar (después de guardar)
                previewContent.setAttribute('style', 'display: block !important;');
                if (previewAlert) {
                    previewAlert.style.display = 'none';
                }
            } else {
                // Ocultar la vista previa si no se fuerza mostrar
                previewContent.setAttribute('style', 'display: none !important;');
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
            'tipoProducto', 'tipoCompra',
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


        // Estado es readonly, pero mostrarlo visualmente
        const estadoSelect = form.querySelector('[name="estado"]');
        if (estadoSelect && data.estado) {
            estadoSelect.value = data.estado;
        }

        // Si hay tipo de producto, asignar automáticamente el tipo de compra
        if (data.tipoProducto) {
            const tipoProductoSelect = form.querySelector('[name="tipoProducto"]');
            const tipoCompraSelect = form.querySelector('[name="tipoCompra"]');
            if (tipoProductoSelect && tipoCompraSelect) {
                const model = new FormatoF1Model();
                const tipoCompraAsignado = model.getTipoCompraByTipoProducto(data.tipoProducto);
                if (tipoCompraAsignado) {
                    // Asignar el valor
                    tipoCompraSelect.disabled = false;
                    tipoCompraSelect.value = tipoCompraAsignado;
                    // Deshabilitar pero mantener visible
                    tipoCompraSelect.disabled = true;
                    tipoCompraSelect.style.backgroundColor = '#e9ecef';
                    tipoCompraSelect.style.cursor = 'not-allowed';
                    tipoCompraSelect.style.opacity = '1';
                } else {
                    // Si no hay tipo de compra asignado, mantener deshabilitado
                    tipoCompraSelect.disabled = true;
                    tipoCompraSelect.style.backgroundColor = '#e9ecef';
                }
            }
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
        if (!form) {
            console.error('getFormData: Formulario no encontrado');
            this.showError('Error: Formulario no encontrado');
            return null;
        }

        // Validar formulario
        if (!this.validateForm(form)) {
            console.warn('getFormData: Validación del formulario falló');
            // Mostrar mensaje de error si hay campos inválidos
            const invalidFields = form.querySelectorAll(':invalid');
            if (invalidFields.length > 0) {
                const firstInvalid = invalidFields[0];
                const fieldName = firstInvalid.getAttribute('name') || firstInvalid.id || 'campo';
                const fieldLabel = firstInvalid.closest('.mb-3')?.querySelector('label')?.textContent || fieldName;
                this.showError(`Por favor complete correctamente el campo: ${fieldLabel}`);
            }
            return null;
        }

        const formData = new FormData(form);
        const data = {};

        for (const [key, value] of formData.entries()) {
            data[key] = value.trim();
        }

        // Asegurar que el campo tipoCompra se incluya aunque esté disabled
        // Los campos disabled no se envían en FormData, así que los obtenemos manualmente
        const tipoCompraSelect = form.querySelector('[name="tipoCompra"]');
        if (tipoCompraSelect && tipoCompraSelect.value) {
            data.tipoCompra = tipoCompraSelect.value;
        }

        // Asegurar que el campo radicado se incluya aunque esté oculto
        const radicadoInput = form.querySelector('[name="radicado"]');
        if (radicadoInput && radicadoInput.value) {
            data.radicado = radicadoInput.value.trim();
        }

        // Asegurar que el campo estado se incluya aunque esté oculto
        const estadoSelect = form.querySelector('[name="estado"]');
        if (estadoSelect && estadoSelect.value) {
            data.estado = estadoSelect.value;
        }

        // Parsear valores numéricos y de moneda
        if (data.presupuestoCompra) {
            data.presupuestoCompra = this._parseCurrency(data.presupuestoCompra);
        }

        // Convertir fecha a ISO
        if (data.fechaSolicitud) {
            const date = new Date(data.fechaSolicitud);
            if (!isNaN(date.getTime())) {
                data.fechaSolicitud = date.toISOString();
            }
        }

        console.log('getFormData: Datos obtenidos del formulario:', data);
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
            
            // Limpiar ítems
            this.setItems([]);
            
            // Ocultar vista previa y mostrar alerta
            const previewContent = document.getElementById('f1PreviewContent');
            const previewAlert = document.getElementById('previewAlert');
            if (previewContent) {
                previewContent.setAttribute('style', 'display: none !important;');
            }
            if (previewAlert) {
                previewAlert.style.display = 'block';
            }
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
