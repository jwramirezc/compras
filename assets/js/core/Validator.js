/**
 * Validator - Validación genérica y reutilizable
 */
class Validator {
    /**
     * Valida que un campo no esté vacío
     * @param {*} value - Valor a validar
     * @param {string} fieldName - Nombre del campo (para mensajes)
     * @returns {Object} { valid: boolean, message: string }
     */
    static required(value, fieldName = 'Campo') {
        if (value === null || value === undefined || value === '') {
            return {
                valid: false,
                message: `${fieldName} es obligatorio`
            };
        }
        if (typeof value === 'string' && value.trim() === '') {
            return {
                valid: false,
                message: `${fieldName} no puede estar vacío`
            };
        }
        return { valid: true };
    }

    /**
     * Valida que un valor sea un número positivo
     * @param {*} value - Valor a validar
     * @param {string} fieldName - Nombre del campo
     * @returns {Object} { valid: boolean, message: string }
     */
    static positiveNumber(value, fieldName = 'Campo') {
        const num = parseFloat(value);
        if (isNaN(num)) {
            return {
                valid: false,
                message: `${fieldName} debe ser un número válido`
            };
        }
        if (num <= 0) {
            return {
                valid: false,
                message: `${fieldName} debe ser un número positivo`
            };
        }
        return { valid: true };
    }

    /**
     * Valida que un valor sea un entero positivo
     * @param {*} value - Valor a validar
     * @param {string} fieldName - Nombre del campo
     * @returns {Object} { valid: boolean, message: string }
     */
    static positiveInteger(value, fieldName = 'Campo') {
        const num = parseInt(value);
        if (isNaN(num) || num <= 0) {
            return {
                valid: false,
                message: `${fieldName} debe ser un número entero positivo`
            };
        }
        if (num !== parseFloat(value)) {
            return {
                valid: false,
                message: `${fieldName} debe ser un número entero`
            };
        }
        return { valid: true };
    }

    /**
     * Valida formato de moneda (acepta números positivos)
     * @param {*} value - Valor a validar
     * @param {string} fieldName - Nombre del campo
     * @returns {Object} { valid: boolean, message: string }
     */
    static currency(value, fieldName = 'Campo') {
        return this.positiveNumber(value, fieldName);
    }

    /**
     * Valida que un valor esté en una lista de opciones permitidas
     * @param {*} value - Valor a validar
     * @param {Array} allowedValues - Valores permitidos
     * @param {string} fieldName - Nombre del campo
     * @returns {Object} { valid: boolean, message: string }
     */
    static in(value, allowedValues, fieldName = 'Campo') {
        if (!allowedValues.includes(value)) {
            return {
                valid: false,
                message: `${fieldName} debe ser uno de los valores permitidos`
            };
        }
        return { valid: true };
    }

    /**
     * Valida longitud mínima de una cadena
     * @param {string} value - Valor a validar
     * @param {number} minLength - Longitud mínima
     * @param {string} fieldName - Nombre del campo
     * @returns {Object} { valid: boolean, message: string }
     */
    static minLength(value, minLength, fieldName = 'Campo') {
        if (typeof value !== 'string') {
            return {
                valid: false,
                message: `${fieldName} debe ser texto`
            };
        }
        if (value.trim().length < minLength) {
            return {
                valid: false,
                message: `${fieldName} debe tener al menos ${minLength} caracteres`
            };
        }
        return { valid: true };
    }

    /**
     * Valida longitud máxima de una cadena
     * @param {string} value - Valor a validar
     * @param {number} maxLength - Longitud máxima
     * @param {string} fieldName - Nombre del campo
     * @returns {Object} { valid: boolean, message: string }
     */
    static maxLength(value, maxLength, fieldName = 'Campo') {
        if (typeof value !== 'string') {
            return {
                valid: false,
                message: `${fieldName} debe ser texto`
            };
        }
        if (value.length > maxLength) {
            return {
                valid: false,
                message: `${fieldName} no puede exceder ${maxLength} caracteres`
            };
        }
        return { valid: true };
    }

    /**
     * Valida formato de email
     * @param {string} value - Valor a validar
     * @param {string} fieldName - Nombre del campo
     * @returns {Object} { valid: boolean, message: string }
     */
    static email(value, fieldName = 'Campo') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            return {
                valid: false,
                message: `${fieldName} debe ser un email válido`
            };
        }
        return { valid: true };
    }

    /**
     * Valida múltiples reglas para un valor
     * @param {*} value - Valor a validar
     * @param {Array} rules - Array de funciones de validación
     * @returns {Object} { valid: boolean, message: string }
     */
    static validate(value, rules) {
        for (const rule of rules) {
            const result = rule(value);
            if (!result.valid) {
                return result;
            }
        }
        return { valid: true };
    }
}

// Exportar
window.Validator = Validator;
