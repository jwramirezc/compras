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
                (v) => this.validator.required(v, 'Tipo de producto'),
                (v) => this.validator.in(
                    v,
                    ['Acarreos', 'Aseo y cafetería', 'Papelería', 'Mantenimiento', 'Tecnología', 'Otros'],
                    'Tipo de producto'
                )
            ],
            tipoCompra: [
                (v) => this.validator.required(v, 'Tipo de compra'),
                (v) => this.validator.in(
                    v,
                    ['Servicio', 'Insumo', 'Contrato', 'Otro'],
                    'Tipo de compra'
                )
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

        // Validar campo "Otro, ¿cuál?" si tipoCompra es "Otro"
        if (data.tipoCompra === 'Otro') {
            const result = this.validator.required(data.tipoCompraOtro, 'Otro, ¿cuál?');
            if (!result.valid) {
                return result;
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

        // Limpiar campo "Otro" si no aplica
        if (prepared.tipoCompra !== 'Otro') {
            prepared.tipoCompraOtro = null;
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
            tipoCompraOtro: null,
            estado: 'Solicitada',
            observacionesAdicionales: '',
            items: []
        };
    }
}

window.FormatoF1Model = FormatoF1Model;
