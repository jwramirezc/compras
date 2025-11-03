# Sistema de Gestión de Compras - Formato F1

Sistema mockup funcional para el proceso de compras, implementando el **Formato F1: Solicitud de Compra** con arquitectura MVC/MVP modular.

## Características

- ✅ Arquitectura MVC/MVP con separación estricta de responsabilidades
- ✅ Patrones de diseño: Observer, Factory, Template Method, Singleton
- ✅ Bootstrap 5 para componentes UI
- ✅ Font Awesome para íconos
- ✅ Validaciones completas de formularios
- ✅ Persistencia local con StorageManager
- ✅ Sistema de eventos pub/sub con EventManager
- ✅ Manejo centralizado de errores

## Estructura del Proyecto

```
proyecto 24 - Orden de compra/
├── index.html                    # Página principal
├── assets/
│   ├── css/
│   │   └── styles.css           # Estilos personalizados
│   └── js/
│       ├── core/                # Módulos core (utilidades)
│       │   ├── EventManager.js  # Sistema de eventos pub/sub
│       │   ├── StorageManager.js # Gestión de localStorage
│       │   ├── ErrorHandler.js  # Manejo de errores
│       │   └── Validator.js     # Validaciones genéricas
│       ├── base/                # Clases base
│       │   ├── BaseService.js   # CRUD genérico
│       │   ├── BaseController.js # Controlador base
│       │   └── BaseView.js      # Vista base
│       ├── models/              # Modelos de datos
│       │   ├── formato-f1-model.js # Modelo F1
│       │   └── item-i2-model.js    # Modelo I2
│       ├── services/            # Servicios (lógica de negocio)
│       │   ├── formato-f1-service.js # Servicio F1
│       │   └── item-i2-service.js     # Servicio I2
│       ├── views/               # Vistas (UI)
│       │   ├── formato-f1-view.js    # Vista F1
│       │   └── item-i2-view.js       # Vista I2 (Modal)
│       ├── controllers/         # Controladores (orquestación)
│       │   ├── formato-f1-controller.js # Controlador F1
│       │   └── item-i2-controller.js    # Controlador I2
│       └── app.js               # Inicialización de la app
└── README.md
```

## Formato F1 - Solicitud de Compra

### Campos del Formulario

- **Radicado**: Generado automáticamente (F1-AAAA-MMDD-####), no editable
- **Nombre del solicitante**: Texto, obligatorio, autocompletado con usuario activo
- **Fecha de solicitud**: Fecha y hora, obligatorio, se completa automáticamente
- **Área de solicitud**: Lista desplegable, obligatorio
- **Presupuesto de compra**: Moneda (COP), obligatorio, formato con separadores de miles
- **Tipo de producto**: Lista desplegable (Acarreos, Aseo y cafetería, Papelería, Mantenimiento, Tecnología, Otros), obligatorio
- **Tipo de compra**: Lista desplegable (Servicio, Insumo, Contrato, Otro), obligatorio
  - Si se selecciona "Otro", aparece campo adicional "Otro, ¿cuál?"
- **Estado**: Solo lectura, valores: Solicitada, Aprobada, Rechazada, En revisión (inicia en "Solicitada")
- **Observaciones adicionales**: Texto multilínea, opcional

### Ítems I2 - Ítem Solicitado

Cada solicitud puede tener múltiples ítems con los siguientes campos:

- **Producto o servicio**: Texto, obligatorio
- **Descripción detallada**: Texto multilínea, opcional
- **Cantidad**: Número entero positivo, obligatorio
- **Unidad de medida**: Lista (Unidad, Caja, Metro, Litro, Otro), obligatorio
  - Si se selecciona "Otro", aparece campo adicional "¿Cuál?"
- **Valor unitario (COP)**: Moneda, obligatorio
- **Valor total (COP)**: Calculado automáticamente (cantidad × valor unitario), solo lectura
- **Proveedor sugerido**: Texto, opcional
- **Prioridad de compra**: Lista (Alta, Media, Baja), por defecto "Media"
- **Estado del ítem**: Automático (Activo, Cotizado, Aprobado, Rechazado), inicia en "Activo"
- **Observaciones**: Texto multilínea, opcional

## Funcionalidades

### Formato F1

1. **Crear nueva solicitud**: Al cargar la página, se muestra un formulario con valores por defecto
2. **Guardar solicitud**: Valida campos obligatorios y guarda en localStorage
3. **Editar solicitud**: Cargar solicitud existente para editar
4. **Agregar ítems**: Botón para abrir modal y agregar ítems a la solicitud
5. **Ver ítems**: Tabla que muestra todos los ítems asociados con totales
6. **Editar/Eliminar ítems**: Botones en la tabla para modificar o eliminar ítems

### Eventos del Sistema

- `f1:created` - Se emite al crear un F1
- `f1:updated` - Se emite al actualizar un F1
- `f1:loaded` - Se emite al cargar un F1
- `i2:created` - Se emite al crear un I2
- `i2:updated` - Se emite al actualizar un I2
- `i2:deleted` - Se emite al eliminar un I2
- `i2:saved` - Se emite al guardar un I2 (crear o actualizar)
- `error:occurred` - Se emite cuando ocurre un error
- `error:user` - Se emite para mostrar error al usuario

## Uso

1. Abrir `index.html` en un navegador moderno
2. El formulario se carga con valores por defecto
3. Completar los campos obligatorios
4. Hacer clic en **Guardar** para guardar la solicitud
5. Una vez guardada, se puede agregar ítems con el botón **Agregar Ítem**
6. Los ítems aparecen en la tabla debajo del formulario
7. Se pueden editar o eliminar ítems desde la tabla

## Tecnologías Utilizadas

- **Bootstrap 5.3.0**: Framework CSS para componentes UI
- **Font Awesome 6.4.0**: Biblioteca de íconos
- **JavaScript ES6+**: Lenguaje de programación
- **localStorage**: Persistencia local de datos

## Arquitectura

### Core
- **EventManager**: Patrón Observer para comunicación entre componentes
- **StorageManager**: Abstracción de localStorage con prefijos y TTL
- **ErrorHandler**: Manejo centralizado de errores
- **Validator**: Validaciones genéricas y reutilizables

### Base Classes
- **BaseService**: CRUD genérico con validación y persistencia
- **BaseController**: Orquestación de vistas y servicios
- **BaseView**: Renderizado Bootstrap, modales y formularios

### Modelo MVC/MVP
- **Model**: Manejo de datos, validaciones y esquemas
- **View**: Renderizado, interacción visual y componentes Bootstrap
- **Controller**: Orquestación de vistas y servicios
- **Service**: Lógica de negocio y persistencia (CRUD)

## Notas

- Los datos se almacenan en `localStorage` con prefijo `OC_`
- Los radicados se generan automáticamente con formato: `F1-YYYY-MMDD-####`
- El usuario actual se simula y se almacena en localStorage
- Las validaciones se ejecutan tanto en el cliente como en el modelo
- El sistema está listo para escalar hacia conexión con API o base de datos

## Próximos Pasos

- Implementar los formatos F3, F4, F6, F8 (flujo principal)
- Implementar el formato F9 con su flujo (F11, F13)
- Agregar funcionalidad de búsqueda y filtrado de solicitudes
- Mejorar la gestión de estados del proceso
- Agregar reportes y visualizaciones

---

Desarrollado siguiendo principios de arquitectura modular y escalable.
