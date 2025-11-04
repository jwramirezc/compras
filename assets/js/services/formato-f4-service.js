/**
 * FormatoF4Service - Servicio para Cotizaciones (F4)
 */
class FormatoF4Service extends BaseService {
    constructor() {
        const model = new FormatoF4Model();
        super(model, 'F4_');
    }

    /**
     * Obtiene todas las cotizaciones asociadas a un ítem I2
     * @param {string} i2Id - ID del I2
     * @returns {Array} Array de cotizaciones
     */
    getByI2Id(i2Id) {
        try {
            const allCotizaciones = this.getAll();
            return allCotizaciones.filter(cot => cot.i2Id === i2Id);
        } catch (error) {
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'getByI2Id', i2Id });
            }
            return [];
        }
    }

    /**
     * Elimina todas las cotizaciones de un ítem I2
     * @param {string} i2Id - ID del I2
     * @returns {number} Cantidad de cotizaciones eliminadas
     */
    deleteByI2Id(i2Id) {
        try {
            const cotizaciones = this.getByI2Id(i2Id);
            let deletedCount = 0;

            cotizaciones.forEach(cot => {
                if (this.delete(cot.id)) {
                    deletedCount++;
                }
            });

            return deletedCount;
        } catch (error) {
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'deleteByI2Id', i2Id });
            }
            return 0;
        }
    }

    /**
     * Obtiene todas las cotizaciones asociadas a un F1 (a través de sus ítems)
     * @param {string} f1Id - ID del F1
     * @param {ItemI2Service} itemService - Servicio de ítems
     * @returns {Array} Array de cotizaciones
     */
    getByF1Id(f1Id, itemService) {
        try {
            if (!itemService) {
                return [];
            }

            const items = itemService.getByF1Id(f1Id);
            const allCotizaciones = [];

            items.forEach(item => {
                const cotizaciones = this.getByI2Id(item.id);
                allCotizaciones.push(...cotizaciones);
            });

            return allCotizaciones;
        } catch (error) {
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'getByF1Id', f1Id });
            }
            return [];
        }
    }
}

window.FormatoF4Service = FormatoF4Service;

