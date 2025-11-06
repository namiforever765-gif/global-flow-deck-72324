import { Link } from 'react-router-dom';
import { ChevronDown, Home, Briefcase, Package, MessageSquare, BarChart3, Menu, User, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { NavLink } from '@/components/NavLink';
import { useStore, brands, markets, mockUsers } from '@/lib/store';
import { useState } from 'react';

const primaryNavItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/engagements', label: 'Engagements', icon: Briefcase },
  { path: '/portfolio', label: 'Portfolio', icon: Package },
  { path: '/chat', label: 'Chats & Collaboration', icon: MessageSquare },
  { path: '/reports', label: 'Reports', icon: BarChart3 },
];

const secondaryNavItems = [
  { path: '/pricing', label: 'Pricing' },
  { path: '/channels', label: 'Channels' },
  { path: '/finance', label: 'Finance' },
  { path: '/market-setup', label: 'Market Setup' },
  { path: '/inventory', label: 'Inventory' },
  { path: '/marketing', label: 'Marketing Console' },
  { path: '/insights', label: 'Insights & Signals' },
  { path: '/tools', label: 'Tools' },
  { path: '/network', label: 'Network Directory' },
];

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { currentUser, currentBrand, currentMarket, setCurrentUser, setCurrentBrand, setCurrentMarket } = useStore();
  const [moreOpen, setMoreOpen] = useState(false);

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-full max-w-md p-8 bg-card rounded-lg shadow-lg">
          <h1 className="text-2xl font-semibold mb-2 text-foreground">Regnova Hub</h1>
          <p className="text-sm text-muted-foreground mb-8">Select a user to continue (Demo)</p>
          <div className="space-y-2">
            {mockUsers.map((user) => (
              <Button
                key={user.id}
                onClick={() => setCurrentUser(user)}
                variant="outline"
                className="w-full justify-start h-auto py-3 hover:bg-primary/5 transition-all duration-150"
              >
                <User className="mr-3 h-4 w-4" />
                <div className="text-left flex-1">
                  <div className="font-medium">{user.name}</div>
                  <div className="text-xs text-muted-foreground">{user.role}</div>
                </div>
              </Button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex w-full bg-background">
      {/* Left Sidebar */}
      <aside className="w-64 bg-card border-r border-border flex flex-col">
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-border">
          <Link to="/" className="font-semibold text-lg text-foreground">
            Regnova Hub
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {primaryNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-accent transition-all duration-150"
              activeClassName="bg-primary/10 text-primary font-medium"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}

          {/* More Section */}
          <Collapsible open={moreOpen} onOpenChange={setMoreOpen}>
            <CollapsibleTrigger className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-accent transition-all duration-150">
              <div className="flex items-center gap-3">
                <Menu className="h-4 w-4" />
                <span>More</span>
              </div>
              <ChevronRight className={`h-4 w-4 transition-transform duration-150 ${moreOpen ? 'rotate-90' : ''}`} />
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-1 space-y-1">
              {secondaryNavItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className="flex items-center px-3 py-2 ml-7 rounded-lg text-sm text-muted-foreground hover:bg-accent transition-all duration-150"
                  activeClassName="bg-primary/10 text-primary font-medium"
                >
                  {item.label}
                </NavLink>
              ))}
            </CollapsibleContent>
          </Collapsible>
        </nav>

        {/* Bottom User Section */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{currentUser.name}</div>
              <div className="text-xs text-muted-foreground truncate">{currentUser.role}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-card border-b border-border flex items-center px-6 gap-4">
          <div className="flex items-center gap-3 ml-auto">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  {currentBrand.name}
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="z-50 bg-card">
                {brands.map((brand) => (
                  <DropdownMenuItem key={brand.id} onClick={() => setCurrentBrand(brand)}>
                    {brand.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  {currentMarket.code}
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="z-50 bg-card">
                {markets.map((market) => (
                  <DropdownMenuItem key={market.id} onClick={() => setCurrentMarket(market)}>
                    {market.name} ({market.code})
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <User className="h-4 w-4" />
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="z-50 bg-card">
                <div className="px-2 py-1.5 text-xs text-muted-foreground">{currentUser.role}</div>
                <DropdownMenuItem onClick={() => setCurrentUser(null)}>Sign Out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
