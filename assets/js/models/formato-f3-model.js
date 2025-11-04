/**
 * FormatoF3Model - Modelo para Resumen de Cotizaciones (F3)
 * F3 es una vista de resumen que consolida las cotizaciones F4
 */
class FormatoF3Model {
    constructor() {
        this.name = 'FormatoF3';
    }

    /**
     * Genera un resumen de cotizaciones para un F1
     * @param {string} f1Id - ID del F1
     * @param {Array} items - Array de ítems I2
     * @param {Object} cotizacionesByItem - Objeto con cotizaciones agrupadas por i2Id
     * @returns {Object} Resumen de cotizaciones
     */
    generateResumen(f1Id, items = [], cotizacionesByItem = {}) {
        const resumen = {
            f1Id: f1Id,
            fechaCreacion: new Date().toISOString(),
            items: [],
            totalCotizaciones: 0,
            mejorCotizacion: null,
            promedioCotizaciones: 0
        };

        items.forEach(item => {
            const cotizaciones = cotizacionesByItem[item.id] || [];
            const itemResumen = {
                itemId: item.id,
                itemNombre: item.productoServicio || 'Sin nombre',
                cantidadCotizaciones: cotizaciones.length,
                cotizaciones: cotizaciones.map(cot => ({
                    id: cot.id,
                    proveedor: cot.proveedor,
                    valorTotalCotizado: cot.valorTotalCotizado || 0,
                    tiempoEntregaDias: cot.tiempoEntregaDias || 0,
                    condicionPago: cot.condicionPago || '',
                    fechaCreacion: cot.fechaCreacion
                }))
            };

            // Encontrar mejor cotización (menor precio)
            if (cotizaciones.length > 0) {
                const mejorCot = cotizaciones.reduce((mejor, actual) => {
                    const mejorValor = mejor.valorTotalCotizado || 0;
                    const actualValor = actual.valorTotalCotizado || 0;
                    return actualValor < mejorValor ? actual : mejor;
                });
                itemResumen.mejorCotizacion = mejorCot;
            }

            resumen.items.push(itemResumen);
            resumen.totalCotizaciones += cotizaciones.length;
        });

        // Calcular promedio de cotizaciones
        if (resumen.items.length > 0) {
            const totalValor = resumen.items.reduce((sum, item) => {
                return sum + item.cotizaciones.reduce((itemSum, cot) => {
                    return itemSum + (cot.valorTotalCotizado || 0);
                }, 0);
            }, 0);
            resumen.promedioCotizaciones = resumen.totalCotizaciones > 0 
                ? totalValor / resumen.totalCotizaciones 
                : 0;
        }

        return resumen;
    }
}

window.FormatoF3Model = FormatoF3Model;

