export type Metric = {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: number[];
  positive: boolean;
  annotation?: string;
};

export type TrendPoint = {
  month: string;
  spend: number;
  budget: number;
};

export type CategoryShare = {
  id: string;
  name: string;
  amount: number;
  percentage: number;
  color: string;
};

export type Transaction = {
  id: string;
  date: string;
  category: string;
  description: string;
  amount: number;
  tags: string[];
  categoryColor: string;
};

export type Alert = {
  id: string;
  title: string;
  description: string;
  tone: "warning" | "info" | "success";
  icon: "bell" | "fire" | "calendar" | "shield";
};

export type Goal = {
  id: string;
  title: string;
  saved: number;
  target: number;
  due: string;
};

export const metrics: Metric[] = [
  {
    id: "total-spend",
    label: "Gasto total",
    value: "$4,980",
    change: "+12.4% vs. pasado",
    trend: [38, 45, 41, 48, 52, 60, 58],
    positive: false,
    annotation: "Limite mensual $5,500"
  },
  {
    id: "budget-left",
    label: "Presupuesto restante",
    value: "$1,420",
    change: "68% disponible",
    trend: [72, 70, 69, 66, 64, 68, 71],
    positive: true
  },
  {
    id: "monthly-income",
    label: "Ingreso mensual",
    value: "$7,200",
    change: "+4.1%",
    trend: [62, 63, 64, 64, 65, 66, 67],
    positive: true
  },
  {
    id: "projected-savings",
    label: "Ahorro proyectado",
    value: "$980",
    change: "Meta: $1,200",
    trend: [12, 16, 22, 25, 30, 32, 35],
    positive: true
  }
];

export const trendPoints: TrendPoint[] = [
  { month: "Abr", spend: 3900, budget: 4200 },
  { month: "May", spend: 4200, budget: 4300 },
  { month: "Jun", spend: 4100, budget: 4400 },
  { month: "Jul", spend: 4580, budget: 4500 },
  { month: "Ago", spend: 4700, budget: 4600 },
  { month: "Sep", spend: 4980, budget: 4700 }
];

export const weeklyTrendPoints: TrendPoint[] = [
  { month: "Semana 1", spend: 1120, budget: 1050 },
  { month: "Semana 2", spend: 980, budget: 1100 },
  { month: "Semana 3", spend: 1320, budget: 1180 },
  { month: "Semana 4", spend: 890, budget: 1120 }
];

export const categories: CategoryShare[] = [
  { id: "hogar", name: "Hogar", amount: 1250, percentage: 26, color: "#F59E0B" },
  { id: "alimentos", name: "Alimentos", amount: 960, percentage: 20, color: "#10B981" },
  { id: "transporte", name: "Transporte", amount: 540, percentage: 11, color: "#3B82F6" },
  { id: "entretenimiento", name: "Entretenimiento", amount: 420, percentage: 9, color: "#EF4444" },
  { id: "servicios", name: "Servicios", amount: 610, percentage: 13, color: "#6366F1" },
  { id: "otros", name: "Otros", amount: 1200, percentage: 21, color: "#22D3EE" }
];

export const transactions: Transaction[] = [
  {
    id: "tx-001",
    date: "23 Sep 2025",
    category: "Alimentos",
    description: "Compra semanal mercado",
    amount: 145.2,
    tags: ["Familiar", "Tarjeta"],
    categoryColor: "#10B981"
  },
  {
    id: "tx-002",
    date: "22 Sep 2025",
    category: "Transporte",
    description: "Suscripcion metro",
    amount: 48.5,
    tags: ["Trabajo"],
    categoryColor: "#3B82F6"
  },
  {
    id: "tx-003",
    date: "21 Sep 2025",
    category: "Hogar",
    description: "Factura electricidad",
    amount: 86.9,
    tags: ["Servicios"],
    categoryColor: "#F59E0B"
  },
  {
    id: "tx-004",
    date: "20 Sep 2025",
    category: "Entretenimiento",
    description: "Streaming premium",
    amount: 19.99,
    tags: ["Mensual"],
    categoryColor: "#EF4444"
  },
  {
    id: "tx-005",
    date: "19 Sep 2025",
    category: "Servicios",
    description: "Seguro hogar",
    amount: 65.0,
    tags: ["Proteccion"],
    categoryColor: "#6366F1"
  },
  {
    id: "tx-006",
    date: "18 Sep 2025",
    category: "Otros",
    description: "Clases de musica",
    amount: 72.0,
    tags: ["Hijos"],
    categoryColor: "#22D3EE"
  }
];

export const alerts: Alert[] = [
  {
    id: "al-01",
    title: "Gasto en alimentacion 12% sobre el promedio",
    description: "Revisa cupones o cambia a comercios con cashback.",
    tone: "warning",
    icon: "fire"
  },
  {
    id: "al-02",
    title: "Factura de servicios vence en 3 dias",
    description: "Programa el pago automatico para evitar recargos.",
    tone: "info",
    icon: "bell"
  },
  {
    id: "al-03",
    title: "Objetivo 'Fondo de emergencia' al 72%",
    description: "Anade $180 para mantener la meta trimestral.",
    tone: "success",
    icon: "calendar"
  }
];

export const goals: Goal[] = [
  {
    id: "goal-1",
    title: "Fondo de emergencia",
    saved: 3600,
    target: 5000,
    due: "Dic 2025"
  },
  {
    id: "goal-2",
    title: "Vacaciones familia",
    saved: 2200,
    target: 4000,
    due: "Jul 2026"
  },
  {
    id: "goal-3",
    title: "Renovacion cocina",
    saved: 1450,
    target: 6000,
    due: "Mar 2026"
  }
];


