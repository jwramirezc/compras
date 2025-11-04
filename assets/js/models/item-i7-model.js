/**
 * ItemI7Model - Modelo para Ítem de Orden de Compra (I7)
 */
class ItemI7Model {
    constructor() {
        this.name = 'ItemI7';
        this.validator = window.Validator;
    }

    /**
     * Valida los datos del ítem I7
     * @param {Object} data - Datos a validar
     * @returns {Object} { valid: boolean, message: string }
     */
    validate(data) {
        const rules = {
            f6Id: [
                (v) => this.validator.required(v, 'ID del F6')
            ],
            bienServicio: [
                (v) => this.validator.required(v, 'Bien o Servicio')
            ],
            cantidad: [
                (v) => this.validator.required(v, 'Cantidad'),
                (v) => {
                    if (v && isNaN(parseFloat(v))) {
                        return { valid: false, message: 'La cantidad debe ser un número válido' };
                    }
                    if (v && parseFloat(v) <= 0) {
                        return { valid: false, message: 'La cantidad debe ser mayor a cero' };
                    }
                    return { valid: true };
                }
            ],
            valorUnitario: [
                (v) => this.validator.required(v, 'Valor unitario'),
                (v) => {
                    if (v && isNaN(parseFloat(v))) {
                        return { valid: false, message: 'El valor unitario debe ser un número válido' };
                    }
                    if (v && parseFloat(v) <= 0) {
                        return { valid: false, message: 'El valor unitario debe ser mayor a cero' };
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
        const cantidad = data.cantidad ? parseFloat(data.cantidad) : 0;
        const valorUnitario = data.valorUnitario ? parseFloat(data.valorUnitario) : 0;
        const valorTotal = cantidad * valorUnitario;

        const prepared = {
            ...data,
            f6Id: data.f6Id || '',
            bienServicio: (data.bienServicio || '').trim(),
            descripcion: (data.descripcion || '').trim(),
            cantidad: cantidad,
            valorUnitario: valorUnitario,
            valorTotal: valorTotal,
            fechaCreacion: data.fechaCreacion || new Date().toISOString()
        };

        return prepared;
    }

    /**
     * Crea un objeto I7 con valores por defecto
     * @param {string} f6Id - ID del F6 al que pertenece
     * @returns {Object} Objeto I7 vacío
     */
    createDefault(f6Id) {
        return {
            f6Id: f6Id,
            bienServicio: '',
            descripcion: '',
            cantidad: 0,
            valorUnitario: 0,
            valorTotal: 0,
            fechaCreacion: new Date().toISOString()
        };
    }
}

window.ItemI7Model = ItemI7Model;

