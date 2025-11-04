/**
 * FormatoF3View - Vista para Resumen de Cotizaciones (F3)
 */
class FormatoF3View extends BaseView {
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
            <div class="row g-4">
                <!-- Columna Izquierda: Vista Previa F3 -->
                <div class="col-md-6">
                    <div class="card shadow-sm h-100">
                        <div class="card-header bg-secondary text-white">
                            <h5 class="mb-0">
                                <i class="fas fa-file-invoice me-2"></i>Resumen de Cotizaciones (F3)
                            </h5>
                        </div>
                        <div class="card-body" id="f3PreviewContent" style="background-color: #ffffff;">
                            <div class="alert alert-info" id="f3PreviewAlert">
                                <i class="fas fa-info-circle me-2"></i>
                                Complete el formulario de cotizaciones a la derecha para ver el resumen aquí.
                            </div>
                            
                            <div id="f3ResumenContent" style="display: none;">
                                <!-- Encabezado del Resumen -->
                                <div class="mb-4 pb-3 border-bottom">
                                    <h4 class="mb-0 text-center" style="font-weight: bold; letter-spacing: 1px;">
                                        RESUMEN DE COTIZACIONES - F3
                                    </h4>
                                </div>

                                <!-- Información del F1 -->
                                <div class="mb-4">
                                    <h6 class="fw-bold mb-3">Información de la Solicitud</h6>
                                    <div class="row g-2 mb-3">
                                        <div class="col-md-6">
                                            <strong class="text-muted">Radicado:</strong>
                                            <span id="f3Radicado" class="ms-2">-</span>
                                        </div>
                                        <div class="col-md-6">
                                            <strong class="text-muted">Solicitante:</strong>
                                            <span id="f3NombreSolicitante" class="ms-2">-</span>
                                        </div>
                                        <div class="col-md-6">
                                            <strong class="text-muted">Fecha de solicitud:</strong>
                                            <span id="f3FechaSolicitud" class="ms-2">-</span>
                                        </div>
                                        <div class="col-md-6">
                                            <strong class="text-muted">Área:</strong>
                                            <span id="f3AreaSolicitud" class="ms-2">-</span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Resumen General -->
                                <div class="mb-4">
                                    <h6 class="fw-bold mb-3">Resumen General</h6>
                                    <div class="row g-3">
                                        <div class="col-md-4">
                                            <div class="card bg-light">
                                                <div class="card-body text-center">
                                                    <h3 class="mb-0" id="f3TotalCotizaciones">0</h3>
                                                    <small class="text-muted">Total Cotizaciones</small>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-4">
                                            <div class="card bg-light">
                                                <div class="card-body text-center">
                                                    <h3 class="mb-0" id="f3TotalItems">0</h3>
                                                    <small class="text-muted">Total Ítems</small>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-4">
                                            <div class="card bg-light">
                                                <div class="card-body text-center">
                                                    <h5 class="mb-0" id="f3PromedioCotizaciones">$0</h5>
                                                    <small class="text-muted">Promedio Cotizaciones</small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Resumen por Ítem -->
                                <div class="mb-4">
                                    <h6 class="fw-bold mb-3">Resumen por Ítem</h6>
                                    <div id="f3ItemsResumen">
                                        <!-- Se llenará dinámicamente -->
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Columna Derecha: Formulario F4 -->
                <div class="col-md-6">
                    <div id="f4FormContainer">
                        <!-- Se cargará el formulario F4 aquí -->
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Renderiza el resumen de cotizaciones
     * @param {Object} f1Data - Datos del F1
     * @param {Array} items - Array de ítems I2
     * @param {Object} cotizacionesByItem - Objeto con cotizaciones agrupadas por i2Id
     */
    renderResumen(f1Data, items = [], cotizacionesByItem = {}) {
        const previewAlert = document.getElementById('f3PreviewAlert');
        const resumenContent = document.getElementById('f3ResumenContent');

        // Verificar si hay cotizaciones
        const hasCotizaciones = Object.values(cotizacionesByItem).some(
            cotizaciones => cotizaciones && cotizaciones.length > 0
        );

        if (!hasCotizaciones) {
            if (previewAlert) previewAlert.style.display = 'block';
            if (resumenContent) resumenContent.style.display = 'none';
            return;
        }

        // Ocultar alerta y mostrar contenido
        if (previewAlert) previewAlert.style.display = 'none';
        if (resumenContent) resumenContent.style.display = 'block';

        // Renderizar información del F1
        if (f1Data) {
            const radicado = document.getElementById('f3Radicado');
            const nombreSolicitante = document.getElementById('f3NombreSolicitante');
            const fechaSolicitud = document.getElementById('f3FechaSolicitud');
            const areaSolicitud = document.getElementById('f3AreaSolicitud');

            if (radicado) radicado.textContent = f1Data.radicado || '-';
            if (nombreSolicitante) nombreSolicitante.textContent = f1Data.nombreSolicitante || '-';
            if (fechaSolicitud) {
                fechaSolicitud.textContent = f1Data.fechaSolicitud 
                    ? this.formatDate(f1Data.fechaSolicitud) 
                    : '-';
            }
            if (areaSolicitud) areaSolicitud.textContent = f1Data.areaSolicitud || '-';
        }

        // Calcular resumen general
        let totalCotizaciones = 0;
        let totalValor = 0;

        items.forEach(item => {
            const cotizaciones = cotizacionesByItem[item.id] || [];
            totalCotizaciones += cotizaciones.length;
            cotizaciones.forEach(cot => {
                totalValor += cot.valorTotalCotizado || 0;
            });
        });

        const promedio = totalCotizaciones > 0 ? totalValor / totalCotizaciones : 0;

        // Actualizar resumen general
        const totalCotizacionesEl = document.getElementById('f3TotalCotizaciones');
        const totalItemsEl = document.getElementById('f3TotalItems');
        const promedioEl = document.getElementById('f3PromedioCotizaciones');

        if (totalCotizacionesEl) totalCotizacionesEl.textContent = totalCotizaciones;
        if (totalItemsEl) totalItemsEl.textContent = items.length;
        if (promedioEl) promedioEl.textContent = this.formatCurrency(promedio);

        // Renderizar resumen por ítem
        this._renderItemsResumen(items, cotizacionesByItem);
    }

