/**
 * ItemI2Model - Modelo para Ítem Solicitado (I2)
 */
class ItemI2Model {
    constructor() {
        this.name = 'ItemI2';
        this.validator = window.Validator;
    }

    /**
     * Valida los datos del ítem I2
     * @param {Object} data - Datos a validar
     * @returns {Object} { valid: boolean, message: string }
     */
    validate(data) {
        const rules = {
            productoServicio: [
                (v) => this.validator.required(v, 'Producto o servicio')
            ],
            cantidad: [
                (v) => this.validator.required(v, 'Cantidad'),
                (v) => this.validator.positiveInteger(v, 'Cantidad')
            ],
            unidadMedida: [
                (v) => this.validator.required(v, 'Unidad de medida'),
                (v) => this.validator.in(
                    v,
                    ['Unidad', 'Caja', 'Metro', 'Litro', 'Otro'],
                    'Unidad de medida'
                )
            ],
            valorUnitario: [
                (v) => this.validator.required(v, 'Valor unitario'),
                (v) => this.validator.currency(v, 'Valor unitario')
            ],
            prioridadCompra: [
                (v) => this.validator.in(
                    v,
                    ['Alta', 'Media', 'Baja'],
                    'Prioridad de compra'
                )
            ],
            estadoItem: [
                (v) => this.validator.in(
                    v,
                    ['Activo', 'Cotizado', 'Aprobado', 'Rechazado'],
                    'Estado del ítem'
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

        // Validar campo "¿Cuál?" si unidadMedida es "Otro"
        if (data.unidadMedida === 'Otro') {
            const result = this.validator.required(data.unidadMedidaOtro, '¿Cuál?');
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
        const cantidad = parseInt(data.cantidad) || 0;
        const valorUnitario = typeof data.valorUnitario === 'string'
            ? parseFloat(data.valorUnitario.replace(/[^\d.]/g, ''))
            : parseFloat(data.valorUnitario) || 0;

        const valorTotal = cantidad * valorUnitario;

        const prepared = {
            ...data,
            cantidad: cantidad,
            valorUnitario: valorUnitario,
            valorTotal: valorTotal,
            prioridadCompra: data.prioridadCompra || 'Media',
            estadoItem: data.estadoItem || 'Activo'
        };

        // Limpiar campo "Otro" si no aplica
        if (prepared.unidadMedida !== 'Otro') {
            prepared.unidadMedidaOtro = null;
        }

        return prepared;
    }

    /**
     * Crea un objeto I2 con valores por defecto
     * @param {string} f1Id - ID del F1 al que pertenece
     * @returns {Object} Objeto I2 vacío
     */
    createDefault(f1Id) {
        return {
            f1Id: f1Id,
            productoServicio: '',
            descripcionDetallada: '',
            cantidad: 1,
            unidadMedida: 'Unidad',
            unidadMedidaOtro: null,
            valorUnitario: 0,
            valorTotal: 0,
            proveedorSugerido: '',
            prioridadCompra: 'Media',
            estadoItem: 'Activo',
            observaciones: ''
        };
    }
}

window.ItemI2Model = ItemI2Model;
