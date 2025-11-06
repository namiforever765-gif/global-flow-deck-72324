import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { skus } from '@/lib/data';
import { ChevronRight, FileText, Image, CheckCircle2 } from 'lucide-react';

export default function Portfolio() {
  const [filter, setFilter] = useState<string>('All');

  const filteredSKUs = filter === 'All' ? skus : skus.filter(s => s.status === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live': return 'bg-green-500';
      case 'Access-ready': return 'bg-blue-500';
      case 'Strategy-fit': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Portfolio</h1>
        <p className="text-sm text-muted-foreground">Products, Assets, Compliance & Readiness</p>
      </div>

      <div className="flex gap-6">
        {/* Filter Rail */}
        <div className="w-48 flex-shrink-0">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">Market Readiness</div>
            {['All', 'Live', 'Access-ready', 'Strategy-fit'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`w-full text-left px-3 py-1.5 text-sm rounded-md transition-colors ${
                  filter === f ? 'bg-accent font-medium' : 'hover:bg-accent/50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* SKU Grid */}
        <div className="flex-1">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSKUs.map((sku) => (
              <Card key={sku.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(sku.status)}`} />
                    <span className="text-xs text-muted-foreground">{sku.status}</span>
                  </div>
                  <div className="text-xs font-semibold text-primary">{sku.readinessScore}/100</div>
                </div>

                <div className="mb-3">
                  <div className="font-medium mb-1">{sku.name}</div>
                  <div className="text-xs text-muted-foreground">{sku.id} · {sku.category}</div>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {sku.markets.length > 0 ? (
                    sku.markets.map((market) => (
                      <Badge key={market} variant="secondary" className="text-xs">
                        {market}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-xs text-muted-foreground">No markets</span>
                  )}
                </div>

                <div className="flex gap-2 text-xs">
                  <Button size="sm" variant="ghost" className="flex-1">
                    <FileText className="h-3 w-3 mr-1" />
                    Details
                  </Button>
                  <Button size="sm" variant="ghost">
                    <ChevronRight className="h-3 w-3" />
                  </Button>
                </div>

                {/* Mini indicators */}
                <div className="mt-3 pt-3 border-t border-border flex gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Image className="h-3 w-3" />
                    <span>Assets</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    <span>Compliance</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredSKUs.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No SKUs match the selected filter
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
