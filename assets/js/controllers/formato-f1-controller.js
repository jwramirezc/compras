/**
 * FormatoF1Controller - Controlador para Solicitud de Compra (F1)
 */
class FormatoF1Controller extends BaseController {
  constructor(view, service, itemService, itemController, eventManager = null) {
    super(view, service, eventManager);
    this.itemService = itemService;
    this.itemController = itemController;
  }

  /**
   * Configura los listeners de eventos
   */
  setupEventListeners() {
    console.log('🔧 setupEventListeners: Configurando listeners...');

    // Botón guardar
    const saveBtn = document.getElementById('f1SaveBtn');
    console.log('🔧 setupEventListeners: Botón Guardar encontrado:', saveBtn);

    if (saveBtn) {
      // Remover listeners anteriores si existen
      const newSaveBtn = saveBtn.cloneNode(true);
      saveBtn.parentNode.replaceChild(newSaveBtn, saveBtn);
      const actualSaveBtn = document.getElementById('f1SaveBtn');

      actualSaveBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        console.log('🔵 Botón Guardar clickeado - Evento capturado');
        console.log('🔵 Contexto del controlador:', this);
        console.log('🔵 View existe:', !!this.view);
        this.handleSaveClick();
      });
      console.log('✅ Event listener agregado al botón Guardar');
    } else {
      console.error('❌ ERROR: Botón f1SaveBtn no encontrado en el DOM');
      console.error('❌ Buscando botones en el DOM...');
      const allButtons = document.querySelectorAll('button');
      console.log('❌ Botones encontrados:', allButtons.length);
      allButtons.forEach(btn => {
        if (btn.id) {
          console.log(`  - Botón ID: ${btn.id}`);
        }
      });
    }

    // Botón agregar ítem
    const addItemBtn = document.getElementById('f1AddItemBtn');
    if (addItemBtn) {
      addItemBtn.addEventListener('click', () => this.handleAddItemClick());
    }

    // Botón reset
    const resetBtn = document.getElementById('f1ResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => this.handleResetClick());
    }

    // Listeners para botones de ítems (editar/eliminar) - se agregan dinámicamente
    if (this.view && this.view.container) {
      this.view.container.addEventListener('click', e => {
        if (e.target.closest('.edit-item-btn')) {
          const itemId = e.target.closest('.edit-item-btn').dataset.itemId;
          if (itemId && this.itemController) {
            this.itemController.showEditModal(itemId);
          }
        }
        if (e.target.closest('.delete-item-btn')) {
          const itemId = e.target.closest('.delete-item-btn').dataset.itemId;
          if (itemId && this.itemController) {
            this.itemController.handleDelete(itemId);
          }
        }
      });
    }

    // Suscribirse a eventos de ítems
    this.subscribe('i2:saved', (data) => {
      console.log('📢 FormatoF1Controller: Evento i2:saved recibido:', data);
      console.log('📢 FormatoF1Controller: Refrescando tabla de ítems...');
      this.refreshItems();
    });

    this.subscribe('i2:deleted', (data) => {
      console.log('📢 FormatoF1Controller: Evento i2:deleted recibido:', data);
      console.log('📢 FormatoF1Controller: Refrescando tabla de ítems...');
      this.refreshItems();
    });

    // Suscribirse a eventos de F1
    this.subscribe('f1:created', data => {
      if (data && data.id) {
        this.currentId = data.id;
        this.emit('f1:loaded', data);
      }
    });

    this.subscribe('f1:updated', data => {
      if (data && data.id) {
        this.currentId = data.id;
        this.refreshItems();
      }
    });
  }

  /**
   * Maneja el clic del botón guardar
   */
  async handleSaveClick() {
    console.log('🚀 handleSaveClick: Iniciando proceso de guardado');
    console.log('🚀 handleSaveClick: this.view existe:', !!this.view);
    console.log('🚀 handleSaveClick: this.service existe:', !!this.service);

    try {
      if (!this.view) {
        console.error('❌ handleSaveClick: View no está disponible');
        alert('Error: La vista no está disponible');
        return;
      }

      if (!this.view.getFormData) {
        console.error(
          '❌ handleSaveClick: getFormData no está disponible en la vista'
        );
        alert('Error: El método getFormData no está disponible');
        return;
      }

      console.log('📝 handleSaveClick: Llamando a view.getFormData()...');
      const formData = this.view.getFormData();
      console.log('📝 handleSaveClick: Resultado de getFormData:', formData);

      if (!formData) {
        console.warn(
          '⚠️ handleSaveClick: getFormData retornó null - Validación falló'
        );
        alert('Por favor complete todos los campos requeridos');
        return;
      }

      console.log('✅ handleSaveClick: FormData válido, continuando...');

      // Si es nuevo, generar radicado automáticamente
      if (!this.currentId) {
        console.log('🆕 handleSaveClick: Es un registro nuevo');
        const model = new FormatoF1Model();

        // Establecer fecha actual si no existe
        if (!formData.fechaSolicitud) {
          formData.fechaSolicitud = new Date().toISOString();
          console.log(
            '📅 handleSaveClick: Fecha generada:',
            formData.fechaSolicitud
          );
        }

        // Generar radicado con la fecha de solicitud para incluir el año
        formData.radicado = model.generateRadicado(formData.fechaSolicitud);
        formData.estado = 'Solicitado';
        console.log(
          '📋 handleSaveClick: Radicado generado:',
          formData.radicado
        );

        // Autocompletar nombre del solicitante
        if (!formData.nombreSolicitante) {
          formData.nombreSolicitante = model.getCurrentUser();
          console.log(
            '👤 handleSaveClick: Nombre asignado:',
            formData.nombreSolicitante
          );
        }
      } else {
        console.log(
          '🔄 handleSaveClick: Actualizando registro existente, ID:',
          this.currentId
        );
      }

      console.log(
        '💾 handleSaveClick: Llamando a handleSave con datos:',
        formData
      );
      await this.handleSave(formData);
    } catch (error) {
      console.error('❌ handleSaveClick: Error inesperado:', error);
      if (window.ErrorHandler) {
        window.ErrorHandler.handle(error, { action: 'handleSaveClick' });
      }
      this.view.showError('Error al procesar el guardado');
    }
  }

  /**
   * Maneja el clic del botón agregar ítem
   */
  handleAddItemClick() {
    console.log('🔵 handleAddItemClick: Botón Agregar Item clickeado');
    console.log('🔵 handleAddItemClick: currentId:', this.currentId);
    console.log('🔵 handleAddItemClick: itemController existe:', !!this.itemController);
    
    if (!this.currentId) {
      console.warn('⚠️ handleAddItemClick: No hay currentId, debe guardar primero');
      this.view.showError(
        'Debe guardar primero la solicitud antes de agregar ítems'
      );
      return;
    }

    if (this.itemController) {
      console.log('✅ handleAddItemClick: Llamando a showAddModal con f1Id:', this.currentId);
      this.itemController.showAddModal(this.currentId);
    } else {
      console.error('❌ handleAddItemClick: itemController no está disponible');
      this.view.showError('Error: Controlador de items no está disponible');
    }
  }

  /**
   * Maneja el clic del botón reset
   */
  handleResetClick() {
    if (
      confirm(
        '¿Está seguro de que desea crear una nueva solicitud? Se perderán los cambios no guardados.'
      )
    ) {
      this.reset();
    }
  }

  /**
   * Refresca la vista con los datos actuales
   */
  refresh() {
    if (this.currentId) {
      const record = this.service.getById(this.currentId);
      if (record) {
        this.view.populateForm(record);

        // Mostrar vista previa cuando se refresca un registro existente
        setTimeout(() => {
          if (this.view && this.view.updatePreview) {
            this.view.updatePreview(true);

            const previewContent = document.getElementById('f1PreviewContent');
            const previewAlert = document.getElementById('previewAlert');
            if (previewContent) {
              previewContent.style.display = 'block';
              previewContent.style.display = 'block !important';
            }
            if (previewAlert) {
              previewAlert.style.display = 'none';
            }
          }
        }, 100);

        this.refreshItems();
      }
    } else {
      // Cargar valores por defecto
      const model = new FormatoF1Model();
      const defaultData = model.createDefault();

      // Asegurar que la fecha esté en formato correcto para datetime-local
      if (defaultData.fechaSolicitud) {
        const date = new Date(defaultData.fechaSolicitud);
        const localDateTime = new Date(
          date.getTime() - date.getTimezoneOffset() * 60000
        )
          .toISOString()
          .slice(0, 16);
        defaultData.fechaSolicitud = localDateTime;
      }

      // Asegurar que el radicado esté generado con la fecha de solicitud
      if (!defaultData.radicado || defaultData.radicado.trim() === '') {
        defaultData.radicado = model.generateRadicado(
          defaultData.fechaSolicitud
        );
      }

      this.view.populateForm(defaultData);
      // NO actualizar vista previa automáticamente
      // Solo se mostrará después de guardar
    }
  }

  /**
   * Refresca la tabla de ítems
   */
  refreshItems() {
    console.log('🔵 FormatoF1Controller.refreshItems: Iniciando...');
    console.log('🔵 FormatoF1Controller.refreshItems: currentId:', this.currentId);
    
    if (!this.currentId) {
      console.log('⚠️ FormatoF1Controller.refreshItems: No hay currentId, limpiando tabla');
      this.view.setItems([]);
      return;
    }

    console.log('🔵 FormatoF1Controller.refreshItems: Obteniendo ítems para F1:', this.currentId);
    const items = this.itemService.getByF1Id(this.currentId);
    console.log('✅ FormatoF1Controller.refreshItems: Ítems obtenidos:', items.length);
    console.log('📋 FormatoF1Controller.refreshItems: Detalle de ítems:', items);
    
    this.view.setItems(items);
    console.log('✅ FormatoF1Controller.refreshItems: Tabla actualizada con', items.length, 'ítem(s)');
  }

  /**
   * Sobrescribe handleSave para refrescar ítems después de guardar
   */
  async handleSave(data) {
    console.log(
      '💾 handleSave: Iniciando guardado, currentId:',
      this.currentId
    );

    try {
      let result;
      const isNewRecord = !this.currentId; // Guardar si es un nuevo registro antes de crear

      if (this.currentId) {
        console.log('🔄 handleSave: Actualizando registro...');
        result = this.service.update(this.currentId, data);
        console.log('🔄 handleSave: Resultado de update:', result);
      } else {
        console.log('➕ handleSave: Creando nuevo registro...');
        console.log('➕ handleSave: Datos a guardar:', data);
        result = this.service.create(data);
        console.log('➕ handleSave: Resultado de create:', result);
        if (result) {
          this.currentId = result.id;
          console.log('✅ handleSave: ID asignado:', this.currentId);
          this.emit('f1:loaded', result);

          // Verificar guardado en localStorage inmediatamente
          const savedRecord = this.service.getById(result.id);
          if (savedRecord) {
            console.log(
              '✅ handleSave: Registro guardado exitosamente en localStorage:',
              savedRecord
            );
          } else {
            console.error(
              '❌ handleSave: Error - El registro no se encontró en localStorage después de crear'
            );
          }
        }
      }

      if (result) {
        console.log('✅ handleSave: Guardado exitoso, actualizando vista...');

        // Mostrar mensaje de éxito según si es creación o actualización
        if (isNewRecord) {
          // Es una nueva solicitud creada
          this.view.showSuccess('Solicitud de Compra Creada.');
        } else {
          // Es una actualización
          this.view.showSuccess('Solicitud guardada correctamente');
        }

        // Verificar que los datos se guardaron en localStorage
        console.log('💾 Verificando guardado en localStorage...');
        const savedRecords = this.service.getAll();
        console.log(
          '💾 Registros guardados en localStorage:',
          savedRecords.length
        );
        if (result.id) {
          const savedRecord = this.service.getById(result.id);
          if (savedRecord) {
            console.log('✅ Registro verificado en localStorage:', savedRecord);
          } else {
            console.warn(
              '⚠️ El registro no se encontró en localStorage después de guardar'
            );
          }
        }

        // Emitir eventos para que otros componentes puedan escuchar
        if (this.eventManager) {
          if (isNewRecord) {
            this.eventManager.emit('f1:created', { f1Id: result.id });
          } else {
            this.eventManager.emit('f1:updated', { f1Id: result.id });
          }
        }

        // Refrescar la vista con los datos guardados
        this.refresh();
        this.refreshItems();

        // Forzar actualización y mostrar la vista previa después de un pequeño delay
        setTimeout(() => {
          if (this.view && this.view.updatePreview) {
            // Llamar a updatePreview con forceShow=true para mostrar la vista previa
            this.view.updatePreview(true);

            // Asegurar que la vista previa se muestre
            const previewContent = document.getElementById('f1PreviewContent');
            const previewAlert = document.getElementById('previewAlert');
            if (previewContent) {
              previewContent.setAttribute(
                'style',
                'display: block !important;'
              );
            }
            if (previewAlert) {
              previewAlert.style.display = 'none';
            }
          }
        }, 200);
      } else {
        console.error('❌ handleSave: No se obtuvo resultado del guardado');
        this.view.showError('Error al guardar la solicitud');
      }
    } catch (error) {
      console.error('❌ handleSave: Error inesperado:', error);
      if (window.ErrorHandler) {
        window.ErrorHandler.handle(error, { action: 'handleSave', data });
      }
      this.view.showError('Error inesperado al guardar');
    }
  }

  /**
   * Carga un registro para edición
   * @param {string} id - ID del registro
   */
  loadRecord(id) {
    const record = this.service.getById(id);
    if (record) {
      this.currentId = id;
      this.view.populateForm(record);

      // Mostrar vista previa cuando se carga un registro existente
      setTimeout(() => {
        if (this.view && this.view.updatePreview) {
          this.view.updatePreview(true);

          const previewContent = document.getElementById('f1PreviewContent');
          const previewAlert = document.getElementById('previewAlert');
          if (previewContent) {
            previewContent.style.display = 'block';
            previewContent.style.display = 'block !important';
          }
          if (previewAlert) {
            previewAlert.style.display = 'none';
          }
        }
      }, 100);

      this.refreshItems();
      this.emit('f1:loaded', record);
    } else {
      this.view.showError('Solicitud no encontrada');
    }
  }

  /**
   * Resetea el controlador
   */
  reset() {
    this.currentId = null;
    this.view.resetForm();
    this.view.setItems([]);
  }
}

window.FormatoF1Controller = FormatoF1Controller;
