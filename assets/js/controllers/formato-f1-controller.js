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
    // Botón guardar
    const saveBtn = document.getElementById('f1SaveBtn');
    if (saveBtn) {
      saveBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        console.log('🔵 Botón Guardar clickeado');
        this.handleSaveClick();
      });
      console.log('✅ Event listener agregado al botón Guardar');
    } else {
      console.error('❌ ERROR: Botón f1SaveBtn no encontrado en el DOM');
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
    this.subscribe('i2:saved', () => {
      this.refreshItems();
    });

    this.subscribe('i2:deleted', () => {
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

    try {
      const formData = this.view.getFormData();
      if (!formData) {
        console.warn(
          '⚠️ handleSaveClick: getFormData retornó null - Validación falló'
        );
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
    if (!this.currentId) {
      this.view.showError(
        'Debe guardar primero la solicitud antes de agregar ítems'
      );
      return;
    }

    if (this.itemController) {
      this.itemController.showAddModal(this.currentId);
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
      // Actualizar vista previa después de poblar el formulario
      setTimeout(() => {
        if (this.view.updatePreview) {
          this.view.updatePreview();
        }
      }, 100);
    }
  }

  /**
   * Refresca la tabla de ítems
   */
  refreshItems() {
    if (!this.currentId) {
      this.view.setItems([]);
      return;
    }

    const items = this.itemService.getByF1Id(this.currentId);
    this.view.setItems(items);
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
      if (this.currentId) {
        console.log('🔄 handleSave: Actualizando registro...');
        result = this.service.update(this.currentId, data);
        console.log('🔄 handleSave: Resultado de update:', result);
      } else {
        console.log('➕ handleSave: Creando nuevo registro...');
        result = this.service.create(data);
        console.log('➕ handleSave: Resultado de create:', result);
        if (result) {
          this.currentId = result.id;
          console.log('✅ handleSave: ID asignado:', this.currentId);
          this.emit('f1:loaded', result);
        }
      }

      if (result) {
        console.log('✅ handleSave: Guardado exitoso, actualizando vista...');
        this.view.showSuccess('Solicitud guardada correctamente');

        // Refrescar la vista con los datos guardados
        this.refresh();
        this.refreshItems();

        // Forzar actualización de la vista previa después de un pequeño delay
        setTimeout(() => {
          if (this.view && this.view.updatePreview) {
            this.view.updatePreview();
            // Asegurar que la vista previa se muestre
            const previewContent = document.getElementById('f1PreviewContent');
            const previewAlert = document.getElementById('previewAlert');
            if (previewContent) {
              previewContent.style.display = 'block';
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
