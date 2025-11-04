/**
 * FormatoF6Model - Modelo para Orden de Compra (F6)
 */
class FormatoF6Model {
    constructor() {
        this.name = 'FormatoF6';
        this.validator = window.Validator;
    }

    /**
     * Valida los datos de la orden de compra F6
     * @param {Object} data - Datos a validar
     * @returns {Object} { valid: boolean, message: string }
     */
    validate(data) {
        const rules = {
            f1Id: [
                (v) => this.validator.required(v, 'ID del F1')
            ],
            proveedor: [
                (v) => this.validator.required(v, 'Proveedor')
            ],
            fechaOrden: [
                (v) => this.validator.required(v, 'Fecha de orden')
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
            f1Id: data.f1Id || '',
            proveedor: (data.proveedor || '').trim(),
            nit: (data.nit || '').trim(),
            direccion: (data.direccion || '').trim(),
            contacto: (data.contacto || '').trim(),
            fechaOrden: data.fechaOrden || new Date().toISOString().split('T')[0],
            fechaCreacion: data.fechaCreacion || new Date().toISOString()
        };

        return prepared;
    }

    /**
     * Crea un objeto F6 con valores por defecto
     * @param {string} f1Id - ID del F1 al que pertenece
     * @returns {Object} Objeto F6 vacío
     */
    createDefault(f1Id) {
        return {
            f1Id: f1Id,
            proveedor: '',
            nit: '',
            direccion: '',
            contacto: '',
            fechaOrden: new Date().toISOString().split('T')[0],
            fechaCreacion: new Date().toISOString()
        };
    }
}

window.FormatoF6Model = FormatoF6Model;

