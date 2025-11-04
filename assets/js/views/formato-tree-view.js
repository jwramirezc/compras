/**
 * FormatoTreeView - Componente visual para mostrar la relación jerárquica entre formatos
 * Extiende BaseView para mantener consistencia con el resto de la aplicación
 */
class FormatoTreeView extends BaseView {
    constructor(containerId = 'formatoTreeViewContainer') {
        super(containerId);
        this.formatoData = this._getFormatoData();
        // Inicializar EventManager correctamente
        if (window.EventManager) {
            this.eventManager = new window.EventManager();
        } else {
            this.eventManager = null;
            console.warn('⚠️ FormatoTreeView: EventManager no disponible');
        }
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
        if (this.eventManager && typeof this.eventManager.emit === 'function') {
            this.eventManager.emit('formato:selected', { formatoId });
        } else if (window.EventManager) {
            try {
                const eventManager = new window.EventManager();
                if (eventManager && typeof eventManager.emit === 'function') {
                    eventManager.emit('formato:selected', { formatoId });
                }
            } catch (error) {
                console.error('❌ FormatoTreeView: Error al emitir evento', error);
            }
        }
        
        // Manejar la visualización según el formato seleccionado
        if (formatoId === 'F1') {
            this._showFormatoF1();
        } else if (formatoId === 'F3') {
            this._showFormatoF3();
        } else if (formatoId === 'F4') {
            this._showFormatoF4();
        } else if (formatoId === 'F6') {
            this._showFormatoF6();
        } else {
            // Para otros formatos (F8) mostrar mensaje informativo
            this._showFormatoInfo(formatoId);
        }
    }
    
    /**
     * Muestra el formulario F1 (Solicitud de compra) y la vista previa
     * @private
     */
    _showFormatoF1() {
        console.log('✅ FormatoTreeView: Mostrando formulario F1 y vista previa');
        
        // Ocultar mensaje vacío
        const emptyMessage = document.getElementById('formatoEmptyMessage');
        if (emptyMessage) {
            emptyMessage.style.display = 'none';
        }
        
        // Mostrar contenedor F1 (que incluye el formulario y la vista previa)
        const f1Container = document.getElementById('formatoF1Container');
        if (f1Container) {
            f1Container.style.display = 'block';
            console.log('✅ FormatoTreeView: Formulario F1 visible');
        } else {
            console.error('❌ FormatoTreeView: No se encontró el contenedor formatoF1Container');
        }
        
        // Asegurar que la vista previa esté visible (mostrar el mensaje inicial si no hay datos)
        const previewAlert = document.getElementById('previewAlert');
        const previewContent = document.getElementById('f1PreviewContent');
        const f1Preview = document.getElementById('f1Preview');
        
        if (f1Preview) {
            f1Preview.style.display = 'block';
            console.log('✅ FormatoTreeView: Vista previa visible');
        }
        
        if (previewAlert) {
            previewAlert.style.display = 'block';
        }
        
        if (previewContent) {
            // La vista previa con contenido solo se muestra después de guardar
            // Por ahora, solo mostramos el mensaje inicial
            previewContent.style.display = 'none';
        }
        
        // Resaltar el formato seleccionado en el árbol
        this._highlightSelectedFormato('F1');
    }
    
    /**
     * Muestra el formulario F3 (Resumen de Cotizaciones)
     * @private
     */
    _showFormatoF3() {
        console.log('✅ FormatoTreeView: Mostrando formulario F3');
        
        // Ocultar mensaje vacío
        const emptyMessage = document.getElementById('formatoEmptyMessage');
        if (emptyMessage) {
            emptyMessage.style.display = 'none';
        }
        
        // Ocultar contenedores F1 y F4
        const f1Container = document.getElementById('formatoF1Container');
        if (f1Container) {
            f1Container.style.display = 'none';
        }
        
        const f4Container = document.getElementById('formatoF4Container');
        if (f4Container) {
            f4Container.style.display = 'none';
        }
        
        const f6Container = document.getElementById('formatoF6Container');
        if (f6Container) {
            f6Container.style.display = 'none';
        }
        
        // Mostrar contenedor F3
        const f3Container = document.getElementById('formatoF3Container');
        if (f3Container) {
            f3Container.style.display = 'block';
            console.log('✅ FormatoTreeView: Formulario F3 visible');
        } else {
            console.error('❌ FormatoTreeView: No se encontró el contenedor formatoF3Container');
        }
        
        // Emitir evento para que el controlador cargue los datos
        if (this.eventManager && typeof this.eventManager.emit === 'function') {
            this.eventManager.emit('formato:selected', { formatoId: 'F3' });
        }
        
        // Resaltar el formato seleccionado en el árbol
        this._highlightSelectedFormato('F3');
    }
    
