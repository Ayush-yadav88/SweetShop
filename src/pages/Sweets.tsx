import { useState, useMemo } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { SweetCard } from '@/components/SweetCard';
import { SearchFilter } from '@/components/SearchFilter';
import { mockSweets, categories } from '@/data/sweets';
import { toast } from 'sonner';
import { Sweet } from '@/types/sweet';

const Sweets = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSweets = useMemo(() => {
    return mockSweets.filter((sweet) => {
      const matchesSearch = sweet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sweet.description?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || sweet.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handlePurchase = (sweet: Sweet) => {
    toast.success(`Added ${sweet.name} to cart!`, {
      description: `$${sweet.price.toFixed(2)}`,
    });
  };

  return (
    <DashboardLayout title="Sweets">
      <div className="space-y-6">
        <SearchFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={categories}
        />

        {filteredSweets.length === 0 ? (
          <div className="glass-strong rounded-2xl p-12 text-center animate-fade-in">
            <p className="text-muted-foreground">No sweets found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredSweets.map((sweet, index) => (
              <div 
                key={sweet.id} 
                style={{ animationDelay: `${index * 0.05}s` }}
                className="animate-slide-up opacity-0"
              >
                <SweetCard sweet={sweet} onPurchase={handlePurchase} />
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Sweets;
