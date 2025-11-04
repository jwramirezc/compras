/**
 * BaseView - Clase base para vistas
 * Maneja renderizado Bootstrap, modales y formularios
 */
class BaseView {
    constructor(containerId, template = null) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        this.template = template;
        this.eventManager = window.EventManager || null;
    }

    /**
     * Renderiza la vista
     */
    render() {
        if (!this.container) {
            console.error(`Container con ID "${this.containerId}" no encontrado`);
            return;
        }

        if (this.template) {
            this.container.innerHTML = this.template;
        } else {
            this.container.innerHTML = this.getTemplate();
        }

        this.attachEventListeners();
    }

    /**
     * Obtiene el template HTML (debe ser sobrescrito por clases hijas)
     * @returns {string} HTML template
     */
    getTemplate() {
        return '<div class="alert alert-info">Vista base - Implementar getTemplate()</div>';
    }

    /**
     * Adjunta listeners a los elementos (debe ser sobrescrito por clases hijas)
     */
    attachEventListeners() {
        // Debe ser sobrescrito por clases hijas
    }

    /**
     * Obtiene un elemento del DOM
     * @param {string} selector - Selector CSS
     * @returns {HTMLElement|null}
     */
    $(selector) {
        return this.container ? this.container.querySelector(selector) : null;
    }

    /**
     * Obtiene múltiples elementos del DOM
     * @param {string} selector - Selector CSS
     * @returns {NodeList}
     */
    $$(selector) {
        return this.container ? this.container.querySelectorAll(selector) : [];
    }

    /**
     * Muestra un mensaje de éxito
     * @param {string} message - Mensaje a mostrar
     */
    showSuccess(message) {
        this.showAlert(message, 'success');
    }

    /**
     * Muestra un mensaje de error
     * @param {string} message - Mensaje a mostrar
     */
    showError(message) {
        this.showAlert(message, 'danger');
    }

    /**
     * Muestra un mensaje de información
     * @param {string} message - Mensaje a mostrar
     * @param {string} type - Tipo de alerta (success, danger, warning, info)
     */
    showAlert(message, type = 'info') {
        console.log(`📢 showAlert: Mostrando alerta tipo "${type}" con mensaje: "${message}"`);
        const alertId = `alert-${Date.now()}`;
        const alertHtml = `
            <div id="${alertId}" class="alert alert-${type} alert-dismissible fade show" role="alert">
                <strong>${message}</strong>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;

        // Intentar usar el contenedor de la vista
        let targetContainer = this.container;
        
        // Si no hay contenedor, intentar encontrar el contenedor por ID
        if (!targetContainer && this.containerId) {
            targetContainer = document.getElementById(this.containerId);
            console.log(`📢 showAlert: Buscando contenedor por ID "${this.containerId}":`, targetContainer);
        }
        
        // Si aún no hay contenedor, usar el body
        if (!targetContainer) {
            targetContainer = document.body;
            console.warn('📢 showAlert: No se encontró contenedor, usando body');
        }

        if (targetContainer) {
            const firstChild = targetContainer.firstElementChild;
            if (firstChild) {
                firstChild.insertAdjacentHTML('beforebegin', alertHtml);
                console.log('✅ showAlert: Alerta insertada antes del primer hijo');
            } else {
                targetContainer.insertAdjacentHTML('afterbegin', alertHtml);
                console.log('✅ showAlert: Alerta insertada al inicio del contenedor');
            }

            // Scroll al principio para ver el alert
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Auto-cerrar después de 5 segundos
            setTimeout(() => {
                const alert = document.getElementById(alertId);
                if (alert) {
                    try {
                        const bsAlert = new bootstrap.Alert(alert);
                        bsAlert.close();
                    } catch (error) {
                        // Si Bootstrap no está disponible, remover manualmente
                        alert.remove();
                    }
                }
            }, 5000);
        } else {
            console.error('❌ showAlert: No se pudo encontrar ningún contenedor para mostrar el alert');
        }
    }

    /**
     * Formatea un número como moneda colombiana
     * @param {number} value - Valor numérico
     * @returns {string} Valor formateado
     */
    formatCurrency(value) {
        if (value === null || value === undefined || isNaN(value)) {
            return '$0';
        }
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    }

    /**
     * Formatea una fecha para mostrar
     * @param {string} dateString - String de fecha ISO
     * @returns {string} Fecha formateada
     */
    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('es-CO', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    /**
     * Resetea un formulario
     */
    resetForm() {
        const form = this.$('form');
        if (form) {
            form.reset();
        }
    }

    /**
     * Valida un formulario
     * @param {HTMLFormElement} form - Formulario a validar
     * @returns {boolean} true si es válido
     */
    validateForm(form) {
        if (!form) return false;

        // Usar validación HTML5 nativa
        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            return false;
        }

        return true;
    }

    /**
     * Muestra u oculta un modal de Bootstrap
     * @param {string} modalId - ID del modal
     * @param {boolean} show - true para mostrar, false para ocultar
     */
    toggleModal(modalId, show = true) {
        const modalElement = document.getElementById(modalId);
        if (modalElement) {
            const modal = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
            if (show) {
                modal.show();
            } else {
                modal.hide();
            }
        }
    }
}

window.BaseView = BaseView;
