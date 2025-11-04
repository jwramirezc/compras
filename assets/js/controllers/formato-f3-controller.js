/**
 * FormatoF3Controller - Controlador para Resumen de Cotizaciones (F3)
 */
class FormatoF3Controller extends BaseController {
    constructor(view, f3Model, f1Service, i2Service, f4Service, f4View, f4Controller, eventManager) {
        super(view, null, eventManager); // No hay servicio para F3, es solo vista
        this.f3Model = f3Model;
        this.f1Service = f1Service;
        this.i2Service = i2Service;
        this.f4Service = f4Service;
        this.f4View = f4View;
        this.f4Controller = f4Controller;
        this.currentF1Id = null;
    }

    /**
     * Inicializa el controlador
     */
    init() {
        super.init();
        this.setupEventListeners();
        console.log('✅ FormatoF3Controller: Inicializado');
    }

    /**
     * Configura los event listeners
     */
    setupEventListeners() {
        if (this.eventManager) {
            // Escuchar cuando se selecciona F3 desde el árbol
            this.eventManager.on('formato:selected', (data) => {
                if (data && data.formatoId === 'F3') {
                    console.log('📢 FormatoF3Controller: Evento formato:selected recibido para F3', data);
                    this.loadF3Data();
                }
            });

            // Escuchar cuando se crea una cotización F4
            this.eventManager.on('f4:created', (data) => {
                if (data && data.f1Id) {
                    console.log('📢 FormatoF3Controller: Evento f4:created recibido', data);
                    if (data.f1Id === this.currentF1Id) {
                        this.refreshResumen();
                    }
                }
            });

            // Escuchar cuando se actualiza un F1
            this.eventManager.on('f1:updated', (data) => {
                if (data && data.f1Id) {
                    console.log('📢 FormatoF3Controller: Evento f1:updated recibido', data);
                    if (data.f1Id === this.currentF1Id) {
                        this.loadF3Data();
                    }
                }
            });

            // Escuchar cuando se crea un F1
            this.eventManager.on('f1:created', (data) => {
                if (data && data.f1Id) {
                    console.log('📢 FormatoF3Controller: Evento f1:created recibido', data);
                    this.currentF1Id = data.f1Id;
                }
            });
        }
    }

    /**
     * Carga los datos de F3
     */
    loadF3Data() {
        console.log('🔵 FormatoF3Controller: Cargando datos de F3');

        // Buscar el último F1 guardado si no hay uno actual
        if (!this.currentF1Id) {
            const allF1s = this.f1Service.getAll();
            if (allF1s && allF1s.length > 0) {
                const lastF1 = allF1s[allF1s.length - 1];
                this.currentF1Id = lastF1.id;
            } else {
                console.warn('⚠️ FormatoF3Controller: No hay F1 disponible');
                return;
            }
        }

        try {
            // Obtener datos del F1
            const f1Data = this.f1Service.getById(this.currentF1Id);
            if (!f1Data) {
                console.error(`❌ FormatoF3Controller: No se encontró F1 con ID ${this.currentF1Id}`);
                return;
            }

            // Obtener ítems del F1
            const items = this.i2Service.getByF1Id(this.currentF1Id);
            console.log(`📦 FormatoF3Controller: Se encontraron ${items.length} ítems`);

            // Obtener cotizaciones agrupadas por ítem
            const cotizacionesByItem = {};
            items.forEach(item => {
                const cotizaciones = this.f4Service.getByI2Id(item.id);
                cotizacionesByItem[item.id] = cotizaciones;
            });

            // Renderizar resumen F3
            this.view.renderResumen(f1Data, items, cotizacionesByItem);

            // Cargar formulario F4 en la columna derecha
            this._loadF4Form(f1Data, items, cotizacionesByItem);

            console.log('✅ FormatoF3Controller: Datos cargados correctamente');
        } catch (error) {
            console.error('❌ FormatoF3Controller: Error al cargar datos', error);
            this.view.showError('Error al cargar los datos del resumen');
        }
    }

