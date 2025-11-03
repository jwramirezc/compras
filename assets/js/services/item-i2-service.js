/**
 * ItemI2Service - Servicio para Ítem Solicitado (I2)
 */
class ItemI2Service extends BaseService {
    constructor() {
        const model = new ItemI2Model();
        super(model, 'I2_');
    }

    /**
     * Obtiene todos los ítems asociados a un F1
     * @param {string} f1Id - ID del F1
     * @returns {Array} Array de ítems
     */
    getByF1Id(f1Id) {
        try {
            const allItems = this.getAll();
            return allItems.filter(item => item.f1Id === f1Id);
        } catch (error) {
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'getByF1Id', f1Id });
            }
            return [];
        }
    }

    /**
     * Elimina todos los ítems de un F1
     * @param {string} f1Id - ID del F1
     * @returns {number} Cantidad de ítems eliminados
     */
    deleteByF1Id(f1Id) {
        try {
            const items = this.getByF1Id(f1Id);
            let deletedCount = 0;

            items.forEach(item => {
                if (this.delete(item.id)) {
                    deletedCount++;
                }
            });

            return deletedCount;
        } catch (error) {
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'deleteByF1Id', f1Id });
            }
            return 0;
        }
    }
}

window.ItemI2Service = ItemI2Service;
