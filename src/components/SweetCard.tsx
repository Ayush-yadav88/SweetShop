import { Sweet, getStockStatus } from '@/types/sweet';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Sparkles } from 'lucide-react';

interface SweetCardProps {
  sweet: Sweet;
  onPurchase?: (sweet: Sweet) => void;
}

export const SweetCard = ({ sweet, onPurchase }: SweetCardProps) => {
  const stockStatus = getStockStatus(sweet.stock);
  
  const stockBadgeVariant = {
    'in-stock': 'success' as const,
    'low-stock': 'warning' as const,
    'out-of-stock': 'danger' as const,
  };

  const stockLabel = {
    'in-stock': `${sweet.stock} in stock`,
    'low-stock': `Only ${sweet.stock} left`,
    'out-of-stock': 'Out of stock',
  };

  return (
    <div className="group glass-strong rounded-2xl overflow-hidden hover-lift animate-fade-in">
      {/* Image placeholder with gradient */}
      <div className="h-40 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="w-12 h-12 text-primary/30 group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="absolute top-3 right-3">
          <Badge variant="pink">{sweet.category}</Badge>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5 space-y-4">
        <div>
          <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
            {sweet.name}
          </h3>
          {sweet.description && (
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {sweet.description}
            </p>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-foreground">
            ${sweet.price.toFixed(2)}
          </span>
          <Badge variant={stockBadgeVariant[stockStatus]}>
            {stockLabel[stockStatus]}
          </Badge>
        </div>
        
        <Button
          variant={stockStatus === 'out-of-stock' ? 'secondary' : 'premium'}
          className="w-full"
          disabled={stockStatus === 'out-of-stock'}
          onClick={() => onPurchase?.(sweet)}
        >
          <ShoppingBag className="w-4 h-4" />
          {stockStatus === 'out-of-stock' ? 'Unavailable' : 'Purchase'}
        </Button>
      </div>
    </div>
  );
};
