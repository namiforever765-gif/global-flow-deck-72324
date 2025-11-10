import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Download, Package, Truck, CheckCircle, Clock } from 'lucide-react';

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Mock order data
  const order = {
    id: 'ORD-2024-001',
    engagementId: 'eng-001',
    engagementTitle: 'WB Indonesia × Kalbe × Retail',
    sku: 'WB-C500',
    skuName: 'Vitamin C 500mg',
    variant: '60 tablets',
    quantity: 2400,
    channel: 'Watsons',
    market: 'Indonesia',
    status: 'Delivered',
    orderDate: '2024-01-15',
    shippedDate: '2024-01-18',
    deliveredDate: '2024-01-22',
    financialLink: 'INV-2024-045',
    grossMargin: 47.8,
    tax: 11.2,
    rebate: 3.5
  };

  const timeline = [
    { status: 'Created', date: order.orderDate, icon: Clock, completed: true },
    { status: 'Processing', date: '2024-01-16', icon: Package, completed: true },
    { status: 'Shipped', date: order.shippedDate, icon: Truck, completed: true },
    { status: 'Delivered', date: order.deliveredDate, icon: CheckCircle, completed: true }
  ];

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <Button
        variant="ghost"
        onClick={() => navigate('/orders')}
        className="mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Orders
      </Button>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Header */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-semibold mb-2">{order.id}</h1>
                <p className="text-sm text-muted-foreground">
                  Created on {new Date(order.orderDate).toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </p>
              </div>
              <Badge className="bg-green-600">{order.status}</Badge>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Linked Engagement</div>
                <div className="font-medium text-sm">{order.engagementTitle}</div>
                <div className="text-xs text-muted-foreground">{order.engagementId}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Channel</div>
                <div className="font-medium">{order.channel}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Market</div>
                <Badge variant="secondary">{order.market}</Badge>
              </div>
            </div>
          </Card>

          {/* SKU Details */}
          <Card className="p-6">
            <h2 className="font-semibold mb-4">Product Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-medium">{order.skuName}</div>
                  <div className="text-sm text-muted-foreground">{order.sku} • {order.variant}</div>
                </div>
                <div className="text-right">
                  <div className="font-medium">{order.quantity.toLocaleString()} units</div>
                  <div className="text-xs text-muted-foreground">Quantity ordered</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Timeline */}
          <Card className="p-6">
            <h2 className="font-semibold mb-6">Order Timeline</h2>
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className={`p-2 rounded-full ${item.completed ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{item.status}</div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(item.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                  </div>
                  {item.completed && (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Documents */}
          <Card className="p-6">
            <h2 className="font-semibold mb-4">Documents</h2>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Invoice ({order.financialLink})
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Packing List
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Shipping Label
              </Button>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Finance Summary */}
          <Card className="p-6">
            <h2 className="font-semibold mb-4">Finance Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Gross Margin</span>
                <span className="font-medium text-green-600">{order.grossMargin}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax</span>
                <span className="font-medium">{order.tax}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Rebate Applied</span>
                <span className="font-medium">{order.rebate}%</span>
              </div>
              {order.financialLink && (
                <div className="pt-3 border-t">
                  <div className="text-xs text-muted-foreground mb-1">Financial Link</div>
                  <Badge variant="outline">{order.financialLink}</Badge>
                </div>
              )}
            </div>
          </Card>

          {/* Engagement Link */}
          <Card className="p-6">
            <h2 className="font-semibold mb-3">Linked Engagement</h2>
            <p className="text-sm mb-4">{order.engagementTitle}</p>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => navigate(`/engagement/${order.engagementId}`)}
            >
              View Engagement
            </Button>
          </Card>

          {/* Actions */}
          <Card className="p-6">
            <h2 className="font-semibold mb-3">Actions</h2>
            <div className="space-y-2">
              <Button variant="outline" className="w-full">
                Update Status
              </Button>
              <Button variant="outline" className="w-full">
                Generate Invoice
              </Button>
              <Button variant="outline" className="w-full">
                Contact Support
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
