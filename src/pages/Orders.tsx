import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Eye, FileText } from 'lucide-react';

interface Order {
  id: string;
  engagementId: string;
  engagementTitle: string;
  sku: string;
  skuName: string;
  quantity: number;
  channel: string;
  market: string;
  status: 'Draft' | 'Processing' | 'Shipped' | 'Delivered' | 'Invoiced';
  orderDate: string;
  financialLink?: string;
}

const mockOrders: Order[] = [
  {
    id: 'ORD-2024-001',
    engagementId: 'eng-001',
    engagementTitle: 'WB Indonesia × Kalbe × Retail',
    sku: 'WB-C500',
    skuName: 'Vitamin C 500mg',
    quantity: 2400,
    channel: 'Watsons',
    market: 'Indonesia',
    status: 'Delivered',
    orderDate: '2024-01-15',
    financialLink: 'INV-2024-045'
  },
  {
    id: 'ORD-2024-002',
    engagementId: 'eng-002',
    engagementTitle: 'WB Singapore × Direct × E-commerce',
    sku: 'WB-SleepG',
    skuName: 'Sleep Gummies',
    quantity: 1200,
    channel: 'Shopee',
    market: 'Singapore',
    status: 'Shipped',
    orderDate: '2024-01-20'
  },
  {
    id: 'ORD-2024-003',
    engagementId: 'eng-001',
    engagementTitle: 'WB Indonesia × Kalbe × Retail',
    sku: 'WB-DermaS',
    skuName: 'Derma Shield SPF50',
    quantity: 1800,
    channel: 'Guardian',
    market: 'Indonesia',
    status: 'Processing',
    orderDate: '2024-01-25'
  },
  {
    id: 'ORD-2024-004',
    engagementId: 'eng-003',
    engagementTitle: 'WB Philippines × Metro × Wholesale',
    sku: 'WB-MultiV',
    skuName: 'Multivitamin Plus',
    quantity: 3200,
    channel: 'Metro Pharma',
    market: 'Philippines',
    status: 'Delivered',
    orderDate: '2024-01-10',
    financialLink: 'INV-2024-032'
  },
  {
    id: 'ORD-2024-005',
    engagementId: 'eng-002',
    engagementTitle: 'WB Singapore × Direct × E-commerce',
    sku: 'WB-C500',
    skuName: 'Vitamin C 500mg',
    quantity: 960,
    channel: 'Lazada',
    market: 'Singapore',
    status: 'Draft',
    orderDate: '2024-01-28'
  }
];

export default function Orders() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.skuName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.engagementTitle.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Delivered': return 'default';
      case 'Shipped': return 'secondary';
      case 'Processing': return 'outline';
      case 'Draft': return 'outline';
      case 'Invoiced': return 'default';
      default: return 'outline';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'text-green-600';
      case 'Shipped': return 'text-blue-600';
      case 'Processing': return 'text-yellow-600';
      case 'Draft': return 'text-gray-600';
      case 'Invoiced': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  const statusCounts = {
    Total: mockOrders.length,
    Active: mockOrders.filter(o => o.status === 'Processing').length,
    Shipped: mockOrders.filter(o => o.status === 'Shipped').length,
    Delivered: mockOrders.filter(o => o.status === 'Delivered').length
  };

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Orders</h1>
            <p className="text-sm text-muted-foreground">Centralized order management and tracking</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="text-sm text-muted-foreground mb-1">Total Orders</div>
            <div className="text-2xl font-semibold">{statusCounts.Total}</div>
          </Card>
          <Card className="p-4">
            <div className="text-sm text-muted-foreground mb-1">Active</div>
            <div className="text-2xl font-semibold text-yellow-600">{statusCounts.Active}</div>
          </Card>
          <Card className="p-4">
            <div className="text-sm text-muted-foreground mb-1">Shipped</div>
            <div className="text-2xl font-semibold text-blue-600">{statusCounts.Shipped}</div>
          </Card>
          <Card className="p-4">
            <div className="text-sm text-muted-foreground mb-1">Delivered</div>
            <div className="text-2xl font-semibold text-green-600">{statusCounts.Delivered}</div>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by Order ID, SKU, or Engagement..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Draft', 'Processing', 'Shipped', 'Delivered', 'Invoiced'].map((status) => (
              <Button
                key={status}
                size="sm"
                variant={statusFilter === status ? 'default' : 'outline'}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-4 text-sm font-medium">Order ID</th>
                <th className="text-left p-4 text-sm font-medium">Linked Engagement</th>
                <th className="text-left p-4 text-sm font-medium">SKU</th>
                <th className="text-left p-4 text-sm font-medium">Quantity</th>
                <th className="text-left p-4 text-sm font-medium">Channel</th>
                <th className="text-left p-4 text-sm font-medium">Market</th>
                <th className="text-left p-4 text-sm font-medium">Status</th>
                <th className="text-left p-4 text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-t border-border hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="font-medium">{order.id}</div>
                    <div className="text-xs text-muted-foreground">{order.orderDate}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm">{order.engagementTitle}</div>
                    <div className="text-xs text-muted-foreground">{order.engagementId}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm font-medium">{order.skuName}</div>
                    <div className="text-xs text-muted-foreground">{order.sku}</div>
                  </td>
                  <td className="p-4 text-sm">{order.quantity.toLocaleString()} units</td>
                  <td className="p-4 text-sm">{order.channel}</td>
                  <td className="p-4">
                    <Badge variant="secondary" className="text-xs">
                      {order.market}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <Badge variant={getStatusVariant(order.status)} className={getStatusColor(order.status)}>
                      {order.status}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => navigate(`/order/${order.id}`)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      {order.financialLink && (
                        <Button size="sm" variant="ghost">
                          <FileText className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No orders match your search criteria
        </div>
      )}
    </div>
  );
}
