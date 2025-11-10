import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { skus } from '@/lib/data';
import { LayoutGrid, List, FileText, ChevronRight, Image, CheckCircle2, Upload } from 'lucide-react';
import { useStore } from '@/lib/store';
import BulkUploadModal from '@/components/BulkUploadModal';

export default function Products() {
  const { currentUser } = useStore();
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');
  const [filter, setFilter] = useState<string>('All');
  const [scopeFilter, setScopeFilter] = useState<string>('All');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  const filteredSKUs = filter === 'All' ? skus : skus.filter(s => s.status === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live': return 'bg-green-500';
      case 'Development': return 'bg-blue-500';
      case 'Access-ready': return 'bg-yellow-500';
      case 'Strategy-fit': return 'bg-gray-400';
      default: return 'bg-gray-500';
    }
  };

  // Group by status for Kanban
  const kanbanGroups = {
    'Strategy-fit': filteredSKUs.filter(s => s.status === 'Strategy-fit'),
    'Access-ready': filteredSKUs.filter(s => s.status === 'Access-ready'),
    'Live': filteredSKUs.filter(s => s.status === 'Live'),
  };

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Products</h1>
            <p className="text-sm text-muted-foreground">Centralized SKU Management & Readiness</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => setUploadModalOpen(true)}
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload via CSV
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4 mr-2" />
              List
            </Button>
            <Button
              variant={viewMode === 'kanban' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('kanban')}
            >
              <LayoutGrid className="h-4 w-4 mr-2" />
              Kanban
            </Button>
          </div>
        </div>

        <div className="flex gap-4 mb-6">
          <div>
            <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">Status</div>
            <div className="flex gap-2">
              {['All', 'Live', 'Access-ready', 'Strategy-fit'].map((f) => (
                <Button
                  key={f}
                  size="sm"
                  variant={filter === f ? 'default' : 'outline'}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">Scope</div>
            <div className="flex gap-2">
              {['All', 'Regulatory', 'Marketing', 'Market Access'].map((f) => (
                <Button
                  key={f}
                  size="sm"
                  variant={scopeFilter === f ? 'default' : 'outline'}
                  onClick={() => setScopeFilter(f)}
                >
                  {f}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSKUs.map((sku) => (
            <Card key={sku.id} className="p-6 hover:shadow-md transition-all duration-150">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(sku.status)}`} />
                  <span className="text-xs text-muted-foreground">{sku.status}</span>
                </div>
                <div className="text-xs font-semibold text-primary">{sku.readinessScore}/100</div>
              </div>

              <div className="mb-4">
                <div className="font-medium mb-1">{sku.name}</div>
                <div className="text-xs text-muted-foreground">{sku.id} · {sku.category}</div>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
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

              <div className="mt-4 pt-4 border-t border-border flex gap-3 text-xs text-muted-foreground">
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
      ) : (
        <div className="grid grid-cols-4 gap-4">
          {Object.entries(kanbanGroups).map(([stage, items]) => (
            <div key={stage}>
              <div className="mb-4">
                <div className="text-sm font-semibold mb-1">{stage}</div>
                <div className="text-xs text-muted-foreground">{items.length} SKUs</div>
              </div>
              <div className="space-y-3">
                {items.map((sku) => (
                  <Card key={sku.id} className="p-4 hover:shadow-md transition-all duration-150">
                    <div className="font-medium text-sm mb-2">{sku.name}</div>
                    <div className="text-xs text-muted-foreground mb-3">{sku.id}</div>
                    <div className="flex items-center justify-between text-xs">
                      <Badge variant="secondary" className="text-xs">
                        {sku.category}
                      </Badge>
                      <span className="text-primary font-semibold">{sku.readinessScore}/100</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredSKUs.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No products match the selected filters
        </div>
      )}

      <BulkUploadModal open={uploadModalOpen} onOpenChange={setUploadModalOpen} />
    </div>
  );
}
