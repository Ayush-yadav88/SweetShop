import { Bell, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface NavbarProps {
  title?: string;
}

export const Navbar = ({ title = 'Dashboard' }: NavbarProps) => {
  return (
    <header className="h-16 glass-strong border-b border-border/50 px-6 flex items-center justify-between sticky top-0 z-40">
      <div>
        <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      </div>
      
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
        </Button>
        
        <div className="flex items-center gap-3 pl-3 border-l border-border">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-foreground">Sarah Wilson</p>
            <p className="text-xs text-muted-foreground">Admin</p>
          </div>
          <Avatar className="w-9 h-9 border-2 border-primary/20">
            <AvatarFallback className="bg-primary/10 text-primary font-medium">
              SW
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
};
