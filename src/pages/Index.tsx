import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, Star, Heart, Cake, ShoppingBag, Shield, Users, Zap, Check } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  const features = [
    { 
      icon: Cake, 
      title: 'Product Management', 
      desc: 'Add, edit, and manage your entire sweet inventory with ease' 
    },
    { 
      icon: ShoppingBag, 
      title: 'Order Tracking', 
      desc: 'Track customer orders from purchase to delivery seamlessly' 
    },
    { 
      icon: Users, 
      title: 'Customer Analytics', 
      desc: 'Understand your customers with detailed insights and reports' 
    },
    { 
      icon: Zap, 
      title: 'Fast & Reliable', 
      desc: 'Lightning fast performance with 99.9% uptime guarantee' 
    },
  ];

  const sweetCategories = [
    { name: 'Chocolates', emoji: '🍫', count: '50+ items' },
    { name: 'Candies', emoji: '🍬', count: '30+ items' },
    { name: 'Cakes', emoji: '🎂', count: '25+ items' },
    { name: 'Ice Cream', emoji: '🍦', count: '20+ items' },
    { name: 'Cookies', emoji: '🍪', count: '40+ items' },
    { name: 'Pastries', emoji: '🥐', count: '35+ items' },
  ];

  const pricingPlans = [
    { 
      name: 'Basic', 
      price: 'Free', 
      features: ['Browse all sweets', 'Add to cart', 'Order history', 'Email support'] 
    },
    { 
      name: 'Premium', 
      price: '$9.99/mo', 
      features: ['Everything in Basic', 'Priority delivery', 'Exclusive discounts', '24/7 support'],
      popular: true 
    },
  ];

  return (
    <div className="min-h-screen gradient-hero relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-primary/15 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-56 h-56 bg-accent/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-gold/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '4s' }} />
      <div className="absolute top-2/3 left-1/4 w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      
      {/* Floating Icons */}
      <div className="absolute top-20 right-20 animate-float opacity-30" style={{ animationDelay: '1s' }}>
        <Cake className="w-8 h-8 text-primary" />
      </div>
      <div className="absolute bottom-40 left-20 animate-float opacity-30" style={{ animationDelay: '3s' }}>
        <Heart className="w-6 h-6 text-accent" />
      </div>
      <div className="absolute top-1/2 left-1/3 animate-float opacity-30" style={{ animationDelay: '5s' }}>
        <Star className="w-5 h-5 text-gold" />
      </div>

      {/* Navbar */}
      <nav className="relative z-20 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-soft">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">Sweet Shop</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate('/login')}>
              Login
            </Button>
            <Button variant="premium" onClick={() => navigate('/login')}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-16 pb-24 px-4">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong mb-8 animate-fade-in">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span className="text-sm font-medium text-foreground">Trusted by 1000+ Sweet Shops</span>
          </div>

          {/* Heading */}
          <div className="space-y-6 max-w-3xl mx-auto animate-slide-up">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground leading-tight">
              The Sweetest Way to
              <span className="block gradient-primary bg-clip-text text-transparent" style={{ WebkitBackgroundClip: 'text' }}>
                Manage Your Shop
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              A modern, elegant solution to manage your confectionery business. From inventory to orders, we've got everything covered.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10 animate-slide-up stagger-2">
            <Button
              variant="premium"
              size="xl"
              onClick={() => navigate('/login')}
              className="group"
            >
              Start Shopping
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="glass"
              size="xl"
              onClick={() => navigate('/dashboard')}
            >
              Explore Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto mt-16 animate-slide-up stagger-3">
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">500+</div>
              <div className="text-sm text-muted-foreground">Sweets Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">10K+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">4.9★</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="relative z-10 py-20 px-4 bg-background/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Explore Our Categories
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From classic chocolates to artisan pastries, discover a world of sweetness
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {sweetCategories.map((category, index) => (
              <div
                key={category.name}
                className="glass-strong rounded-2xl p-6 text-center hover-lift cursor-pointer"
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <div className="text-4xl mb-3">{category.emoji}</div>
                <h3 className="font-semibold text-foreground text-sm">{category.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{category.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Powerful features to run your sweet shop efficiently
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="glass-strong rounded-2xl p-6 hover-lift"
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative z-10 py-20 px-4 bg-background/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Simple Pricing
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Choose the plan that fits your needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`glass-strong rounded-3xl p-8 relative ${plan.popular ? 'ring-2 ring-primary' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full text-xs font-medium gradient-primary text-primary-foreground">
                      Most Popular
                    </span>
                  </div>
                )}
                <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold text-foreground mb-6">{plan.price}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant={plan.popular ? 'premium' : 'outline'} 
                  className="w-full"
                  onClick={() => navigate('/login')}
                >
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admin CTA Section */}
      {/* <section className="relative z-10 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-strong rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 gradient-primary opacity-5" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Are you a Shop Owner?
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto mb-8">
                Access the admin panel to manage your products, track orders, and grow your business.
              </p>
              <Button 
                variant="gold" 
                size="lg"
                onClick={() => navigate('/admin/login')}
                className="group"
              >
                Admin Login
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section> */}

      {/* Footer */}
      <footer className="relative z-10 py-8 px-4 border-t border-border/50">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">Sweet Shop</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Made with ❤️ for sweet shop owners
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
