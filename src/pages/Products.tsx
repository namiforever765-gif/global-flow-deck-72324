import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { skus as initialSKUs } from '@/lib/data';
import { LayoutGrid, List, Upload, Plus, Search, ChevronRight } from 'lucide-react';
import { useStore } from '@/lib/store';
import BulkUploadModal from '@/components/BulkUploadModal';
import AddSKUModal from '@/components/AddSKUModal';
import AddMultipleSKUsModal from '@/components/AddMultipleSKUsModal';
import { toast } from 'sonner';

export default function Products() {
  const navigate = useNavigate();
  const { currentUser, engagements } = useStore();
  const [skus, setSKUs] = useState(initialSKUs);
  const [viewMode, setViewMode] = useState<'list' | 'card'>('list');
  const [filter, setFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [addSKUModalOpen, setAddSKUModalOpen] = useState(false);
  const [addMultipleModalOpen, setAddMultipleModalOpen] = useState(false);

  const filteredSKUs = skus.filter(sku => {
    const matchesFilter = filter === 'All' || sku.status === filter;
    const matchesSearch = !searchQuery || 
      sku.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sku.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sku.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live': return 'bg-green-500';
      case 'Access-ready': return 'bg-yellow-500';
      case 'Strategy-fit': return 'bg-gray-400';
      case 'Pending': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getEngagementInfo = (skuId: string) => {
    return engagements.filter(eng => eng.linkedSKUs.includes(skuId));
  };

  const handleAddSKU = (newSKU: any) => {
    setSKUs([...skus, newSKU]);
  };

  const handleAddMultipleSKUs = (newSKUs: any[]) => {
    setSKUs([...skus, ...newSKUs]);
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
            <Button variant="outline" onClick={() => setAddSKUModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add SKU
            </Button>
            <Button variant="outline" onClick={() => setAddMultipleModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Multiple SKUs
            </Button>
            <Button variant="outline" onClick={() => setUploadModalOpen(true)}>
              <Upload className="h-4 w-4 mr-2" />
              Bulk Upload CSV
            </Button>
            <div className="border-l pl-2 ml-2 flex gap-1">
              <Button
                variant={viewMode === 'card' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('card')}
              >
                <LayoutGrid className="h-4 w-4 mr-2" />
                Card
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4 mr-2" />
                List
              </Button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search SKUs by ID, name, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Live', 'Access-ready', 'Strategy-fit', 'Pending'].map((f) => (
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
      </div>

      {viewMode === 'card' ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSKUs.map((sku) => {
            const linkedEngs = getEngagementInfo(sku.id);
            return (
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
                  <div className="text-xs text-muted-foreground">
                    {sku.id} {sku.variant && `• ${sku.variant}`}
                  </div>
                  <div className="text-xs text-muted-foreground">{sku.category}</div>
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

                {linkedEngs.length > 0 && (
                  <div className="mt-4 pt-4 border-t">
                    <div className="text-xs text-muted-foreground mb-2">Linked Engagements</div>
                    <div className="flex flex-wrap gap-1">
                      {linkedEngs.map(eng => (
                        <Badge
                          key={eng.id}
                          variant="outline"
                          className="cursor-pointer hover:bg-primary/10"
                          onClick={() => navigate(`/engagement/${eng.id}`)}
                        >
                          {eng.id}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="bg-card rounded-lg border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b">
                <tr>
                  <th className="text-left p-4 text-sm font-medium">SKU ID</th>
                  <th className="text-left p-4 text-sm font-medium">Product Name</th>
                  <th className="text-left p-4 text-sm font-medium">Market(s)</th>
                  <th className="text-left p-4 text-sm font-medium">Variant</th>
                  <th className="text-left p-4 text-sm font-medium">Category</th>
                  <th className="text-left p-4 text-sm font-medium">Status</th>
                  <th className="text-left p-4 text-sm font-medium">Linked Engagements</th>
                  <th className="text-left p-4 text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredSKUs.map((sku) => {
                  const linkedEngs = getEngagementInfo(sku.id);
                  return (
                    <tr key={sku.id} className="hover:bg-muted/30 transition-colors">
                      <td className="p-4 font-medium text-sm">{sku.id}</td>
                      <td className="p-4 text-sm">{sku.name}</td>
                      <td className="p-4">
                        <div className="flex gap-1 flex-wrap">
                          {sku.markets.map(m => (
                            <Badge key={m} variant="secondary" className="text-xs">
                              {m}
                            </Badge>
                          ))}
                        </div>
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">{sku.variant || '—'}</td>
                      <td className="p-4 text-sm">{sku.category}</td>
                      <td className="p-4">
                        <Badge variant="outline">{sku.status}</Badge>
                      </td>
                      <td className="p-4">
                        {linkedEngs.length > 0 ? (
                          <div className="flex gap-1 flex-wrap">
                            {linkedEngs.map(eng => (
                              <Badge
                                key={eng.id}
                                variant="outline"
                                className="cursor-pointer hover:bg-primary/10 text-xs"
                                onClick={() => navigate(`/engagement/${eng.id}`)}
                                title={`${eng.title} (${eng.currentStage})`}
                              >
                                {eng.id}
                              </Badge>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground">None</span>
                        )}
                      </td>
                      <td className="p-4">
                        <Button size="sm" variant="ghost">
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filteredSKUs.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No products match the selected filters
        </div>
      )}

      <BulkUploadModal open={uploadModalOpen} onOpenChange={setUploadModalOpen} />
      <AddSKUModal open={addSKUModalOpen} onOpenChange={setAddSKUModalOpen} onAdd={handleAddSKU} />
      <AddMultipleSKUsModal open={addMultipleModalOpen} onOpenChange={setAddMultipleModalOpen} onAdd={handleAddMultipleSKUs} />
    </div>
  );
}
