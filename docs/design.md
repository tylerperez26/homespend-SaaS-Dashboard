# DiseÃ±o del Dashboard SaaS de GestiÃ³n de Gastos

## Concepto general
El panel ofrece una experiencia moderna, clara y enfocada en la visualizaciÃ³n rÃ¡pida del estado financiero del hogar. El diseÃ±o se basa en una estÃ©tica *neo-brutalista suave*: bloques definidos, sombras sutiles y colores vibrantes sobre un fondo neutro para mantener la atenciÃ³n en los datos.

## Paleta de colores
- **Fondo primario**: `#0F172A` (Slate-900) â€“ da profundidad al contenedor principal.
- **Superficies**: `#111827` (Gray-900) para contenedores y tarjetas.
- **Acento principal**: `#6366F1` (Indigo-500) utilizado en botones principales, indicadores de mÃ©tricas destacadas y elementos interactivos.
- **Acento secundario**: `#22D3EE` (Cyan-400) para grÃ¡ficos y elementos de datos positivos.
- **Alertas/Advertencias**: `#F97316` (Orange-500) para gastos por encima del presupuesto.
- **Texto primario**: `#E2E8F0` (Slate-200).
- **Texto secundario**: `#94A3B8` (Slate-400).

## TipografÃ­a
- **Titulares**: Inter Bold 28-32px.
- **SubtÃ­tulos**: Inter SemiBold 18-20px.
- **Texto base**: Inter Medium 14-16px.
- **Texto secundario/anotaciones**: Inter Regular 12-14px.

## Layout general
- **Barra lateral fija** (ancho 280px):
  - Logo y nombre de la aplicaciÃ³n "HomeSpend" en la parte superior.
  - MenÃº vertical con secciones: Inicio, Transacciones, Presupuestos, Reportes, Ajustes.
  - SecciÃ³n inferior con avatar del usuario, nombre y rol, y un botÃ³n de cerrar sesiÃ³n.
- **Encabezado superior** (altura 72px):
  - Breadcrumb con la ruta actual (ej. Inicio / Panorama general).
  - Selector de periodo (dropdown) para cambiar el rango de fechas.
  - Acciones rÃ¡pidas: botÃ³n "AÃ±adir gasto" y campo de bÃºsqueda.
- **Contenido principal** dividido en un grid responsivo de 12 columnas con espacios 24px.

## Componentes principales
1. **Hero de mÃ©tricas** (fila superior, 12 columnas, tarjetas de 3 columnas en desktop):
   - "Gasto total" con valor principal, variaciÃ³n porcentual y un mini sparklines.
   - "Presupuesto restante" con barra de progreso.
   - "Ingreso mensual".
   - "Ahorro proyectado".
2. **GrÃ¡fico de tendencias** (ocupando 8 columnas):
   - GrÃ¡fico de lÃ­neas con gastos vs presupuesto por mes.
   - Switch para alternar vista mensual/semanal.
3. **DistribuciÃ³n de gastos por categorÃ­a** (4 columnas):
   - GrÃ¡fico de dona con categorÃ­as; lista de leyenda con porcentaje y monto.
4. **Lista de transacciones recientes** (12 columnas):
   - Tabla con columnas: Fecha, CategorÃ­a (chip de color), DescripciÃ³n, Monto, Etiquetas.
   - Acciones por fila: editar, duplicar, eliminar.
5. **Panel de alertas y recordatorios** (4 columnas bajo el grÃ¡fico):
   - Tarjetas pequeÃ±as con icono y texto corto.
6. **Widget de objetivos** (4 columnas):
   - Estado de objetivos de ahorro con barras horizontales y CTA para agregar objetivo.

## Microinteracciones
- Hover states con elevaciÃ³n +8 y brillo acento.
- Transiciones suaves (200ms) en botones, toggles y grÃ¡ficos.
- Feedback visual al aÃ±adir un gasto: modal con transiciÃ³n fade/scale.

## Responsividad
- **Desktop (>=1280px)**: Layout descrito con grid de 12 columnas.
- **Tablet (768-1279px)**: Sidebar colapsable, tarjetas mÃ©tricas en 2 columnas, grÃ¡ficos apilados verticalmente.
- **Mobile (<768px)**: Navbar superior con menÃº hamburguesa; tarjetas mÃ©tricas en carrusel horizontal; tablas transformadas en tarjetas.

## Sistema de iconografÃ­a
- Iconos outline estilo Heroicons para mantener consistencia con Tailwind.
- Iconos de categorÃ­as de gastos con colores asignados (ej. Hogar `#F59E0B`, Alimentos `#10B981`, Transporte `#3B82F6`, Entretenimiento `#EF4444`).

## Modal "AÃ±adir gasto"
- Campos: Fecha, CategorÃ­a (select con iconos), DescripciÃ³n, Monto, MÃ©todo de pago, Notas.
- Toggle "Recurrente" con selector de frecuencia.
- BotÃ³n primario "Guardar gasto" y secundario "Cancelar".

## Estado vacio
- IlustraciÃ³n vectorial sutil con mensaje motivador "Agrega tu primer gasto" y botÃ³n CTA.

## Tema oscuro/claro
- Por defecto modo oscuro. Switch en ajustes para modo claro que invierte a superficies `#F8FAFC` y texto `#0F172A`, manteniendo acentos con ligera desaturaciÃ³n.


