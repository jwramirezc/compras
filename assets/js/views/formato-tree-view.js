/**
 * FormatoTreeView - Componente visual para mostrar la relación jerárquica entre formatos
 * Extiende BaseView para mantener consistencia con el resto de la aplicación
 */
class FormatoTreeView extends BaseView {
    constructor(containerId = 'formatoTreeViewContainer') {
        super(containerId);
        this.formatoData = this._getFormatoData();
    }

    /**
     * Obtiene la estructura de datos de los formatos
     * @returns {Array} Array de formatos con estructura jerárquica
     * @private
     */
    _getFormatoData() {
        return [
            {
                id: 'F1',
                code: 'F1',
                name: 'Solicitud de compra',
                level: 0,
                children: [
                    {
                        id: 'F3',
                        code: 'F3',
                        name: 'Resumen Cotizaciones',
                        level: 1,
                        children: [
                            {
                                id: 'F4',
                                code: 'F4',
                                name: 'Cotizaciones',
                                level: 2,
                                children: []
                            }
                        ]
                    },
                    {
                        id: 'F6',
                        code: 'F6',
                        name: 'Orden de compra',
                        level: 1,
                        children: []
                    },
                    {
                        id: 'F8',
                        code: 'F8',
                        name: 'Encuesta de satisfacción',
                        level: 1,
                        children: []
                    }
                ]
            }
        ];
    }

    /**
     * Obtiene el template HTML del componente
     * @returns {string} HTML del árbol de formatos
     */
    getTemplate() {
        return `
            <div class="card shadow-sm">
                <div class="card-header bg-primary text-white py-2">
                    <h6 class="mb-0">Proceso de Compras</h6>
                </div>
                <div class="card-body p-2">
                    <div class="formato-tree-container">
                        ${this._renderTree(this.formatoData)}
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Renderiza el árbol de formatos recursivamente
     * @param {Array} items - Array de formatos a renderizar
     * @param {number} parentLevel - Nivel padre (para sangrías)
     * @returns {string} HTML del árbol
     * @private
     */
    _renderTree(items, parentLevel = -1, isLastItem = false) {
        if (!items || items.length === 0) {
            return '';
        }

        let html = '<ul class="formato-tree-list">';
        
        items.forEach((item, index) => {
            const level = item.level || parentLevel + 1;
            const isLast = index === items.length - 1;
            const hasChildren = item.children && item.children.length > 0;
            
            let paddingLeft = '0';
            if (level === 0) {
                paddingLeft = '0'; // F1 sin tabulación
            } else if (level === 1) {
                paddingLeft = '28px'; // F3, F6, F8 (hijos de F1)
            } else if (level === 2) {
                paddingLeft = '70px'; // F4 (hijo de F3, con tabulación adicional)
            }
            const showLines = level > 0;
            
            html += `
                <li class="formato-tree-item" data-level="${level}" data-formato-id="${item.id}" data-is-last="${isLast}" data-has-children="${hasChildren}">
                    <div class="formato-tree-node" style="padding-left: ${paddingLeft};">
                        ${showLines ? `<div class="tree-line-vertical" data-level="${level}" data-is-last="${isLast}"></div>` : ''}
                        ${showLines ? `<div class="tree-line-horizontal" data-level="${level}"></div>` : ''}
                        <div class="formato-card" data-formato-id="${item.id}">
                            <div class="d-flex align-items-center">
                                <div class="formato-info flex-grow-1">
                                    <div class="formato-code fw-bold text-primary">${item.code}</div>
                                    <div class="formato-name text-muted">${item.name}</div>
                                </div>
                                <div class="formato-actions">
                                    <button class="btn btn-sm btn-outline-primary formato-open-btn p-1" 
                                            data-formato-id="${item.id}" 
                                            title="Abrir ${item.name}">
                                        <i class="fas fa-external-link-alt"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    ${this._renderTree(item.children || [], level, isLast)}
                </li>
            `;
        });
        
        html += '</ul>';
        return html;
    }

    /**
     * Adjunta listeners a los elementos
     */
    attachEventListeners() {
        // Listener para botones de abrir formato
        const openButtons = document.querySelectorAll('.formato-open-btn');
        openButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const formatoId = btn.getAttribute('data-formato-id');
                this._handleFormatoClick(formatoId);
            });
        });

        // Listener para hacer clic en la tarjeta completa
        const formatoCards = document.querySelectorAll('.formato-card');
        formatoCards.forEach(card => {
            card.addEventListener('click', (e) => {
                // No ejecutar si se hizo clic en el botón
                if (!e.target.closest('.formato-open-btn')) {
                    const formatoId = card.getAttribute('data-formato-id');
                    this._handleFormatoClick(formatoId);
                }
            });
            
            // Efecto hover
            card.addEventListener('mouseenter', () => {
                card.style.cursor = 'pointer';
                card.style.transform = 'translateX(2px)';
                card.style.boxShadow = '0 2px 6px rgba(0,0,0,0.12)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateX(0)';
                card.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08)';
            });
        });
    }

    /**
     * Maneja el clic en un formato
     * @param {string} formatoId - ID del formato (F1, F3, F4, F6, F8)
     * @private
     */
    _handleFormatoClick(formatoId) {
        console.log(`🔵 FormatoTreeView: Clic en formato ${formatoId}`);
        
        // Emitir evento para que otros componentes puedan escuchar
        if (this.eventManager) {
            this.eventManager.emit('formato:selected', { formatoId });
        } else if (window.EventManager) {
            const eventManager = new window.EventManager();
            eventManager.emit('formato:selected', { formatoId });
        }
        
        // Mostrar mensaje (en producción esto abriría la vista correspondiente)
        this._showFormatoInfo(formatoId);
    }

    /**
     * Muestra información del formato seleccionado
     * @param {string} formatoId - ID del formato
     * @private
     */
    _showFormatoInfo(formatoId) {
        const formato = this._findFormatoById(this.formatoData, formatoId);
        if (formato) {
            // Mostrar alerta temporal
            const alertHtml = `
                <div class="alert alert-info alert-dismissible fade show" role="alert">
                    <strong>Formato seleccionado:</strong> ${formato.code} - ${formato.name}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
            
            // Insertar al inicio del contenedor
            if (this.container) {
                const firstChild = this.container.firstElementChild;
                if (firstChild) {
                    firstChild.insertAdjacentHTML('beforebegin', alertHtml);
                } else {
                    this.container.insertAdjacentHTML('afterbegin', alertHtml);
                }
                
                // Auto-cerrar después de 3 segundos
                setTimeout(() => {
                    const alert = this.container.querySelector('.alert');
                    if (alert) {
                        const bsAlert = new bootstrap.Alert(alert);
                        bsAlert.close();
                    }
                }, 3000);
            }
        }
    }

    /**
     * Busca un formato por ID en la estructura de datos
     * @param {Array} items - Array de formatos
     * @param {string} formatoId - ID a buscar
     * @returns {Object|null} Formato encontrado o null
     * @private
     */
    _findFormatoById(items, formatoId) {
        for (const item of items) {
            if (item.id === formatoId) {
                return item;
            }
            if (item.children && item.children.length > 0) {
                const found = this._findFormatoById(item.children, formatoId);
                if (found) {
                    return found;
                }
            }
        }
        return null;
    }
}

window.FormatoTreeView = FormatoTreeView;