    /**
     * Renderiza el resumen por ítem con tabla de cotizaciones
     * @param {Array} items - Array de ítems
     * @param {Object} cotizacionesByItem - Cotizaciones agrupadas por ítem
     * @private
     */
    _renderItemsResumen(items, cotizacionesByItem) {
        const container = document.getElementById('f3ItemsResumen');
        if (!container) return;

        if (!items || items.length === 0) {
            container.innerHTML = '<p class="text-muted">No hay ítems registrados</p>';
            return;
        }

        let html = '';
        items.forEach((item, index) => {
            const cotizaciones = cotizacionesByItem[item.id] || [];
            
            html += `
                <div class="card mb-4 shadow-sm">
                    <div class="card-header bg-light">
                        <h6 class="mb-0 fw-bold">
                            <i class="fas fa-box me-2"></i>
                            ${item.productoServicio || 'Sin nombre'}
                        </h6>
                    </div>
                    <div class="card-body">
                        <!-- Información del ítem -->
                        <div class="row g-2 mb-3">
                            <div class="col-md-4">
                                <strong class="text-muted">Ítem:</strong>
                                <span class="ms-2">${item.productoServicio || '-'}</span>
                            </div>
                            <div class="col-md-4">
                                <strong class="text-muted">Unidad:</strong>
                                <span class="ms-2">${item.unidades || '-'}</span>
                            </div>
                            <div class="col-md-4">
                                <strong class="text-muted">Cantidad:</strong>
                                <span class="ms-2">${item.unidades || '-'}</span>
                            </div>
                        </div>

                        ${cotizaciones.length > 0 ? `
                            <!-- Tabla de cotizaciones -->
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
                                        ${cotizaciones.map(cot => `
                                            <tr>
                                                <td>${cot.proveedor || '-'}</td>
                                                <td style="text-align: right;">${this.formatCurrency(cot.valorTotalCotizado || 0)}</td>
                                                <td style="text-align: right;">${cot.tiempoEntregaDias || '-'}</td>
                                                <td>${cot.condicionPago || '-'}</td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        ` : `
                            <div class="alert alert-warning mb-0">
                                <i class="fas fa-exclamation-triangle me-2"></i>
                                No hay cotizaciones registradas para este ítem.
                            </div>
                        `}
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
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
     * Adjunta event listeners
     */
    attachEventListeners() {
        // Los listeners se manejan en el controlador
    }
}

window.FormatoF3View = FormatoF3View;

