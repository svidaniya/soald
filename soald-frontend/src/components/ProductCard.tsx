import { formatCurrency, formatDateTime, formatPercent } from '../services/formatters';
import type { Product } from '../types';
import { Badge } from './Badge';

type ProductCardProps = {
  product: Product;
};

interface ProductStatusInfo {
  label: string;
  color: 'success' | 'warning' | 'error' | 'default';
}

const productStatus: Record<string, ProductStatusInfo> = {
  achieved: {
    label: 'Meta atingida',
    color: 'success',
  },
  monitoring: {
    label: 'Monitorando',
    color: 'default',
  },
}



export function ProductCard({ product }: ProductCardProps) {
  const status = getStatus(product)
  const currentValueTrend = getCurrentValueTrend(product)
  const currentValueTooltip = getCurrentValueTooltip(product)
  const targetPrefix = product.productTargetGoalType === 'lowerBetter' ? '<' : '>'
  const hasMetTarget = isTargetMet(product)
  const priceLabelColor = hasMetTarget ? 'text-success' : undefined

  return (
    <article className="grid gap-4 rounded-lg border border-white/10 bg-white/[0.055] p-4 shadow-soft md:grid-cols-[96px_1fr_auto] md:items-center">
      <img
        className="h-24 w-24 rounded-lg object-cover"
        src={product.image}
        alt={product.name}
      />

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium text-primary">{product.marketplace}</p>
          <Badge label={status.label} color={status.color} />
        </div>
        <h3 className={`mt-2 text-base font-semibold leading-6 text-white`}>{product.name}</h3>
        <p className={`mt-2 text-sm leading-5 ${currentValueTrend.colorClass}`}>{currentValueTooltip}</p>
        <p className="mt-2 text-sm text-white/48">Atualizado em {formatDateTime(product.lastUpdated)}</p>
      </div>
      <div>
        <div className="grid gap-3 sm:grid-cols-2 md:min-w-[420px]">
          <PriceLabel label="Atual" value={product.currentValue} trend={currentValueTrend} />
          <PriceLabel label="Alvo" value={product.targetValue} prefix={targetPrefix} colorClass={priceLabelColor} />
        </div>
        <div className='grid gap-3 sm:grid-cols-3 md:min-w-[420px] mt-3'>
           <a
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm font-semibold text-white/72 transition hover:border-primary/40 hover:text-white"
            href={product.url}
            target="_blank"
            rel="noreferrer"
          >
            <i className='text-[15px] ph ph-pencil'></i> Editar 
          </a>
          <a
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm font-semibold text-white/72 transition hover:border-primary/40 hover:text-white"
            href={product.url}
            target="_blank"
            rel="noreferrer"
          >
           <i className='text-[15px] ph ph-chart-line'></i> Ver histórico 
          </a>
          <a
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm font-semibold text-white/72 transition hover:border-primary/40 hover:text-white"
            href={product.url}
            target="_blank"
            rel="noreferrer"
          >
          Ver produto <i className='text-[15px] ph ph-arrow-square-out'></i>
          </a>
        </div>
      </div>

    </article>
  );
}

type PriceLabelProps = {
  label: string;
  value: number;
  prefix?: string;
  colorClass?: string;
  trend?: PriceTrend;
};

type PriceTrend = {
  colorClass: string;
  iconClass: string;
};


function PriceLabel({ label, value, prefix, colorClass, trend }: PriceLabelProps) {
  const valueColorClass = colorClass ?? trend?.colorClass ?? 'text-white';

  return (
    <div className="rounded-lg bg-dark/55 px-3 py-2 ring-1 ring-white/8">
      <span className="text-xs text-white/45">{label}</span>
      <p className={`mt-1 flex items-center gap-1 text-sm font-semibold ${valueColorClass}`}>
        {trend?.iconClass && <i className={trend.iconClass}></i>}
        {prefix && (prefix === ">" ? <i className="ph ph-greater-than-or-equal"></i> : <i className="ph ph-less-than-or-equal"></i>)}
        {formatCurrency(value)}
      </p>
    </div>
  );
}

function getStatus(product: Product): ProductStatusInfo {
  if (product.productTargetGoalType === 'lowerBetter') {
    if (product.currentValue <= product.targetValue) {
      return productStatus.achieved
    }
  } else {
    if (product.currentValue >= product.targetValue) {
      return productStatus.achieved
    }
  }

  return productStatus.monitoring
}

function getCurrentValueTrend(product: Product): PriceTrend {
  const hasMetTarget = isTargetMet(product);
  const isLowerBetter = product.productTargetGoalType === 'lowerBetter';
  const isRising = product.currentValue > product.lastValue;
  const isFalling = product.currentValue < product.lastValue;
  const hasChanged = isRising || isFalling;
  const isGoodChange = isLowerBetter ? isFalling : isRising;

  let colorClass = 'text-white';

  if (hasChanged && isGoodChange) {
    colorClass = 'text-success';
  }

  if (hasChanged && !isGoodChange) {
    colorClass = hasMetTarget ? 'text-highlight' : 'text-[#ff8a8a]';
  }

  return {
    colorClass,
    iconClass: isRising ? 'ph ph-trend-up' : isFalling ? 'ph ph-trend-down' : '',
  };
}

function isTargetMet(product: Product) {
  return product.productTargetGoalType === 'lowerBetter'
    ? product.currentValue <= product.targetValue
    : product.currentValue >= product.targetValue;
}

function getCurrentValueTooltip(product: Product) {
  const lastValueLabel = `Ultimo valor: ${formatCurrency(product.lastValue)}`;

  if (product.currentValue === product.lastValue || product.lastValue === 0) {
    return lastValueLabel;
  }

  const changeType = product.currentValue < product.lastValue ? 'queda' : 'alta';
  const changePercent = Math.abs((product.currentValue - product.lastValue) / product.lastValue);

  return `Apresentou uma ${changeType} de ${formatPercent(changePercent)} com relacao ao ultimo valor. ${lastValueLabel}`;
}
