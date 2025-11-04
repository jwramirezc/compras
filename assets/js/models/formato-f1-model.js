/**
 * FormatoF1Model - Modelo para Solicitud de Compra (F1)
 */
class FormatoF1Model {
  constructor() {
    this.name = 'FormatoF1';
    this.validator = window.Validator;
  }

  /**
   * Genera un radicado automático
   * @param {string|Date} fechaSolicitud - Fecha de solicitud (opcional, usa fecha actual si no se proporciona)
   * @returns {string} Radicado generado (SC-#####-AAAA)
   */
  generateRadicado(fechaSolicitud = null) {
    // Generar un número aleatorio de 5 dígitos (10000 a 99999)
    const random = Math.floor(Math.random() * 90000) + 10000;

    // Obtener el año de la fecha de solicitud
    let year;
    if (fechaSolicitud) {
      const date =
        fechaSolicitud instanceof Date
          ? fechaSolicitud
          : new Date(fechaSolicitud);
      year = date.getFullYear();
    } else {
      // Si no hay fecha, usar el año actual
      year = new Date().getFullYear();
    }

    return `SC-${random}-${year}`;
  }

  /**
   * Obtiene el nombre del usuario activo (simulado)
   * @returns {string} Nombre del usuario
   */
  getCurrentUser() {
    // Simulación - en producción se obtendría del sistema de autenticación
    try {
      let StorageManagerClass = null;
      if (typeof window !== 'undefined' && window.StorageManager) {
        StorageManagerClass = window.StorageManager;
      } else if (typeof StorageManager !== 'undefined') {
        StorageManagerClass = StorageManager;
      }
      
      if (StorageManagerClass) {
        const storage = new StorageManagerClass();
        if (storage && typeof storage.get === 'function') {
          const user = storage.get('current_user');
          if (user && user.name) {
            return user.name;
          }
        }
      }
    } catch (error) {
      console.warn('Error al obtener usuario del storage:', error);
    }
    return 'Usuario Sistema';
  }

  /**
   * Obtiene el tipo de compra según el tipo de producto seleccionado
   * @param {string} tipoProducto - Tipo de producto seleccionado
   * @returns {string|null} Tipo de compra correspondiente o null
   */
  getTipoCompraByTipoProducto(tipoProducto) {
    if (!tipoProducto) return null;

    // SERVICIO
    const servicioProductos = [
      'Acarreos',
      'Viajes',
      'Mantenimiento servicios',
      'Mantenimiento vehículos',
    ];
    if (servicioProductos.includes(tipoProducto)) {
      return 'Servicio';
    }

    // INSUMO
    const insumoProductos = [
      'Aseo y cafetería',
      'Atención a empleados – Bienestar',
      'Dulcería y licores',
      'Mantenimiento materiales',
    ];
    if (insumoProductos.includes(tipoProducto)) {
      return 'Insumo';
    }

    // COMPRA ELEMENTOS
    const compraElementosProductos = [
      'Lucky puntos',
      'Bonos Promocionales',
      'Electromenores comercial',
      'Elementos de publicidad y mercadeo',
      'Elementos de seguridad',
      'Elementos SST',
      'Elementos tecnológicos',
      'Mantenimiento infraestructura',
      'Promocionales mercadeo',
      'Regalos GH',
      'Útiles y papelería',
    ];
    if (compraElementosProductos.includes(tipoProducto)) {
      return 'Compra Elementos';
    }

    // COMPRA DOTACIÓN
    const compraDotacionProductos = ['Dotación: Compra dotación'];
    if (compraDotacionProductos.includes(tipoProducto)) {
      return 'Compra Dotación';
    }

    // COMPRA GENERAL
    const compraGeneralProductos = ['Donación'];
    if (compraGeneralProductos.includes(tipoProducto)) {
      return 'Compra General';
    }

    // ACTIVO FIJO
    const activoFijoProductos = [
      'Elementos cómputo y electrónica',
      'Mantenimiento maquinaria y equipo',
    ];
    if (activoFijoProductos.includes(tipoProducto)) {
      return 'Activo Fijo';
    }

    return null;
  }

  /**
   * Valida los datos del formulario F1
   * @param {Object} data - Datos a validar
   * @returns {Object} { valid: boolean, message: string }
   */
  validate(data) {
    console.log('🔍 FormatoF1Model.validate: Validando datos:', data);
    
    const rules = {
      nombreSolicitante: [
        v => this.validator.required(v, 'Nombre del solicitante'),
      ],
      fechaSolicitud: [v => this.validator.required(v, 'Fecha de solicitud')],
      areaSolicitud: [v => this.validator.required(v, 'Área de solicitud')],
      presupuestoCompra: [
        v => this.validator.required(v, 'Presupuesto de compra'),
        v => this.validator.currency(v, 'Presupuesto de compra'),
      ],
      tipoProducto: [v => this.validator.required(v, 'Tipo de producto')],
      tipoCompra: [v => this.validator.required(v, 'Tipo de compra')],
    };

    // Validar campos obligatorios
    for (const [field, validators] of Object.entries(rules)) {
      const value = data[field];
      console.log(`🔍 FormatoF1Model.validate: Validando campo "${field}":`, value);
      
      for (const validator of validators) {
        const result = validator(value);
        console.log(`🔍 FormatoF1Model.validate: Resultado de validación para "${field}":`, result);
        
        if (!result.valid) {
          console.error(`❌ FormatoF1Model.validate: Validación falló para "${field}":`, result.message);
          return result;
        }
      }
    }

    console.log('✅ FormatoF1Model.validate: Validación exitosa');
    return { valid: true };
  }

  /**
   * Prepara los datos antes de guardar
   * @param {Object} data - Datos del formulario
   * @returns {Object} Datos preparados
   */
  prepare(data) {
    const prepared = {
      ...data,
      radicado: data.radicado || this.generateRadicado(),
      estado: data.estado || 'Solicitada',
      items: data.items || [],
    };

    // Convertir presupuesto a número
    if (typeof prepared.presupuestoCompra === 'string') {
      prepared.presupuestoCompra = parseFloat(
        prepared.presupuestoCompra.replace(/[^\d.]/g, '')
      );
    }

    return prepared;
  }

  /**
   * Crea un objeto F1 con valores por defecto
   * @returns {Object} Objeto F1 vacío
   */
  createDefault() {
    return {
      radicado: this.generateRadicado(),
      nombreSolicitante: this.getCurrentUser(),
      fechaSolicitud: new Date().toISOString(),
      areaSolicitud: '',
      presupuestoCompra: 0,
      tipoProducto: '',
      tipoCompra: '',
      estado: 'Solicitado',
      observacionesAdicionales: '',
      items: [],
    };
  }
}

window.FormatoF1Model = FormatoF1Model;
