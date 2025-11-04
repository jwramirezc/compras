/**
 * App - Punto de entrada de la aplicación
 * Inicializa todos los módulos y conecta las dependencias
 */
class App {
    constructor() {
        this.eventManager = null;
        this.storageManager = null;
        this.errorHandler = null;
        this.f1Service = null;
        this.i2Service = null;
        this.f1View = null;
        this.i2View = null;
        this.f1Controller = null;
        this.i2Controller = null;
    }

    /**
     * Inicializa la aplicación
     */
    init() {
        try {
            // Inicializar Core (Singleton)
            this.eventManager = new EventManager();
            this.storageManager = new StorageManager();
            this.errorHandler = window.ErrorHandler || new ErrorHandler();

            // Configurar usuario actual (simulado)
            if (!this.storageManager.get('current_user')) {
                this.storageManager.set('current_user', {
                    name: 'Usuario Sistema',
                    email: 'usuario@sistema.com'
                });
            }

            // Inicializar servicios
            this.i2Service = new ItemI2Service();
            this.f1Service = new FormatoF1Service();
            this.f1Service.itemService = this.i2Service; // Inyectar dependencia
            this.f3Model = new FormatoF3Model();
            this.f4Service = new FormatoF4Service();
            this.f6Service = new FormatoF6Service();
            this.i7Service = new ItemI7Service();

            // Inicializar vistas
            this.i2View = new ItemI2View('itemI2ModalContainer');
            this.i2View.render(); // Renderizar modal

            // Inicializar vistas
            this.f1View = new FormatoF1View('formatoF1Container');
            this.f1View.render(); // Renderizar vista principal (inicialmente oculta)

            // Inicializar vista F3
            this.f3View = new FormatoF3View('formatoF3Container');
            this.f3View.render(); // Renderizar vista F3 (inicialmente oculta)

            // Inicializar vista F4
            this.f4View = new FormatoF4View('formatoF4Container');
            this.f4View.render(); // Renderizar vista F4 (inicialmente oculta)

            // Inicializar vista F6
            this.f6View = new FormatoF6View('formatoF6Container');
            this.f6View.render(); // Renderizar vista F6 (inicialmente oculta)

            // Inicializar vista I7
            this.i7View = new ItemI7View('itemI7ModalContainer');
            this.i7View.render(); // Renderizar modal I7

            // Inicializar árbol de formatos (debe ir después para poder acceder a f1View)
            this.treeView = new FormatoTreeView('formatoTreeViewContainer');
            this.treeView.render(); // Renderizar árbol de formatos
            
            // Suscribirse a eventos del árbol para mostrar formularios
            if (this.eventManager) {
                this.eventManager.on('formato:selected', (data) => {
                    if (data && data.formatoId === 'F1') {
                        console.log('📢 App: Evento formato:selected recibido para F1');
                        // El árbol ya maneja la visualización, pero podemos refrescar si es necesario
                        if (this.f1Controller) {
                            this.f1Controller.refresh();
                        }
                    }
                });
            }

            // Inicializar controladores
            this.i2Controller = new ItemI2Controller(
                this.i2View,
                this.i2Service,
                this.eventManager
            );
            this.i2Controller.init();

            this.f1Controller = new FormatoF1Controller(
                this.f1View,
                this.f1Service,
                this.i2Service,
                this.i2Controller,
                this.eventManager
            );
            this.f1Controller.init();

            // Inicializar controlador F3
            this.f3Controller = new FormatoF3Controller(
                this.f3View,
                this.f3Model,
                this.f1Service,
                this.i2Service,
                this.f4Service,
                this.f4View,
                null, // f4Controller no se necesita en F3
                this.eventManager
            );
            this.f3Controller.init();

            // Inicializar controlador F4
            this.f4Controller = new FormatoF4Controller(
                this.f4View,
                this.f4Service,
                this.f1Service,
                this.i2Service,
                this.eventManager
            );
            this.f4Controller.init();

            // Inicializar controlador I7
            this.i7Controller = new ItemI7Controller(
                this.i7View,
                this.i7Service,
                this.f4Service,
                this.i2Service,
                this.eventManager
            );
            this.i7Controller.init();

            // Inicializar controlador F6
            this.f6Controller = new FormatoF6Controller(
                this.f6View,
                this.f6Service,
                this.f1Service,
                this.i2Service,
                this.f4Service,
                this.i7Service,
                this.eventManager
            );
            this.f6Controller.init();

            // Configurar manejo de errores para UI
            this.eventManager.on('error:user', (data) => {
                if (data && data.message) {
                    // Mostrar error usando la vista principal
                    if (this.f1View) {
                        this.f1View.showAlert(data.message, data.type || 'error');
                    }
                }
            });

            // Cargar valores por defecto en F1
            this.f1Controller.refresh();

            console.log('Aplicación inicializada correctamente');
        } catch (error) {
            console.error('Error al inicializar la aplicación:', error);
            if (this.errorHandler) {
                this.errorHandler.handle(error, { action: 'init' });
            }
        }
    }
}

// Inicializar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
    window.app = app; // Exponer para debugging
});
