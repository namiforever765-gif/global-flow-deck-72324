import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useStore, brands, markets, mockUsers } from '@/lib/store';
import { cn } from '@/lib/utils';
import { useEffect } from 'react';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/engagements', label: 'Engagements' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/pricing', label: 'Pricing' },
  { path: '/channels', label: 'Channels' },
  { path: '/market-setup', label: 'Market Setup' },
  { path: '/inventory', label: 'Inventory' },
  { path: '/marketing', label: 'Marketing Console' },
  { path: '/insights', label: 'Insights & Signals' },
  { path: '/reports', label: 'Reports' },
  { path: '/tools', label: 'Tools' },
  { path: '/network', label: 'Network Directory' },
  { path: '/chat', label: 'Chat & Collaboration' },
];

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const { currentUser, currentBrand, currentMarket, setCurrentUser, setCurrentBrand, setCurrentMarket, toggleSearch } = useStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        toggleSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleSearch]);

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-full max-w-md p-8">
          <h1 className="text-2xl font-semibold mb-2 text-foreground">ScaleGlobal Hub</h1>
          <p className="text-sm text-muted-foreground mb-8">Select a user to continue (Demo)</p>
          <div className="space-y-2">
            {mockUsers.map((user) => (
              <Button
                key={user.id}
                onClick={() => setCurrentUser(user)}
                variant="outline"
                className="w-full justify-start"
              >
                <User className="mr-2 h-4 w-4" />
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
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation */}
      <header className="border-b border-border bg-card">
        <div className="flex items-center h-14 px-4 gap-6">
          <Link to="/" className="font-semibold text-base">
            ScaleGlobal Hub
          </Link>

          <nav className="hidden xl:flex items-center gap-1 flex-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors',
                  location.pathname === item.path ? 'bg-accent font-medium' : 'text-muted-foreground'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 ml-auto">
            <Button variant="ghost" size="sm" onClick={toggleSearch}>
              <Search className="h-4 w-4 mr-2" />
              <span className="text-xs text-muted-foreground">⌘K</span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  {currentBrand.name}
                  <ChevronDown className="ml-1 h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {brands.map((brand) => (
                  <DropdownMenuItem key={brand.id} onClick={() => setCurrentBrand(brand)}>
                    {brand.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  {currentMarket.code}
                  <ChevronDown className="ml-1 h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {markets.map((market) => (
                  <DropdownMenuItem key={market.id} onClick={() => setCurrentMarket(market)}>
                    {market.name} ({market.code})
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <User className="h-4 w-4 mr-2" />
                  {currentUser.name}
                  <ChevronDown className="ml-1 h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <div className="px-2 py-1.5 text-xs text-muted-foreground">{currentUser.role}</div>
                <DropdownMenuItem onClick={() => setCurrentUser(null)}>Sign Out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>
    </div>
  );
}
