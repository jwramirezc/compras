/**
 * FormatoF4Model - Modelo para Cotizaciones (F4)
 */
class FormatoF4Model {
    constructor() {
        this.name = 'FormatoF4';
        this.validator = window.Validator;
    }

    /**
     * Valida los datos de la cotización F4
     * @param {Object} data - Datos a validar
     * @returns {Object} { valid: boolean, message: string }
     */
    validate(data) {
        const rules = {
            proveedor: [
                (v) => this.validator.required(v, 'Proveedor')
            ],
            valorTotalCotizado: [
                (v) => this.validator.required(v, 'Valor total cotizado'),
                (v) => {
                    if (v && isNaN(parseFloat(v))) {
                        return { valid: false, message: 'El valor total cotizado debe ser un número válido' };
                    }
                    if (v && parseFloat(v) <= 0) {
                        return { valid: false, message: 'El valor total cotizado debe ser mayor a cero' };
                    }
                    return { valid: true };
                }
            ],
            tiempoEntregaDias: [
                (v) => this.validator.required(v, 'Tiempo de entrega (días)'),
                (v) => {
                    if (v && isNaN(parseInt(v))) {
                        return { valid: false, message: 'El tiempo de entrega debe ser un número válido' };
                    }
                    if (v && parseInt(v) < 0) {
                        return { valid: false, message: 'El tiempo de entrega no puede ser negativo' };
                    }
                    return { valid: true };
                }
            ],
            condicionPago: [
                (v) => this.validator.required(v, 'Condición de pago (días)'),
                (v) => {
                    if (v && isNaN(parseInt(v))) {
                        return { valid: false, message: 'La condición de pago debe ser un número válido' };
                    }
                    if (v && parseInt(v) < 0) {
                        return { valid: false, message: 'La condición de pago no puede ser negativa' };
                    }
                    return { valid: true };
                }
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
            proveedor: (data.proveedor || '').trim(),
            valorTotalCotizado: data.valorTotalCotizado ? parseFloat(data.valorTotalCotizado) : 0,
            tiempoEntregaDias: data.tiempoEntregaDias ? parseInt(data.tiempoEntregaDias) : 0,
            condicionPago: data.condicionPago ? parseInt(data.condicionPago) : 0,
            fechaCreacion: data.fechaCreacion || new Date().toISOString()
        };

        return prepared;
    }

    /**
     * Crea un objeto F4 con valores por defecto
     * @param {string} i2Id - ID del I2 al que pertenece
     * @returns {Object} Objeto F4 vacío
     */
    createDefault(i2Id) {
        return {
            i2Id: i2Id,
            proveedor: '',
            valorTotalCotizado: 0,
            tiempoEntregaDias: 0,
            condicionPago: 0,
            fechaCreacion: new Date().toISOString()
        };
    }
}

window.FormatoF4Model = FormatoF4Model;

