/**
 * ItemI7Service - Servicio para Ítem de Orden de Compra (I7)
 */
class ItemI7Service extends BaseService {
    constructor() {
        const model = new ItemI7Model();
        super(model, 'I7_');
    }

    /**
     * Obtiene todos los ítems asociados a un F6
     * @param {string} f6Id - ID del F6
     * @returns {Array} Array de ítems
     */
    getByF6Id(f6Id) {
        try {
            const allItems = this.getAll();
            return allItems.filter(item => item.f6Id === f6Id);
        } catch (error) {
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'getByF6Id', f6Id });
            }
            return [];
        }
    }

    /**
     * Elimina todos los ítems de un F6
     * @param {string} f6Id - ID del F6
     * @returns {number} Cantidad de ítems eliminados
     */
    deleteByF6Id(f6Id) {
        try {
            const items = this.getByF6Id(f6Id);
            let deletedCount = 0;

            items.forEach(item => {
                if (this.delete(item.id)) {
                    deletedCount++;
                }
            });

            return deletedCount;
        } catch (error) {
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'deleteByF6Id', f6Id });
            }
            return 0;
        }
    }
}

window.ItemI7Service = ItemI7Service;

