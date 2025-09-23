# Diseño del Dashboard SaaS de Gestión de Gastos

## Concepto general
El panel ofrece una experiencia moderna, clara y enfocada en la visualización rápida del estado financiero del hogar. El diseño se basa en una estética *neo-brutalista suave*: bloques definidos, sombras sutiles y colores vibrantes sobre un fondo neutro para mantener la atención en los datos.

## Paleta de colores
- **Fondo primario**: `#0F172A` (Slate-900) – da profundidad al contenedor principal.
- **Superficies**: `#111827` (Gray-900) para contenedores y tarjetas.
- **Acento principal**: `#6366F1` (Indigo-500) utilizado en botones principales, indicadores de métricas destacadas y elementos interactivos.
- **Acento secundario**: `#22D3EE` (Cyan-400) para gráficos y elementos de datos positivos.
- **Alertas/Advertencias**: `#F97316` (Orange-500) para gastos por encima del presupuesto.
- **Texto primario**: `#E2E8F0` (Slate-200).
- **Texto secundario**: `#94A3B8` (Slate-400).

## Tipografía
- **Titulares**: Inter Bold 28-32px.
- **Subtítulos**: Inter SemiBold 18-20px.
- **Texto base**: Inter Medium 14-16px.
- **Texto secundario/anotaciones**: Inter Regular 12-14px.

## Layout general
- **Barra lateral fija** (ancho 280px):
  - Logo y nombre de la aplicación "HomeSpend" en la parte superior.
  - Menú vertical con secciones: Inicio, Transacciones, Presupuestos, Reportes, Ajustes.
  - Sección inferior con avatar del usuario, nombre y rol, y un botón de cerrar sesión.
- **Encabezado superior** (altura 72px):
  - Breadcrumb con la ruta actual (ej. Inicio / Panorama general).
  - Selector de periodo (dropdown) para cambiar el rango de fechas.
  - Acciones rápidas: botón "Añadir gasto" y campo de búsqueda.
- **Contenido principal** dividido en un grid responsivo de 12 columnas con espacios 24px.

## Componentes principales
1. **Hero de métricas** (fila superior, 12 columnas, tarjetas de 3 columnas en desktop):
   - "Gasto total" con valor principal, variación porcentual y un mini sparklines.
   - "Presupuesto restante" con barra de progreso.
   - "Ingreso mensual".
   - "Ahorro proyectado".
2. **Gráfico de tendencias** (ocupando 8 columnas):
   - Gráfico de líneas con gastos vs presupuesto por mes.
   - Switch para alternar vista mensual/semanal.
3. **Distribución de gastos por categoría** (4 columnas):
   - Gráfico de dona con categorías; lista de leyenda con porcentaje y monto.
4. **Lista de transacciones recientes** (12 columnas):
   - Tabla con columnas: Fecha, Categoría (chip de color), Descripción, Monto, Etiquetas.
   - Acciones por fila: editar, duplicar, eliminar.
5. **Panel de alertas y recordatorios** (4 columnas bajo el gráfico):
   - Tarjetas pequeñas con icono y texto corto.
6. **Widget de objetivos** (4 columnas):
   - Estado de objetivos de ahorro con barras horizontales y CTA para agregar objetivo.

## Microinteracciones
- Hover states con elevación +8 y brillo acento.
- Transiciones suaves (200ms) en botones, toggles y gráficos.
- Feedback visual al añadir un gasto: modal con transición fade/scale.

## Responsividad
- **Desktop (>=1280px)**: Layout descrito con grid de 12 columnas.
- **Tablet (768-1279px)**: Sidebar colapsable, tarjetas métricas en 2 columnas, gráficos apilados verticalmente.
- **Mobile (<768px)**: Navbar superior con menú hamburguesa; tarjetas métricas en carrusel horizontal; tablas transformadas en tarjetas.

## Sistema de iconografía
- Iconos outline estilo Heroicons para mantener consistencia con Tailwind.
- Iconos de categorías de gastos con colores asignados (ej. Hogar `#F59E0B`, Alimentos `#10B981`, Transporte `#3B82F6`, Entretenimiento `#EF4444`).

## Modal "Añadir gasto"
- Campos: Fecha, Categoría (select con iconos), Descripción, Monto, Método de pago, Notas.
- Toggle "Recurrente" con selector de frecuencia.
- Botón primario "Guardar gasto" y secundario "Cancelar".

## Estado vacio
- Ilustración vectorial sutil con mensaje motivador "Agrega tu primer gasto" y botón CTA.

## Tema oscuro/claro
- Por defecto modo oscuro. Switch en ajustes para modo claro que invierte a superficies `#F8FAFC` y texto `#0F172A`, manteniendo acentos con ligera desaturación.

