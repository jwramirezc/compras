/**
 * FormatoF1Service - Servicio para Solicitud de Compra (F1)
 */
class FormatoF1Service extends BaseService {
    constructor() {
        const model = new FormatoF1Model();
        super(model, 'F1_');
        this.itemService = null; // Se inyectará después
    }

    /**
     * Obtiene todos los ítems asociados a un F1
     * @param {string} f1Id - ID del F1
     * @returns {Array} Array de ítems
     */
    getItems(f1Id) {
        if (!this.itemService) {
            return [];
        }
        return this.itemService.getByF1Id(f1Id);
    }

    /**
     * Calcula el total de los ítems de un F1
     * @param {string} f1Id - ID del F1
     * @returns {number} Total calculado
     */
    calculateTotal(f1Id) {
        const items = this.getItems(f1Id);
        return items.reduce((total, item) => total + (item.valorTotal || 0), 0);
    }
}

window.FormatoF1Service = FormatoF1Service;
