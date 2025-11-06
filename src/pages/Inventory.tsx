import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { inventoryData } from '@/lib/data';
import { AlertCircle, Package, TrendingUp, Clock } from 'lucide-react';
import { toast } from 'sonner';

export default function Inventory() {
  const handleReplenish = (sku: string, market: string) => {
    toast.success(`PO draft created for ${sku} in ${market}`, {
      description: 'Suggested quantity calculated based on velocity and lead time'
    });
  };

  const getRiskBadge = (risk: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive'> = {
      Low: 'secondary',
      Medium: 'default',
      High: 'destructive',
      Excess: 'secondary',
    };
    return <Badge variant={variants[risk] || 'secondary'}>{risk}</Badge>;
  };

  const totalOnHand = inventoryData.reduce((sum, item) => sum + item.onHand, 0);
  const avgCover = Math.round(inventoryData.reduce((sum, item) => sum + item.cover, 0) / inventoryData.length);
  const oosRisk = inventoryData.filter(item => item.cover < 10).length;

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Inventory</h1>
        <p className="text-sm text-muted-foreground">Stock, Cover, PO Rhythm & Transfers</p>
      </div>

      {/* Summary Chips */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <Package className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">On-hand Units</span>
          </div>
          <div className="text-2xl font-semibold">{totalOnHand.toLocaleString()}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Avg Cover</span>
          </div>
          <div className="text-2xl font-semibold">{avgCover}d</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <AlertCircle className="h-4 w-4 text-destructive" />
            <span className="text-xs text-muted-foreground">OOS Risk</span>
          </div>
          <div className="text-2xl font-semibold text-destructive">{oosRisk}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Transfers</span>
          </div>
          <div className="text-2xl font-semibold">2</div>
        </Card>
      </div>

      {/* Inventory Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr>
                <th className="text-left p-4 text-xs font-semibold text-muted-foreground">SKU</th>
                <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Market</th>
                <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Warehouse</th>
                <th className="text-right p-4 text-xs font-semibold text-muted-foreground">On-hand</th>
                <th className="text-right p-4 text-xs font-semibold text-muted-foreground">30d Velocity</th>
                <th className="text-right p-4 text-xs font-semibold text-muted-foreground">Cover</th>
                <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Risk</th>
                <th className="text-right p-4 text-xs font-semibold text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {inventoryData.map((item, index) => (
                <tr key={index} className="border-b border-border hover:bg-muted/30">
                  <td className="p-4 text-sm font-medium">{item.sku}</td>
                  <td className="p-4 text-sm">{item.market}</td>
                  <td className="p-4 text-sm text-muted-foreground">{item.warehouse}</td>
                  <td className="p-4 text-sm font-mono text-right">{item.onHand.toLocaleString()}</td>
                  <td className="p-4 text-sm font-mono text-right">{item.velocity}/mo</td>
                  <td className="p-4 text-sm font-mono text-right">
                    <span className={item.cover < 10 ? 'text-destructive font-semibold' : ''}>
                      {item.cover}d
                    </span>
                  </td>
                  <td className="p-4">{getRiskBadge(item.risk)}</td>
                  <td className="p-4 text-right">
                    {(item.risk === 'High' || item.cover < 15) && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReplenish(item.sku, item.market)}
                      >
                        Replenish
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="mt-6 p-4 bg-muted/50 rounded-md text-sm text-muted-foreground">
        <div className="font-medium mb-2">Replenishment Logic</div>
        <p className="text-xs">
          Suggested qty = (velocity × lead time) + safety stock − current on-hand. 
          System considers MOQ and pack size constraints. Cross-market transfers suggested when cover imbalance {'>'} 35 days.
        </p>
      </div>
    </div>
  );
}
