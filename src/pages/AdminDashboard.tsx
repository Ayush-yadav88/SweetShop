import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { mockSweets, categories } from '@/data/sweets';
import { Sweet, getStockStatus } from '@/types/sweet';
import { toast } from 'sonner';
import {
  Shield,
  Plus,
  Pencil,
  Trash2,
  Search,
  Package,
  DollarSign,
  ShoppingBag,
  TrendingUp,
  LogOut,
  X,
  Sparkles,
  LayoutDashboard,
  Candy,
  Settings,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const AdminDashboard = () => {
  const [sweets, setSweets] = useState<Sweet[]>(mockSweets);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSweet, setEditingSweet] = useState<Sweet | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products'>('dashboard');

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: categories[1],
    price: '',
    stock: '',
    description: '',
    image: '',
  });

  const filteredSweets = sweets.filter((sweet) =>
    sweet.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = [
    { title: 'Total Products', value: sweets.length.toString(), icon: Package, color: 'bg-primary/10 text-primary' },
    { title: 'Total Revenue', value: '$12,450', icon: DollarSign, color: 'bg-gold/10 text-gold' },
    { title: 'Orders Today', value: '48', icon: ShoppingBag, color: 'bg-accent/10 text-accent' },
    { title: 'Growth', value: '+24%', icon: TrendingUp, color: 'bg-emerald-500/10 text-emerald-500' },
  ];

  const openAddModal = () => {
    setEditingSweet(null);
    setFormData({
      name: '',
      category: categories[1],
      price: '',
      stock: '',
      description: '',
      image: '',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (sweet: Sweet) => {
    setEditingSweet(sweet);
    setFormData({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price.toString(),
      stock: sweet.stock.toString(),
      description: sweet.description || '',
      image: sweet.image || '',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingSweet) {
      // Update
      setSweets(sweets.map(s => 
        s.id === editingSweet.id 
          ? { ...s, ...formData, price: parseFloat(formData.price), stock: parseInt(formData.stock) }
          : s
      ));
      toast.success('Sweet updated successfully!');
    } else {
      // Add new
      const newSweet: Sweet = {
        id: `sweet-${Date.now()}`,
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        description: formData.description,
        image: formData.image,
      };
      setSweets([...sweets, newSweet]);
      toast.success('Sweet added successfully!');
    }
    
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this sweet?')) {
      setSweets(sweets.filter(s => s.id !== id));
      toast.success('Sweet deleted successfully!');
    }
  };

  const stockStatus = (stock: number) => {
    const status = getStockStatus(stock);
    const variants: Record<string, 'success' | 'warning' | 'danger'> = {
      'In Stock': 'success',
      'Low Stock': 'warning',
      'Out of Stock': 'danger',
    };
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', tab: 'dashboard' as const },
    { icon: Candy, label: 'Products', tab: 'products' as const },
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800/50 border-r border-slate-700/50 flex flex-col">
        {/* Logo */}
        <div className="p-4 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-amber-600 flex items-center justify-center">
              <Shield className="w-5 h-5 text-slate-900" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-white">Admin</h1>
              <p className="text-xs text-slate-400">Sweet Shop</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab)}
              className={cn(
                "flex items-center gap-3 w-full px-3 py-3 rounded-xl transition-all duration-200",
                activeTab === item.tab
                  ? "bg-gold/20 text-gold"
                  : "text-slate-400 hover:text-white hover:bg-slate-700/50"
              )}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-slate-700/50 space-y-2">
          <Link to="/">
            <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white">
              <Sparkles className="w-5 h-5 mr-3" />
              View Shop
            </Button>
          </Link>
          <Link to="/admin/login">
            <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-red-400">
              <LogOut className="w-5 h-5 mr-3" />
              Logout
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        {activeTab === 'dashboard' ? (
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl font-bold text-white">Dashboard</h1>
              <p className="text-slate-400">Welcome back! Here's your shop overview.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div key={stat.title} className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
                  <div className="flex items-center justify-between mb-4">
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.color)}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.title}</div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
              <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
              <div className="flex flex-wrap gap-3">
                <Button variant="gold" onClick={openAddModal}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Sweet
                </Button>
                <Button variant="outline" onClick={() => setActiveTab('products')} className="border-slate-600 text-slate-300 hover:bg-slate-700">
                  <Package className="w-4 h-4 mr-2" />
                  Manage Products
                </Button>
              </div>
            </div>

            {/* Recent Products */}
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
              <h2 className="text-lg font-semibold text-white mb-4">Recent Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {sweets.slice(0, 4).map((sweet) => (
                  <div key={sweet.id} className="bg-slate-700/30 rounded-xl p-4 border border-slate-600/30">
                    <div className="aspect-square rounded-lg bg-slate-600/30 mb-3 flex items-center justify-center text-4xl">
                      {sweet.category === 'Chocolates' ? '🍫' : 
                       sweet.category === 'Candies' ? '🍬' : 
                       sweet.category === 'Cakes' ? '🎂' : 
                       sweet.category === 'Cookies' ? '🍪' : '🍰'}
                    </div>
                    <h3 className="font-medium text-white text-sm truncate">{sweet.name}</h3>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-gold font-semibold">${sweet.price.toFixed(2)}</span>
                      {stockStatus(sweet.stock)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white">Products</h1>
                <p className="text-slate-400">Manage your sweet shop products</p>
              </div>
              <Button variant="gold" onClick={openAddModal}>
                <Plus className="w-4 h-4 mr-2" />
                Add Sweet
              </Button>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search sweets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 pl-10"
              />
            </div>

            {/* Products Table */}
            <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700/50">
                      <th className="text-left p-4 text-sm font-medium text-slate-400">Product</th>
                      <th className="text-left p-4 text-sm font-medium text-slate-400">Category</th>
                      <th className="text-left p-4 text-sm font-medium text-slate-400">Price</th>
                      <th className="text-left p-4 text-sm font-medium text-slate-400">Stock</th>
                      <th className="text-right p-4 text-sm font-medium text-slate-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSweets.map((sweet) => (
                      <tr key={sweet.id} className="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-slate-700/50 flex items-center justify-center text-xl">
                              {sweet.category === 'Chocolates' ? '🍫' : 
                               sweet.category === 'Candies' ? '🍬' : 
                               sweet.category === 'Cakes' ? '🎂' : 
                               sweet.category === 'Cookies' ? '🍪' : '🍰'}
                            </div>
                            <div>
                              <div className="font-medium text-white">{sweet.name}</div>
                              <div className="text-xs text-slate-400 truncate max-w-[200px]">{sweet.description}</div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge variant="pink">{sweet.category}</Badge>
                        </td>
                        <td className="p-4">
                          <span className="text-gold font-semibold">${sweet.price.toFixed(2)}</span>
                        </td>
                        <td className="p-4">
                          {stockStatus(sweet.stock)}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-end gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => openEditModal(sweet)}
                              className="text-slate-400 hover:text-white"
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleDelete(sweet.id)}
                              className="text-slate-400 hover:text-red-400"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl w-full max-w-md border border-slate-700 animate-scale-in">
            <div className="flex items-center justify-between p-6 border-b border-slate-700">
              <h2 className="text-xl font-semibold text-white">
                {editingSweet ? 'Edit Sweet' : 'Add New Sweet'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-2">
                <Label className="text-white">Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-slate-700/50 border-slate-600 text-white"
                  placeholder="Chocolate Truffle"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-white">Category</Label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-slate-700/50 border border-slate-600 text-white"
                >
                  {categories.filter(c => c !== 'All').map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Price ($)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                    className="bg-slate-700/50 border-slate-600 text-white"
                    placeholder="9.99"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white">Stock</Label>
                  <Input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    required
                    className="bg-slate-700/50 border-slate-600 text-white"
                    placeholder="50"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label className="text-white">Description</Label>
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="bg-slate-700/50 border-slate-600 text-white"
                  placeholder="Delicious handmade chocolate..."
                />
              </div>
              
              <div className="flex gap-3 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700"
                >
                  Cancel
                </Button>
                <Button type="submit" variant="gold" className="flex-1">
                  {editingSweet ? 'Update' : 'Add Sweet'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