    /**
     * Carga el formulario F4 en la columna derecha
     * @param {Object} f1Data - Datos del F1
     * @param {Array} items - Array de ítems
     * @param {Object} cotizacionesByItem - Cotizaciones agrupadas por ítem
     * @private
     */
    _loadF4Form(f1Data, items, cotizacionesByItem) {
        const f4FormContainer = document.getElementById('f4FormContainer');
        if (!f4FormContainer) {
            console.error('❌ FormatoF3Controller: No se encontró f4FormContainer');
            return;
        }

        // Guardar datos para uso posterior
        this.items = items;
        this.cotizacionesByItem = cotizacionesByItem;

        // Renderizar UN SOLO formulario con selector de ítem
        let html = `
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
        `;

        if (!items || items.length === 0) {
            html += `
                            <option value="">No hay ítems registrados</option>
            `;
        } else {
            items.forEach(item => {
                html += `
                            <option value="${item.id}" data-item='${JSON.stringify(item)}'>
                                ${item.productoServicio || 'Sin nombre'} - ${item.unidades || '-'}
                            </option>
                `;
            });
        }

        html += `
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
        `;

        f4FormContainer.innerHTML = html;
        this._attachF4EventListeners();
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
            const valor = cot.valorTotalCotizado || 0;
            tableRows += `
                <tr>
                    <td>${cot.proveedor || '-'}</td>
                    <td style="text-align: right;">${this._formatCurrency(valor)}</td>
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
     * Adjunta event listeners al formulario F4 y al selector de ítem
     * @private
     */
    _attachF4EventListeners() {
        // Listener para el selector de ítem
        const selector = document.getElementById('f4ItemSelector');
        if (selector) {
            selector.addEventListener('change', (e) => {
                const itemId = e.target.value;
                if (itemId) {
                    const selectedOption = e.target.querySelector(`option[value="${itemId}"]`);
                    if (selectedOption) {
                        const itemData = JSON.parse(selectedOption.getAttribute('data-item'));
                        this._showItemForm(itemId, itemData);
                        this._showItemCotizaciones(itemId);
                    }
                } else {
                    this._hideItemForm();
                    this._hideItemCotizaciones();
                }
            });
        }

        // Listener para el formulario de cotización
        const form = document.getElementById('f4CotizacionForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                e.stopPropagation();

                if (form.checkValidity()) {
                    const itemId = form.getAttribute('data-item-id');
                    
                    if (!itemId) {
                        this.view.showError('Por favor seleccione un ítem');
                        return;
                    }

                    const formData = new FormData(form);
                    const data = {
                        proveedor: formData.get('proveedor') || '',
                        valorTotalCotizado: formData.get('valorTotalCotizado') || '',
                        tiempoEntregaDias: formData.get('tiempoEntregaDias') || '',
                        condicionPago: formData.get('condicionPago') || '',
                        i2Id: itemId
                    };

                    // Guardar cotización usando el servicio F4
                    this._saveCotizacion(itemId, data);
                } else {
                    form.classList.add('was-validated');
                }
            });
        }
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
     * Guarda una cotización
     * @param {string} itemId - ID del ítem
     * @param {Object} data - Datos de la cotización
     * @private
     */
    _saveCotizacion(itemId, data) {
        try {
            const saved = this.f4Service.create(data);
            
            if (saved) {
                console.log('✅ FormatoF3Controller: Cotización guardada correctamente', saved);
                
                // Actualizar cotizacionesByItem desde el servicio
                const cotizaciones = this.f4Service.getByI2Id(itemId);
                this.cotizacionesByItem[itemId] = cotizaciones;

                // Actualizar tabla de cotizaciones del ítem seleccionado
                this._showItemCotizaciones(itemId);

                // Limpiar formulario pero mantener el ítem seleccionado
                const form = document.getElementById('f4CotizacionForm');
                if (form) {
                    form.reset();
                    form.classList.remove('was-validated');
                    // No limpiar el selector, mantenerlo seleccionado
                }

                // Emitir evento para actualizar F3
                if (this.eventManager) {
                    this.eventManager.emit('f4:created', {
                        f4Id: saved.id,
                        i2Id: itemId,
                        f1Id: this.currentF1Id
                    });
                }

                // Refrescar el resumen F3
                this.refreshResumen();

                // Mostrar mensaje de éxito
                this.view.showSuccess('Cotización guardada correctamente');
            } else {
                console.error('❌ FormatoF3Controller: No se pudo guardar la cotización');
                this.view.showError('Error al guardar la cotización');
            }
        } catch (error) {
            console.error('❌ FormatoF3Controller: Error al guardar cotización', error);
            this.view.showError('Error al guardar la cotización: ' + (error.message || 'Error desconocido'));
        }
    }

    /**
     * Refresca el resumen F3
     */
    refreshResumen() {
        if (this.currentF1Id) {
            this.loadF3Data();
        }
    }

    /**
     * Formatea un número como moneda
     * @param {number|string} value - Valor a formatear
     * @returns {string} Valor formateado
     * @private
     */
    _formatCurrency(value) {
        if (!value && value !== 0) return '-';
        const num = typeof value === 'string' ? parseFloat(value) : value;
        if (isNaN(num)) return '-';
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(num);
    }
}

window.FormatoF3Controller = FormatoF3Controller;

