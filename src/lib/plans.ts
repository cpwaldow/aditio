export type PlanId = 'bronze' | 'prata' | 'ouro';

export type ThemeMode = 'light' | 'dark';

export type OperationId =
  | 'add'
  | 'subtract'
  | 'multiply'
  | 'divide'
  | 'fraction'
  | 'percentage';

export interface PlanRules {
  id: PlanId;
  name: string;
  maxAdditionsPerDay: number | 'unlimited';
  allowedOperations: Record<OperationId, boolean>;
  allowedThemes: ThemeMode[];
  priceMonthly: number | null;
  priceYearly: number | null;
  isPaid: boolean;
}

export const PLANS: Record<PlanId, PlanRules> = {
  bronze: {
    id: 'bronze',
    name: 'Bronze',
    // 5 somas por dia
    maxAdditionsPerDay: 5,
    // Apenas soma disponível
    allowedOperations: {
      add: true,
      subtract: false,
      multiply: false,
      divide: false,
      fraction: false,
      percentage: false,
    },
    // layout branco com fundo preto (tema fixo, sem alternância)
    allowedThemes: ['dark'],
    priceMonthly: null,
    priceYearly: null,
    isPaid: false,
  },
  prata: {
    id: 'prata',
    name: 'Prata',
    // somas ilimitadas
    maxAdditionsPerDay: 'unlimited',
    // soma + subtração ilimitadas; sem multiplicação/divisão; sem fração/porcentagem
    allowedOperations: {
      add: true,
      subtract: true,
      multiply: false,
      divide: false,
      fraction: false,
      percentage: false,
    },
    // pode escolher entre light e dark
    allowedThemes: ['light', 'dark'],
    // R$ 5,00/mês ou R$ 50,00/ano
    priceMonthly: 5,
    priceYearly: 50,
    isPaid: true,
  },
  ouro: {
    id: 'ouro',
    name: 'Ouro',
    // somas ilimitadas
    maxAdditionsPerDay: 'unlimited',
    // todos os métodos liberados e ilimitados, incluindo fração/decimal/porcentagem
    allowedOperations: {
      add: true,
      subtract: true,
      multiply: true,
      divide: true,
      fraction: true,
      percentage: true,
    },
    // pode escolher entre light e dark
    allowedThemes: ['light', 'dark'],
    // R$ 10,00/mês ou R$ 100,00/ano
    priceMonthly: 10,
    priceYearly: 100,
    isPaid: true,
  },
};

export function canUseOperation(planId: PlanId, operation: OperationId): boolean {
  return PLANS[planId].allowedOperations[operation];
}

export function isAdditionLimitReached(planId: PlanId, additionsToday: number): boolean {
  const plan = PLANS[planId];

  if (plan.maxAdditionsPerDay === 'unlimited') {
    return false;
  }

  return additionsToday >= plan.maxAdditionsPerDay;
}
