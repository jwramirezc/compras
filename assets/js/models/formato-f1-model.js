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
     * @returns {string} Radicado generado (F1-AAAA-MMDD-####)
     */
    generateRadicado() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        return `F1-${year}-${month}${day}-${random}`;
    }

    /**
     * Obtiene el nombre del usuario activo (simulado)
     * @returns {string} Nombre del usuario
     */
    getCurrentUser() {
        // Simulación - en producción se obtendría del sistema de autenticación
        const storage = window.StorageManager;
        if (storage) {
            const user = storage.get('current_user');
            if (user) return user.name;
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
            'Mantenimiento vehículos'
        ];
        if (servicioProductos.includes(tipoProducto)) {
            return 'Servicio';
        }

        // INSUMO
        const insumoProductos = [
            'Aseo y cafetería',
            'Atención a empleados – Bienestar',
            'Dulcería y licores',
            'Mantenimiento materiales'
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
            'Útiles y papelería'
        ];
        if (compraElementosProductos.includes(tipoProducto)) {
            return 'Compra Elementos';
        }

        // COMPRA DOTACIÓN
        const compraDotacionProductos = [
            'Dotación: Compra dotación'
        ];
        if (compraDotacionProductos.includes(tipoProducto)) {
            return 'Compra Dotación';
        }

        // COMPRA GENERAL
        const compraGeneralProductos = [
            'Donación'
        ];
        if (compraGeneralProductos.includes(tipoProducto)) {
            return 'Compra General';
        }

        // ACTIVO FIJO
        const activoFijoProductos = [
            'Elementos cómputo y electrónica',
            'Mantenimiento maquinaria y equipo'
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
        const rules = {
            nombreSolicitante: [
                (v) => this.validator.required(v, 'Nombre del solicitante')
            ],
            fechaSolicitud: [
                (v) => this.validator.required(v, 'Fecha de solicitud')
            ],
            areaSolicitud: [
                (v) => this.validator.required(v, 'Área de solicitud')
            ],
            presupuestoCompra: [
                (v) => this.validator.required(v, 'Presupuesto de compra'),
                (v) => this.validator.currency(v, 'Presupuesto de compra')
            ],
            tipoProducto: [
                (v) => this.validator.required(v, 'Tipo de producto')
            ],
            tipoCompra: [
                (v) => this.validator.required(v, 'Tipo de compra')
            ]
        };

        // Validar campos obligatorios
        for (const [field, validators] of Object.entries(rules)) {
            const value = data[field];
            for (const validator of validators) {
                const result = validator(value);
                if (!result.valid) {
                    return result;
                }
            }
        }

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
            items: data.items || []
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
            estado: 'Solicitada',
            observacionesAdicionales: '',
            items: []
        };
    }
}

window.FormatoF1Model = FormatoF1Model;
