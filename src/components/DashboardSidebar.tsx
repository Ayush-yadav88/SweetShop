import { useState } from 'react';
import { NavLink } from '@/components/NavLink';
import { 
  LayoutDashboard, 
  Candy, 
  Package, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShoppingCart,
  Users,
  TrendingUp,
  Tag,
  FileText,
  Bell,
  CreditCard,
  BarChart3,
  Boxes,
  Truck,
  Store,
  Gift,
  Star,
  Clock,
  MessageSquare,
  HelpCircle,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navSections = [
  {
    title: 'Main',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', badge: null },
      { icon: TrendingUp, label: 'Analytics', path: '/analytics', badge: null },
    ]
  },
  {
    title: 'Products',
    items: [
      { icon: Candy, label: 'All Sweets', path: '/sweets', badge: null },
      { icon: Package, label: 'Inventory', path: '/inventory', badge: '12' },
      { icon: Tag, label: 'Categories', path: '/categories', badge: null },
      { icon: Boxes, label: 'Stock Management', path: '/stock', badge: null },
    ]
  },
  {
    title: 'Orders & Sales',
    items: [
      { icon: ShoppingCart, label: 'Orders', path: '/orders', badge: '5' },
      { icon: Truck, label: 'Deliveries', path: '/deliveries', badge: '3' },
      { icon: CreditCard, label: 'Payments', path: '/payments', badge: null },
      { icon: FileText, label: 'Invoices', path: '/invoices', badge: null },
    ]
  },
  {
    title: 'Customers',
    items: [
      { icon: Users, label: 'All Customers', path: '/customers', badge: null },
      { icon: Star, label: 'Reviews', path: '/reviews', badge: '8' },
      { icon: Gift, label: 'Loyalty Program', path: '/loyalty', badge: null },
    ]
  },
  {
    title: 'Marketing',
    items: [
      { icon: Store, label: 'Promotions', path: '/promotions', badge: null },
      { icon: Bell, label: 'Notifications', path: '/notifications', badge: '15' },
    ]
  },
  {
    title: 'Reports',
    items: [
      { icon: BarChart3, label: 'Sales Report', path: '/reports/sales', badge: null },
      { icon: Clock, label: 'Activity Log', path: '/activity', badge: null },
    ]
  },
];

const bottomNavItems = [
  { icon: MessageSquare, label: 'Support', path: '/support', badge: '2' },
  { icon: HelpCircle, label: 'Help Center', path: '/help', badge: null },
  { icon: Settings, label: 'Settings', path: '/settings', badge: null },
];

export const DashboardSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      window.location.href = '/';
    }
  };

  return (
    <aside
      className={cn(
        "h-screen glass-strong border-r border-border/50 flex flex-col transition-all duration-300 sticky top-0",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-soft">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="animate-fade-in">
              <h1 className="font-bold text-lg text-foreground">Sweet Shop</h1>
              <p className="text-xs text-muted-foreground">Management</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation - Scrollable */}
      <div className="flex-1 overflow-y-auto p-3 space-y-6">
        {navSections.map((section, idx) => (
          <div key={idx}>
            {!collapsed && (
              <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {section.title}
              </h3>
            )}
            <div className="space-y-1">
              {section.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 relative",
                    "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent",
                    collapsed && "justify-center"
                  )}
                  activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="flex-1 animate-fade-in text-sm">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="px-2 py-0.5 text-xs font-semibold bg-primary/10 text-primary rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {collapsed && item.badge && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center shadow-soft">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="p-3 space-y-1 border-t border-border/50">
        {bottomNavItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 relative",
              "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent",
              collapsed && "justify-center"
            )}
            activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
          >
            <item.icon className="w-5 h-5 shrink-0" />
            {!collapsed && (
              <>
                <span className="flex-1 animate-fade-in text-sm">
                  {item.label}
                </span>
                {item.badge && (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-destructive/10 text-destructive rounded-full">
                    {item.badge}
                  </span>
                )}
              </>
            )}
            {collapsed && item.badge && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground text-xs font-bold rounded-full flex items-center justify-center shadow-soft">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
            "text-destructive hover:bg-destructive/10",
            collapsed && "justify-center"
          )}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && (
            <span className="flex-1 text-left animate-fade-in text-sm font-medium">
              Logout
            </span>
          )}
        </button>

        {/* Collapse Toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className={cn("w-full mt-2", collapsed && "justify-center")}
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <ChevronLeft className="w-5 h-5" />
              <span>Collapse</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  );
};