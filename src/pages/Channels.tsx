import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { channels } from '@/lib/data';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '@/lib/store';

interface Order {
  id: string;
  skuCode: string;
  quantity: number;
  value: number;
  orderDate: string;
  status: 'Pending' | 'Shipped' | 'Delivered';
}

const mockOrders: Order[] = [
  { id: 'ORD-1001', skuCode: 'WB-C500', quantity: 500, value: 12500, orderDate: '2025-10-15', status: 'Delivered' },
  { id: 'ORD-1002', skuCode: 'WB-MultiV', quantity: 300, value: 8900, orderDate: '2025-10-20', status: 'Shipped' },
  { id: 'ORD-1003', skuCode: 'WB-SleepG', quantity: 200, value: 6400, orderDate: '2025-10-28', status: 'Pending' },
];

export default function Channels() {
  const { currentUser, currentMarket } = useStore();
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null);
  const [orders] = useState<Order[]>(mockOrders);

  const handleRequestIntro = (channelName: string) => {
    toast.success(`Introduction request created for ${channelName}`, {
      description: 'Task added to Engagements → Access Workplan'
    });
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive'> = {
      Live: 'default',
      Pending: 'secondary',
      Blocked: 'destructive',
    };
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  const getOrderStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'outline'> = {
      Delivered: 'default',
      Shipped: 'secondary',
      Pending: 'outline',
    };
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  const totalRevenue = orders.reduce((sum, order) => sum + order.value, 0);

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold mb-2">Channels</h1>
        <p className="text-sm text-muted-foreground">Retail, Marketplace & Wholesale Activation</p>
      </div>

      {selectedChannel ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={() => setSelectedChannel(null)}>
              ← Back to Channels
            </Button>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="bg-muted">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="orders">Orders</TabsTrigger>
              <TabsTrigger value="terms">Trade Terms</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">{selectedChannel}</h2>
                <p className="text-sm text-muted-foreground">Channel activation details and performance metrics</p>
              </Card>
            </TabsContent>

            <TabsContent value="orders" className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  {orders.length} orders · ${totalRevenue.toLocaleString()} total revenue
                </div>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  New Order
                </Button>
              </div>

              <Card>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-border">
                      <tr className="text-left">
                        <th className="p-4 text-xs font-semibold text-muted-foreground">Order ID</th>
                        <th className="p-4 text-xs font-semibold text-muted-foreground">SKU Code</th>
                        <th className="p-4 text-xs font-semibold text-muted-foreground">Quantity</th>
                        <th className="p-4 text-xs font-semibold text-muted-foreground">Value</th>
                        <th className="p-4 text-xs font-semibold text-muted-foreground">Order Date</th>
                        <th className="p-4 text-xs font-semibold text-muted-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-b border-border last:border-0 hover:bg-accent/50">
                          <td className="p-4 text-sm font-medium">{order.id}</td>
                          <td className="p-4 text-sm">{order.skuCode}</td>
                          <td className="p-4 text-sm">{order.quantity.toLocaleString()}</td>
                          <td className="p-4 text-sm font-mono">${order.value.toLocaleString()}</td>
                          <td className="p-4 text-sm text-muted-foreground">{order.orderDate}</td>
                          <td className="p-4">{getOrderStatusBadge(order.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="terms">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Trade Terms & Conditions</h3>
                <div className="text-sm text-muted-foreground">
                  Payment terms, commission structure, and partnership details
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Retail */}
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground uppercase mb-4">Retail</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {channels.filter(c => c.type === 'Retail').map((channel) => (
                <Card key={channel.id} className="p-6 hover:shadow-md transition-all duration-150">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold">{channel.name}</h3>
                      <div className="text-xs text-muted-foreground mt-1">
                        {channel.markets.join(', ')}
                      </div>
                    </div>
                    {getStatusBadge(channel.status)}
                  </div>
                  <div className="text-xs text-muted-foreground mb-4">{channel.tradeTerms}</div>
                  <div className="flex gap-2">
                    {channel.status === 'Live' && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => setSelectedChannel(channel.name)}
                      >
                        View Orders
                      </Button>
                    )}
                    {channel.introAvailable && channel.status !== 'Live' && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleRequestIntro(channel.name)}
                      >
                        <Plus className="h-3 w-3 mr-1" />
                        Request Intro
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Marketplaces */}
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground uppercase mb-4">Marketplaces</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {channels.filter(c => c.type === 'Marketplace').map((channel) => (
                <Card key={channel.id} className="p-6 hover:shadow-md transition-all duration-150">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold">{channel.name}</h3>
                      <div className="text-xs text-muted-foreground mt-1">
                        {channel.markets.join(', ')}
                      </div>
                    </div>
                    {getStatusBadge(channel.status)}
                  </div>
                  <div className="text-xs text-muted-foreground mb-4">{channel.tradeTerms}</div>
                  <div className="flex gap-2">
                    {channel.status === 'Live' && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => setSelectedChannel(channel.name)}
                      >
                        View Orders
                      </Button>
                    )}
                    {channel.introAvailable && channel.status !== 'Live' && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleRequestIntro(channel.name)}
                      >
                        <Plus className="h-3 w-3 mr-1" />
                        Request Intro
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Wholesale/Rx */}
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground uppercase mb-4">Wholesale / Rx</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {channels.filter(c => c.type === 'Wholesale/Rx').map((channel) => (
                <Card key={channel.id} className="p-6 hover:shadow-md transition-all duration-150">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold">{channel.name}</h3>
                      <div className="text-xs text-muted-foreground mt-1">
                        {channel.markets.join(', ')}
                      </div>
                    </div>
                    {getStatusBadge(channel.status)}
                  </div>
                  <div className="text-xs text-muted-foreground mb-4">{channel.tradeTerms}</div>
                  <div className="flex gap-2">
                    {channel.status === 'Live' && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => setSelectedChannel(channel.name)}
                      >
                        View Orders
                      </Button>
                    )}
                    {channel.introAvailable && channel.status !== 'Live' && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleRequestIntro(channel.name)}
                      >
                        <Plus className="h-3 w-3 mr-1" />
                        Request Intro
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
