export type Marketplace =
  | 'Amazon'
  | 'Shopee'
  | 'Mercado Livre'
  | 'AliExpress'
  | 'Kabum'
  | 'Magalu'
  | 'Pichau';

  
export type PageId = 'dashboard' | 'products' | 'settings';


export type ObservedAttribute =
  | 'Preço'
  | 'Avaliação'
  | 'Quantidade de reviews'
  | 'Quantidade de compras'
  | 'Quantidade no estoque';

export type GoalOperator = 'Menor ou igual a' | 'Maior ou igual a';

export type RefreshInterval ={
 id: string; 
 label: string;
 time: string;
}

export type MonitoringRule = {
  attribute: ObservedAttribute;
  operator: GoalOperator;
  targetValue: number;
  refreshInterval: RefreshInterval;
};

export type UserProductTargetGoalType = 'higherBetter' | 'lowerBetter';
export type UserProductTargetType = "price" | "review_count" | "review_score" | "stock_availability";

export type UserProduct = {
  id: string;
  name: string;
  marketplace: Marketplace;
  image: string;
  currentValue: number;
  lastValue: number;
  targetValue: number;
  url: string;
  lastUpdated: string;
  productTargetType: UserProductTargetType;
  productTargetGoalType: UserProductTargetGoalType;
};

export type MarketplaceProductSnapshot = {
  name: string;
  marketplace: Marketplace;
  price: number;
  image?: string;
  rating?: number;
  reviewCount?: number;
  purchaseCount?: number;
  stockQuantity?: number;
}

export type PricePoint = {
  date: string;
  price: number;
  trend: number;
  low: number;
};

export type Notification = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  type: 'success' | 'discount' | 'target';
};

export type NavItem = {
  id: PageId;
  label: string;
  icon: string;
};


export type NewUserProductForm = {
  url: string;
  marketplace: Marketplace;
  observedAttribute: ObservedAttribute;
  goalOperator: GoalOperator;
  targetValue: string;
  refreshInterval: RefreshInterval;
  customName: string;
};
