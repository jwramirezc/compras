/**
 * ItemI7Controller - Controlador para Ítem de Orden de Compra (I7)
 */
class ItemI7Controller extends BaseController {
    constructor(view, i7Service, f4Service, i2Service, eventManager) {
        super(view, i7Service, eventManager);
        this.f4Service = f4Service;
        this.i2Service = i2Service;
        this.currentF6Id = null;
        this.currentF1Id = null;
    }

    /**
     * Inicializa el controlador
     */
    init() {
        super.init();
        this.setupEventListeners();
        console.log('✅ ItemI7Controller: Inicializado');
    }

    /**
     * Configura los event listeners
     */
    setupEventListeners() {
        // Escuchar cuando se debe mostrar el modal
        if (this.eventManager) {
            this.eventManager.on('i7:showAddModal', (data) => {
                if (data && data.f6Id) {
                    console.log('📢 ItemI7Controller: Evento i7:showAddModal recibido', data);
                    this.showAddModal(data.f6Id, data.f1Id);
                }
            });
        }

        // Botón Guardar
        const saveBtn = document.getElementById('itemI7SaveBtn');
        if (saveBtn) {
            saveBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.handleSaveClick();
            });
        }

        // Listener para cuando se cierra el modal
        const modalElement = document.getElementById('itemI7Modal');
        if (modalElement) {
            modalElement.addEventListener('hidden.bs.modal', () => {
                setTimeout(() => {
                    this.reset();
                    this.view._cleanupModal();
                }, 100);
            });
        }
    }

    /**
     * Muestra el modal para agregar un ítem
     * @param {string} f6Id - ID del F6
     * @param {string} f1Id - ID del F1
     */
    showAddModal(f6Id, f1Id) {
        console.log('🔵 ItemI7Controller: Mostrando modal para agregar ítem I7', { f6Id, f1Id });

        if (!f6Id) {
            console.error('❌ ItemI7Controller: No se proporcionó f6Id');
            alert('Error: No se puede agregar ítem sin una orden de compra guardada.');
            return;
        }

        this.currentF6Id = f6Id;
        this.currentF1Id = f1Id;

        // Obtener bienes/servicios de F4
        const bienesServicios = this._getBienesServiciosFromF4(f1Id);
        console.log('📋 ItemI7Controller: Bienes/servicios obtenidos', bienesServicios.length);
        this.view.populateBienesServicios(bienesServicios);

        // Resetear formulario
        this.reset();

        // Mostrar modal
        setTimeout(() => {
            console.log('🔵 ItemI7Controller: Intentando mostrar modal');
            this.view.show();
            
            // Verificar que el modal se mostró
            setTimeout(() => {
                const modalElement = document.getElementById('itemI7Modal');
                if (modalElement) {
                    const isVisible = modalElement.classList.contains('show') || window.getComputedStyle(modalElement).display !== 'none';
                    console.log('🔵 ItemI7Controller: Modal visible?', isVisible);
                    if (!isVisible) {
                        console.error('❌ ItemI7Controller: El modal no se mostró correctamente');
                        // Intentar mostrar manualmente
                        modalElement.style.display = 'block';
                        modalElement.classList.add('show');
                        document.body.classList.add('modal-open');
                        const backdrop = document.createElement('div');
                        backdrop.className = 'modal-backdrop fade show';
                        document.body.appendChild(backdrop);
                    }
                }
            }, 200);
        }, 100);
    }

    /**
     * Obtiene bienes/servicios de las cotizaciones F4
     * @param {string} f1Id - ID del F1
     * @returns {Array} Array de bienes/servicios
     * @private
     */
    _getBienesServiciosFromF4(f1Id) {
        const bienesServiciosMap = new Map();

        if (!f1Id) return [];

        // Obtener ítems I2 del F1
        const items = this.i2Service.getByF1Id(f1Id);

        // Obtener cotizaciones F4
        const cotizaciones = this.f4Service.getByF1Id(f1Id, this.i2Service);

        // Combinar información de I2 y F4
        items.forEach(item => {
            const key = item.productoServicio || item.id;
            if (key && !bienesServiciosMap.has(key)) {
                // Buscar cotización relacionada para obtener valores
                const cotizacion = cotizaciones.find(cot => cot.i2Id === item.id);
                
                bienesServiciosMap.set(key, {
                    id: key,
                    text: item.productoServicio || 'Sin nombre',
                    bienServicio: item.productoServicio || 'Sin nombre',
                    productoServicio: item.productoServicio || 'Sin nombre',
                    descripcion: item.especificaciones || '',
                    especificaciones: item.especificaciones || '',
                    unidades: item.unidades || '',
                    cantidad: item.unidades || '',
                    valorUnitario: cotizacion ? (cotizacion.valorTotalCotizado || 0) : 0,
                    valorTotalCotizado: cotizacion ? (cotizacion.valorTotalCotizado || 0) : 0
                });
            }
        });

        return Array.from(bienesServiciosMap.values());
    }

    /**
     * Maneja el clic en el botón Guardar
     */
    handleSaveClick() {
        console.log('🔵 ItemI7Controller: Guardar ítem I7');

        const form = document.getElementById('itemI7Form');
        if (!form) {
            console.error('❌ ItemI7Controller: No se encontró el formulario');
            return;
        }

        // Validar formulario
        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            console.error('❌ ItemI7Controller: El formulario no es válido');
            return;
        }

        // Obtener datos del formulario
        const formData = this.view.getFormData();
        
        // Verificar que tenemos f6Id
        if (!this.currentF6Id) {
            console.error('❌ ItemI7Controller: No hay currentF6Id asignado');
            alert('Error: No se puede guardar el ítem sin una orden de compra. Por favor, guarde primero la orden de compra.');
            return;
        }

        formData.f6Id = this.currentF6Id;

        console.log('📋 ItemI7Controller: Datos del formulario', formData);
        console.log('📋 ItemI7Controller: f6Id asignado', formData.f6Id);

        // Guardar
        this.handleSave(formData);
    }

    /**
     * Maneja el guardado del ítem I7
     * @param {Object} data - Datos del formulario
     */
    handleSave(data) {
        console.log('🔵 ItemI7Controller: Guardando ítem I7', data);
        console.log('🔵 ItemI7Controller: currentF6Id', this.currentF6Id);
        console.log('🔵 ItemI7Controller: data.f6Id', data.f6Id);

        // Asegurar que f6Id esté en los datos
        if (!data.f6Id && this.currentF6Id) {
            data.f6Id = this.currentF6Id;
            console.log('✅ ItemI7Controller: f6Id asignado desde currentF6Id', data.f6Id);
        }

        // Validar que f6Id esté presente
        if (!data.f6Id) {
            console.error('❌ ItemI7Controller: No se puede guardar sin f6Id');
            alert('Error: No se puede guardar el ítem sin una orden de compra. Por favor, guarde primero la orden de compra.');
            return;
        }

        try {
            const saved = this.service.create(data);
            
            if (saved) {
                console.log('✅ ItemI7Controller: Ítem I7 guardado correctamente', saved.id);
                console.log('✅ ItemI7Controller: Ítem guardado completo:', saved);
                
                // Verificar que el ítem se guardó en localStorage
                const savedItem = this.service.getById(saved.id);
                if (savedItem) {
                    console.log('✅ ItemI7Controller: Ítem verificado en localStorage:', savedItem);
                } else {
                    console.error('❌ ItemI7Controller: El ítem no se encontró en localStorage después de guardar');
                }
                
                // Emitir evento para que F6 actualice la tabla ANTES de cerrar el modal
                const eventData = {
                    i7Id: saved.id,
                    f6Id: this.currentF6Id || data.f6Id,
                    f1Id: this.currentF1Id
                };
                
                console.log('📢 ItemI7Controller: Emitiendo evento i7:saved con datos:', eventData);
                
                if (this.eventManager) {
                    this.eventManager.emit('i7:saved', eventData);
                    console.log('✅ ItemI7Controller: Evento i7:saved emitido correctamente');
                } else {
                    console.error('❌ ItemI7Controller: eventManager no está disponible');
                }

                // Cerrar modal después de un pequeño delay para permitir que el evento se procese
                setTimeout(() => {
                    this.view.hide();
                    this.reset();
                }, 500);
            } else {
                console.error('❌ ItemI7Controller: No se pudo guardar el ítem I7');
                alert('Error al guardar el ítem');
            }
        } catch (error) {
            console.error('❌ ItemI7Controller: Error al guardar ítem I7', error);
            alert('Error al guardar el ítem: ' + (error.message || 'Error desconocido'));
        }
    }

    /**
     * Resetea el formulario y el estado
     */
    reset() {
        this.view.resetForm();
        // NO resetear currentF6Id y currentF1Id aquí porque pueden ser necesarios
        // para múltiples ítems en la misma sesión
        // this.currentF6Id = null;
        // this.currentF1Id = null;
    }
}

window.ItemI7Controller = ItemI7Controller;

