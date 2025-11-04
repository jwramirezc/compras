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
                (v) => this.validator.required(v, 'Producto/Servicio')
            ],
            unidades: [
                (v) => this.validator.required(v, 'Unidades')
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
            productoServicio: data.productoServicio || '',
            especificaciones: data.especificaciones || '',
            unidades: data.unidades || '',
            observaciones: data.observaciones || '',
            adjuntos: data.adjuntos || ''
        };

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
            especificaciones: '',
            unidades: '',
            observaciones: '',
            adjuntos: ''
        };
    }
}

window.ItemI2Model = ItemI2Model;
