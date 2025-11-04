/**
 * FormatoF6Service - Servicio para Orden de Compra (F6)
 */
class FormatoF6Service extends BaseService {
    constructor() {
        const model = new FormatoF6Model();
        super(model, 'F6_');
    }

    /**
     * Obtiene todas las órdenes de compra asociadas a un F1
     * @param {string} f1Id - ID del F1
     * @returns {Array} Array de órdenes de compra
     */
    getByF1Id(f1Id) {
        try {
            const allF6s = this.getAll();
            return allF6s.filter(f6 => f6.f1Id === f1Id);
        } catch (error) {
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'getByF1Id', f1Id });
            }
            return [];
        }
    }
}

window.FormatoF6Service = FormatoF6Service;

