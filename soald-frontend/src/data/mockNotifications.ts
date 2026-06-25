import type { Notification } from '../types';

export const notifications: Notification[] = [
  {
    id: 'n-001',
    title: 'RTX 4060 atingiu o preco desejado',
    description: 'Kabum reduziu o produto para R$ 1.899,90, abaixo do alvo configurado.',
    createdAt: '2026-06-14T13:42:00',
    type: 'target',
  },
  {
    id: 'n-002',
    title: 'iPhone 15 caiu 12%',
    description: 'Amazon registrou a maior queda do produto nos ultimos 30 dias.',
    createdAt: '2026-06-14T12:08:00',
    type: 'discount',
  },
  {
    id: 'n-003',
    title: 'SSD Kingston entrou em promocao',
    description: 'Mercado Livre adicionou cupom relampago para o item monitorado.',
    createdAt: '2026-06-14T10:22:00',
    type: 'success',
  },
  {
    id: 'n-004',
    title: 'Monitor LG manteve tendencia de queda',
    description: 'O preco caiu por tres atualizacoes consecutivas.',
    createdAt: '2026-06-13T18:30:00',
    type: 'discount',
  },
];