    /**
     * Muestra el formulario F4 (Cotizaciones)
     * @private
     */
    _showFormatoF4() {
        console.log('✅ FormatoTreeView: Mostrando formulario F4');
        
        // Ocultar mensaje vacío
        const emptyMessage = document.getElementById('formatoEmptyMessage');
        if (emptyMessage) {
            emptyMessage.style.display = 'none';
        }
        
        // Ocultar contenedor F1
        const f1Container = document.getElementById('formatoF1Container');
        if (f1Container) {
            f1Container.style.display = 'none';
        }
        
        const f6Container = document.getElementById('formatoF6Container');
        if (f6Container) {
            f6Container.style.display = 'none';
        }
        
        // Mostrar contenedor F4
        const f4Container = document.getElementById('formatoF4Container');
        if (f4Container) {
            f4Container.style.display = 'block';
            console.log('✅ FormatoTreeView: Formulario F4 visible');
        } else {
            console.error('❌ FormatoTreeView: No se encontró el contenedor formatoF4Container');
        }
        
        // Emitir evento para que el controlador cargue los datos
        if (this.eventManager && typeof this.eventManager.emit === 'function') {
            this.eventManager.emit('formato:selected', { formatoId: 'F4' });
        }
        
        // Resaltar el formato seleccionado en el árbol
        this._highlightSelectedFormato('F4');
    }
    
    /**
     * Muestra el formulario F6 (Orden de Compra)
     * @private
     */
    _showFormatoF6() {
        console.log('✅ FormatoTreeView: Mostrando formulario F6');
        
        const emptyMessage = document.getElementById('formatoEmptyMessage');
        if (emptyMessage) {
            emptyMessage.style.display = 'none';
        }
        
        const f1Container = document.getElementById('formatoF1Container');
        if (f1Container) {
            f1Container.style.display = 'none';
        }
        
        const f3Container = document.getElementById('formatoF3Container');
        if (f3Container) {
            f3Container.style.display = 'none';
        }
        
        const f4Container = document.getElementById('formatoF4Container');
        if (f4Container) {
            f4Container.style.display = 'none';
        }
        
        const f6Container = document.getElementById('formatoF6Container');
        if (f6Container) {
            f6Container.style.display = 'block';
            console.log('✅ FormatoTreeView: Formulario F6 visible');
        } else {
            console.error('❌ FormatoTreeView: No se encontró el contenedor formatoF6Container');
        }
        
        if (this.eventManager && typeof this.eventManager.emit === 'function') {
            this.eventManager.emit('formato:selected', { formatoId: 'F6' });
        }
        
        this._highlightSelectedFormato('F6');
    }
    
    /**
     * Resalta el formato seleccionado en el árbol
     * @param {string} formatoId - ID del formato seleccionado
     * @private
     */
    _highlightSelectedFormato(formatoId) {
        // Remover resaltado de todos los formatos
        const allCards = document.querySelectorAll('.formato-card');
        allCards.forEach(card => {
            card.classList.remove('formato-selected');
            card.style.backgroundColor = '#ffffff';
            card.style.borderColor = '#dee2e6';
        });
        
        // Resaltar el formato seleccionado
        const selectedCard = document.querySelector(`.formato-card[data-formato-id="${formatoId}"]`);
        if (selectedCard) {
            selectedCard.classList.add('formato-selected');
            selectedCard.style.backgroundColor = '#f0f0f0';
            selectedCard.style.borderColor = '#6c757d';
            selectedCard.style.borderWidth = '2px';
            console.log(`✅ FormatoTreeView: Formato ${formatoId} resaltado`);
        }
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

