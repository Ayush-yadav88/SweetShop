import { DashboardLayout } from '@/layouts/DashboardLayout';
import { StatsCard } from '@/components/StatsCard';
import { SweetCard } from '@/components/SweetCard';
import { mockSweets } from '@/data/sweets';
import { DollarSign, ShoppingBag, Package, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';
import { Sweet } from '@/types/sweet';

const Dashboard = () => {
  const handlePurchase = (sweet: Sweet) => {
    toast.success(`Added ${sweet.name} to cart!`, {
      description: `$${sweet.price.toFixed(2)}`,
    });
  };

  const stats = [
    { 
      title: 'Total Revenue', 
      value: '$12,450', 
      icon: DollarSign,
      trend: { value: 12.5, isPositive: true }
    },
    { 
      title: 'Orders Today', 
      value: '48', 
      icon: ShoppingBag,
      trend: { value: 8.2, isPositive: true }
    },
    { 
      title: 'Products', 
      value: '156', 
      icon: Package,
      trend: { value: 3, isPositive: false }
    },
    { 
      title: 'Growth', 
      value: '+24%', 
      icon: TrendingUp,
      trend: { value: 4.1, isPositive: true }
    },
  ];

  const featuredSweets = mockSweets.slice(0, 4);

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={stat.title} className={`stagger-${index + 1}`}>
              <StatsCard {...stat} />
            </div>
          ))}
        </div>

        {/* Featured Sweets */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-foreground">Featured Sweets</h3>
            <a href="/sweets" className="text-sm text-primary hover:underline">
              View all →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredSweets.map((sweet, index) => (
              <div key={sweet.id} className={`stagger-${index + 1}`}>
                <SweetCard sweet={sweet} onPurchase={handlePurchase} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
