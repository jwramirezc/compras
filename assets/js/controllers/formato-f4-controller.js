/**
 * FormatoF4Controller - Controlador para Cotizaciones (F4)
 */
class FormatoF4Controller extends BaseController {
    constructor(view, f4Service, f1Service, i2Service, eventManager) {
        super(view, f4Service, eventManager);
        this.f1Service = f1Service;
        this.i2Service = i2Service;
        this.currentF1Id = null;
    }

    /**
     * Inicializa el controlador
     */
    init() {
        super.init();
        this.setupEventListeners();
        console.log('✅ FormatoF4Controller: Inicializado');
    }

    /**
     * Configura los event listeners
     */
    setupEventListeners() {
        // Escuchar cuando se selecciona un F1
        if (this.eventManager) {
            this.eventManager.on('f1:selected', (data) => {
                if (data && data.f1Id) {
                    console.log('📢 FormatoF4Controller: Evento f1:selected recibido', data);
                    this.loadF1Data(data.f1Id);
                }
            });

            // Escuchar cuando se selecciona un formato desde el árbol
            this.eventManager.on('formato:selected', (data) => {
                if (data && data.formatoId === 'F4') {
                    console.log('📢 FormatoF4Controller: Evento formato:selected recibido para F4', data);
                    // Si hay un F1 activo, cargarlo
                    if (this.currentF1Id) {
                        this.loadF1Data(this.currentF1Id);
                    } else {
                        // Buscar el último F1 guardado
                        const allF1s = this.f1Service.getAll();
                        if (allF1s && allF1s.length > 0) {
                            const lastF1 = allF1s[allF1s.length - 1];
                            this.loadF1Data(lastF1.id);
                        }
                    }
                }
            });

            // Escuchar cuando se guarda una cotización
            this.eventManager.on('f4:form:submit', (data) => {
                if (data && data.itemId && data.formData) {
                    console.log('📢 FormatoF4Controller: Evento f4:form:submit recibido', data);
                    this.handleSaveCotizacion(data.itemId, data.formData);
                }
            });

            // Escuchar cuando se crea un nuevo F1
            this.eventManager.on('f1:created', (data) => {
                if (data && data.f1Id) {
                    console.log('📢 FormatoF4Controller: Evento f1:created recibido', data);
                    this.currentF1Id = data.f1Id;
                }
            });

            // Escuchar cuando se actualiza un F1
            this.eventManager.on('f1:updated', (data) => {
                if (data && data.f1Id) {
                    console.log('📢 FormatoF4Controller: Evento f1:updated recibido', data);
                    if (data.f1Id === this.currentF1Id) {
                        this.loadF1Data(data.f1Id);
                    }
                }
            });
        }
    }

    /**
     * Carga los datos de un F1 y sus ítems
     * @param {string} f1Id - ID del F1
     */
    loadF1Data(f1Id) {
        console.log(`🔵 FormatoF4Controller: Cargando datos de F1 ${f1Id}`);
        
        if (!f1Id) {
            console.warn('⚠️ FormatoF4Controller: No se proporcionó f1Id');
            return;
        }

        this.currentF1Id = f1Id;

        try {
            // Obtener datos del F1
            const f1Data = this.f1Service.getById(f1Id);
            if (!f1Data) {
                console.error(`❌ FormatoF4Controller: No se encontró F1 con ID ${f1Id}`);
                this.view.showError('No se encontró la solicitud de compra');
                return;
            }

            // Renderizar encabezado F1
            this.view.renderF1Header(f1Data);

            // Obtener ítems del F1
            const items = this.i2Service.getByF1Id(f1Id);
            console.log(`📦 FormatoF4Controller: Se encontraron ${items.length} ítems`);

            // Obtener cotizaciones agrupadas por ítem
            const cotizacionesByItem = {};
            items.forEach(item => {
                const cotizaciones = this.service.getByI2Id(item.id);
                cotizacionesByItem[item.id] = cotizaciones;
            });

            // Renderizar ítems con sus cotizaciones
            this.view.renderItems(items, cotizacionesByItem);
            
            console.log('✅ FormatoF4Controller: Datos cargados correctamente');
        } catch (error) {
            console.error('❌ FormatoF4Controller: Error al cargar datos', error);
            this.view.showError('Error al cargar los datos de la solicitud');
        }
    }

    /**
     * Maneja el guardado de una cotización
     * @param {string} itemId - ID del ítem
     * @param {Object} formData - Datos del formulario
     */
    handleSaveCotizacion(itemId, formData) {
        console.log(`🔵 FormatoF4Controller: Guardando cotización para ítem ${itemId}`, formData);

        try {
            // Preparar datos
            const cotizacionData = {
                ...formData,
                i2Id: itemId
            };

            // Validar y guardar
            const saved = this.service.create(cotizacionData);
            
            if (saved) {
                console.log('✅ FormatoF4Controller: Cotización guardada correctamente', saved);
                
                // Actualizar la vista F4
                const cotizaciones = this.service.getByI2Id(itemId);
                this.view.updateItemCotizaciones(itemId, cotizaciones);

                // Limpiar formulario pero mantener el ítem seleccionado
                this.view.clearForm();

                // Emitir evento para actualizar F3
                if (this.eventManager) {
                    this.eventManager.emit('f4:created', {
                        f4Id: saved.id,
                        i2Id: itemId,
                        f1Id: this.currentF1Id
                    });
                }

                // Mostrar mensaje de éxito
                this.view.showSuccess('Cotización guardada correctamente');
            } else {
                console.error('❌ FormatoF4Controller: No se pudo guardar la cotización');
                this.view.showError('Error al guardar la cotización');
            }
        } catch (error) {
            console.error('❌ FormatoF4Controller: Error al guardar cotización', error);
            this.view.showError('Error al guardar la cotización: ' + (error.message || 'Error desconocido'));
        }
    }
}

window.FormatoF4Controller = FormatoF4Controller;

