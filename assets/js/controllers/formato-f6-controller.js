/**
 * FormatoF6Controller - Controlador para Orden de Compra (F6)
 */
class FormatoF6Controller extends BaseController {
  constructor(
    view,
    f6Service,
    f1Service,
    i2Service,
    f4Service,
    i7Service,
    eventManager
  ) {
    super(view, f6Service, eventManager);
    this.f1Service = f1Service;
    this.i2Service = i2Service;
    this.f4Service = f4Service;
    this.i7Service = i7Service;
    this.currentF1Id = null;
    this.currentF6Id = null;
  }

  /**
   * Inicializa el controlador
   */
  init() {
    super.init();
    this.setupEventListeners();
    console.log('✅ FormatoF6Controller: Inicializado');
  }

  /**
   * Configura los event listeners
   */
  setupEventListeners() {
    // Escuchar cuando se selecciona un formato desde el árbol
    if (this.eventManager) {
      this.eventManager.on('formato:selected', data => {
        if (data && data.formatoId === 'F6') {
          console.log(
            '📢 FormatoF6Controller: Evento formato:selected recibido para F6',
            data
          );
          this.loadF6Data();
        }
      });

      // Escuchar cuando se crea o actualiza un F1
      this.eventManager.on('f1:created', data => {
        if (data && data.f1Id) {
          this.currentF1Id = data.f1Id;
        }
      });

      this.eventManager.on('f1:updated', data => {
        if (data && data.f1Id) {
          this.currentF1Id = data.f1Id;
        }
      });

      // Escuchar cuando se guarda un ítem I7
      this.eventManager.on('i7:saved', data => {
        console.log('📢 FormatoF6Controller: Evento i7:saved recibido', data);
        console.log(
          '📢 FormatoF6Controller: Comparando f6Id - eventF6Id:',
          data?.f6Id,
          'currentF6Id:',
          this.currentF6Id
        );

        // Actualizar currentF6Id si viene en el evento
        if (data && data.f6Id) {
          if (data.f6Id !== this.currentF6Id) {
            console.log(
              '🔄 FormatoF6Controller: Actualizando currentF6Id desde el evento',
              data.f6Id
            );
            this.currentF6Id = data.f6Id;
          }
        }

        // Refrescar siempre que haya un f6Id válido (del evento o del controlador)
        const f6IdToUse = data?.f6Id || this.currentF6Id;
        if (f6IdToUse) {
          console.log(
            '✅ FormatoF6Controller: Refrescando tabla de ítems con f6Id:',
            f6IdToUse
          );
          // Usar setTimeout para asegurar que el modal se haya cerrado y los datos se hayan guardado
          setTimeout(() => {
            this.refreshItems();
            // Asegurar que la vista previa esté visible
            this._ensurePreviewVisible();
          }, 800);
        } else {
          console.warn(
            '⚠️ FormatoF6Controller: Evento i7:saved recibido sin f6Id válido',
            data
          );
          // Intentar buscar el último F6 guardado
          const allF6s = this.service.getAll();
          if (allF6s && allF6s.length > 0) {
            const lastF6 = allF6s[allF6s.length - 1];
            if (lastF6 && lastF6.id) {
              console.log(
                '🔄 FormatoF6Controller: Usando último F6 encontrado',
                lastF6.id
              );
              this.currentF6Id = lastF6.id;
              setTimeout(() => {
                this.refreshItems();
                this._ensurePreviewVisible();
              }, 800);
            }
          }
        }
      });

      // Escuchar cuando se elimina un ítem I7
      this.eventManager.on('i7:deleted', data => {
        if (data && data.f6Id === this.currentF6Id) {
          this.refreshItems();
        }
      });
    }

    // Botón Guardar
    const saveBtn = document.getElementById('f6SaveBtn');
    if (saveBtn) {
      saveBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        this.handleSaveClick();
      });
    }

    // Botón Agregar Ítem
    const addItemBtn = document.getElementById('f6AddItemBtn');
    if (addItemBtn) {
      addItemBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        this.handleAddItemClick();
      });
    }

    // Listener para cambio de proveedor
    if (this.view) {
      this.view.onProveedorChange = proveedor => {
        this.handleProveedorChange(proveedor);
      };
    }
  }

  /**
   * Carga datos de F6 o crea uno nuevo basado en F1
   */
  loadF6Data() {
    console.log('🔵 FormatoF6Controller: Cargando datos de F6');

    // Buscar el último F1 guardado si no hay uno activo
    if (!this.currentF1Id) {
      const allF1s = this.f1Service.getAll();
      if (allF1s && allF1s.length > 0) {
        const lastF1 = allF1s[allF1s.length - 1];
        this.currentF1Id = lastF1.id;
        console.log(
          '📋 FormatoF6Controller: Usando último F1 encontrado',
          this.currentF1Id
        );
      } else {
        console.warn('⚠️ FormatoF6Controller: No se encontró ningún F1');
        this.view.showError(
          'No se encontró ninguna solicitud de compra (F1). Por favor, cree primero una solicitud.'
        );
        return;
      }
    }

    // Buscar F6 existente para este F1
    const existingF6s = this.service.getByF1Id(this.currentF1Id);
    let f6Data = null;

    if (existingF6s && existingF6s.length > 0) {
      // Usar el último F6 creado
      f6Data = existingF6s[existingF6s.length - 1];
      this.currentF6Id = f6Data.id;
      console.log(
        '📋 FormatoF6Controller: F6 existente encontrado',
        this.currentF6Id
      );
    } else {
      // Crear F6 nuevo con datos por defecto
      const model = new FormatoF6Model();
      f6Data = model.createDefault(this.currentF1Id);
      console.log('📋 FormatoF6Controller: Creando nuevo F6');
    }

    // Cargar datos de F1 y F4
    const f1Data = this.f1Service.getById(this.currentF1Id);
    if (!f1Data) {
      console.error(
        '❌ FormatoF6Controller: No se encontró F1 con ID',
        this.currentF1Id
      );
      this.view.showError('No se encontró la solicitud de compra asociada.');
      return;
    }

    // Obtener ítems I2 y cotizaciones F4
    const items = this.i2Service.getByF1Id(this.currentF1Id);
    const cotizaciones = this.f4Service.getByF1Id(
      this.currentF1Id,
      this.i2Service
    );

    // Obtener proveedores únicos de F4
    const proveedores = this._getProveedoresFromF4(cotizaciones);
    this.view.populateProveedores(proveedores);

    // Poblar formulario con datos de F6
    this.view.populateForm(f6Data);

    // Cargar ítems I7 si existe el F6
    if (f6Data && f6Data.id) {
      this.currentF6Id = f6Data.id;
      this.refreshItems();
    }

    console.log('✅ FormatoF6Controller: Datos cargados correctamente');
  }

  /**
   * Obtiene proveedores únicos de las cotizaciones F4
   * @param {Array} cotizaciones - Array de cotizaciones
   * @returns {Array} Array de proveedores únicos
   * @private
   */
  _getProveedoresFromF4(cotizaciones) {
    const proveedoresMap = new Map();

    if (cotizaciones && Array.isArray(cotizaciones)) {
      cotizaciones.forEach(cot => {
        if (cot.proveedor && !proveedoresMap.has(cot.proveedor)) {
          proveedoresMap.set(cot.proveedor, {
            proveedor: cot.proveedor,
            nit: cot.nit || '',
            direccion: cot.direccion || '',
            contacto: cot.contacto || '',
          });
        }
      });
    }

    return Array.from(proveedoresMap.values());
  }

  /**
   * Maneja el cambio de proveedor
   * @param {string} proveedor - Nombre del proveedor seleccionado
   */
  handleProveedorChange(proveedor) {
    if (!proveedor) return;

    // Buscar datos del proveedor en F4
    const cotizaciones = this.f4Service.getByF1Id(
      this.currentF1Id,
      this.i2Service
    );
    const proveedorData = cotizaciones.find(cot => cot.proveedor === proveedor);

    if (proveedorData) {
      this.view.loadProveedorData({
        nit: proveedorData.nit || '',
        direccion: proveedorData.direccion || '',
        contacto: proveedorData.contacto || '',
      });
    }
  }

  /**
   * Maneja el clic en el botón Guardar
   */
  handleSaveClick() {
    console.log('🔵 FormatoF6Controller: Guardar F6');

    const form = document.getElementById('f6Form');
    if (!form) {
      console.error('❌ FormatoF6Controller: No se encontró el formulario');
      return;
    }

    // Validar formulario
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      console.error('❌ FormatoF6Controller: El formulario no es válido');
      return;
    }

    // Obtener datos del formulario
    const formData = this.view.getFormData();
    formData.f1Id = this.currentF1Id;

    console.log('📋 FormatoF6Controller: Datos del formulario', formData);

    // Guardar
    this.handleSave(formData);
  }

  /**
   * Maneja el guardado de F6
   * @param {Object} data - Datos del formulario
   */
  handleSave(data) {
    console.log('🔵 FormatoF6Controller: Guardando F6', data);

    try {
      let saved = null;
      const isNewRecord = !this.currentF6Id;

      if (isNewRecord) {
        // Crear nuevo F6
        saved = this.service.create(data);
        if (saved && saved.id) {
          this.currentF6Id = saved.id;
          console.log(
            '✅ FormatoF6Controller: F6 creado correctamente',
            saved.id
          );
        }
      } else {
        // Actualizar F6 existente
        saved = this.service.update(this.currentF6Id, data);
        console.log(
          '✅ FormatoF6Controller: F6 actualizado correctamente',
          this.currentF6Id
        );
      }

      if (saved) {
        // Actualizar vista previa
        setTimeout(() => {
          this.view.updatePreview(data, true);
          const previewContent = document.getElementById('f6PreviewContent');
          if (previewContent) {
            previewContent.setAttribute('style', 'display: block !important;');
          }

          // Refrescar ítems después de guardar el F6
          this.refreshItems();
        }, 200);

        // Emitir evento
        if (this.eventManager) {
          if (isNewRecord) {
            this.eventManager.emit('f6:created', {
              f6Id: saved.id,
              f1Id: this.currentF1Id,
            });
          } else {
            this.eventManager.emit('f6:updated', {
              f6Id: this.currentF6Id,
              f1Id: this.currentF1Id,
            });
          }
        }

        // Mostrar mensaje de éxito
        this.view.showSuccess('Orden de compra guardada correctamente');
      } else {
        console.error('❌ FormatoF6Controller: No se pudo guardar el F6');
        this.view.showError('Error al guardar la orden de compra');
      }
    } catch (error) {
      console.error('❌ FormatoF6Controller: Error al guardar F6', error);
      this.view.showError(
        'Error al guardar la orden de compra: ' +
          (error.message || 'Error desconocido')
      );
    }
  }

  /**
   * Maneja el clic en el botón Agregar Ítem
   */
  handleAddItemClick() {
    console.log('🔵 FormatoF6Controller: Agregar Ítem I7');

    // Si no hay F6 guardado, crear uno primero con datos mínimos
    if (!this.currentF6Id) {
      // Obtener datos básicos del formulario
      const formData = this.view.getFormData();
      if (!formData.proveedor || !formData.fechaOrden) {
        this.view.showError(
          'Por favor, complete al menos el proveedor y la fecha de orden antes de agregar ítems.'
        );
        return;
      }

      // Guardar F6 primero
      formData.f1Id = this.currentF1Id;
      const saved = this.service.create(formData);
      if (saved && saved.id) {
        this.currentF6Id = saved.id;
        console.log(
          '✅ FormatoF6Controller: F6 creado automáticamente',
          this.currentF6Id
        );
      } else {
        this.view.showError(
          'Error al crear la orden de compra. Por favor, intente de nuevo.'
        );
        return;
      }
    }

    // Emitir evento para abrir modal de I7
    if (this.eventManager) {
      console.log('📢 FormatoF6Controller: Emitiendo evento i7:showAddModal', {
        f6Id: this.currentF6Id,
        f1Id: this.currentF1Id,
      });
      this.eventManager.emit('i7:showAddModal', {
        f6Id: this.currentF6Id,
        f1Id: this.currentF1Id,
      });
    }
  }

  /**
   * Actualiza la lista de ítems I7
   */
  refreshItems() {
    console.log('🔵 FormatoF6Controller.refreshItems: Iniciando...');
    console.log(
      '🔵 FormatoF6Controller.refreshItems: currentF6Id:',
      this.currentF6Id
    );

    // Si no hay currentF6Id, intentar obtenerlo del último F6 guardado
    if (!this.currentF6Id) {
      console.warn(
        '⚠️ FormatoF6Controller: No hay currentF6Id, buscando último F6 guardado'
      );
      const allF6s = this.service.getAll();
      console.log(
        '🔵 FormatoF6Controller: Todos los F6s encontrados:',
        allF6s.length
      );

      if (allF6s && allF6s.length > 0) {
        // Buscar el F6 más reciente que coincida con el F1 actual
        const f6sForF1 = this.currentF1Id
          ? allF6s.filter(f6 => f6.f1Id === this.currentF1Id)
          : allF6s;
        console.log(
          '🔵 FormatoF6Controller: F6s para F1 actual:',
          f6sForF1.length
        );

        if (f6sForF1.length > 0) {
          const lastF6 = f6sForF1[f6sForF1.length - 1];
          if (lastF6 && lastF6.id) {
            console.log(
              '🔄 FormatoF6Controller: Usando último F6 encontrado',
              lastF6.id
            );
            this.currentF6Id = lastF6.id;
          }
        } else {
          // Si no hay F6 para el F1 actual, usar el último F6 en general
          const lastF6 = allF6s[allF6s.length - 1];
          if (lastF6 && lastF6.id) {
            console.log(
              '🔄 FormatoF6Controller: Usando último F6 general',
              lastF6.id
            );
            this.currentF6Id = lastF6.id;
          }
        }
      }

      // Si aún no hay currentF6Id, no podemos refrescar
      if (!this.currentF6Id) {
        console.error(
          '❌ FormatoF6Controller: No se pudo obtener un f6Id válido'
        );
        return;
      }
    }

    console.log(
      '🔵 FormatoF6Controller: Actualizando ítems I7 para F6',
      this.currentF6Id
    );

    const items = this.i7Service.getByF6Id(this.currentF6Id);
    console.log(
      '📋 FormatoF6Controller: Ítems encontrados',
      items.length,
      items
    );
    console.log('📋 FormatoF6Controller: Detalle de ítems:', items);

    if (!this.view) {
      console.error('❌ FormatoF6Controller: La vista no está disponible');
      return;
    }

    // Actualizar la tabla en la vista previa
    console.log(
      '🔵 FormatoF6Controller: Llamando view.setItems() con',
      items.length,
      'ítem(s)'
    );
    this.view.setItems(items);
    console.log(
      '✅ FormatoF6Controller: view.setItems() llamado correctamente'
    );

    // Asegurar que la vista previa esté visible siempre que haya ítems o datos
    this._ensurePreviewVisible();

    // Verificar que la tabla se actualizó correctamente después de un delay
    setTimeout(() => {
      const previewTableBody = document.getElementById('previewItemsTableBody');
      if (previewTableBody) {
        const rows = previewTableBody.querySelectorAll('tr');
        console.log(
          '✅ FormatoF6Controller: Tabla de vista previa tiene',
          rows.length,
          'fila(s)'
        );

        // Verificar que los ítems se renderizaron correctamente
        if (items && items.length > 0) {
          const dataRows = Array.from(rows).filter(
            row => !row.querySelector('td[colspan]')
          );
          console.log(
            '✅ FormatoF6Controller: Filas con datos:',
            dataRows.length
          );

          if (dataRows.length === 0) {
            console.warn(
              '⚠️ FormatoF6Controller: No se encontraron filas con datos, intentando renderizar de nuevo'
            );
            // Intentar renderizar de nuevo
            this.view.setItems(items);
          }
        }

        // Forzar actualización visual
        previewTableBody.offsetHeight;
      } else {
        console.error(
          '❌ FormatoF6Controller: No se encontró previewItemsTableBody en el DOM'
        );
        // Intentar buscar en el contenedor de vista previa
        const previewContent = document.getElementById('f6PreviewContent');
        if (previewContent) {
          const tbody = previewContent.querySelector('#previewItemsTableBody');
          if (tbody) {
            console.log(
              '✅ FormatoF6Controller: previewItemsTableBody encontrado en previewContent'
            );
            // Forzar renderización de nuevo
            this.view.setItems(items);
          }
        }
      }
    }, 200);
  }

  /**
   * Asegura que la vista previa esté visible
   * @private
   */
  _ensurePreviewVisible() {
    const previewAlert = document.getElementById('f6PreviewAlert');
    const previewContent = document.getElementById('f6PreviewContent');

    if (previewAlert && previewContent) {
      previewAlert.style.display = 'none';
      previewContent.setAttribute('style', 'display: block !important;');
      console.log('✅ FormatoF6Controller: Vista previa forzada a visible');
    }
  }

  /**
   * Refresca la vista
   */
  refresh() {
    this.loadF6Data();
  }
}

window.FormatoF6Controller = FormatoF6Controller;
