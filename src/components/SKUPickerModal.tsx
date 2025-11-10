import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { skus } from '@/lib/data';
import { Search } from 'lucide-react';

interface SKUPickerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedSKUs: string[];
  onConfirm: (skuIds: string[]) => void;
}

export default function SKUPickerModal({ open, onOpenChange, selectedSKUs, onConfirm }: SKUPickerModalProps) {
  const [selected, setSelected] = useState<string[]>(selectedSKUs);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSKUs = skus.filter(sku =>
    sku.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sku.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sku.variant?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sku.markets.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleSKU = (skuId: string) => {
    setSelected(prev =>
      prev.includes(skuId)
        ? prev.filter(id => id !== skuId)
        : [...prev, skuId]
    );
  };

  const handleConfirm = () => {
    onConfirm(selected);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Link SKUs to Engagement</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 flex-1 overflow-hidden flex flex-col">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by SKU ID, name, market, or variant..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <div className="flex-1 overflow-y-auto border rounded-lg">
            <div className="divide-y">
              {filteredSKUs.map((sku) => (
                <div
                  key={sku.id}
                  className="p-4 hover:bg-muted/30 transition-colors cursor-pointer"
                  onClick={() => toggleSKU(sku.id)}
                >
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={selected.includes(sku.id)}
                      onCheckedChange={() => toggleSKU(sku.id)}
                      onClick={(e) => e.stopPropagation()}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{sku.id}</span>
                        <Badge variant="outline">{sku.status}</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground mb-2">
                        {sku.name} {sku.variant && `• ${sku.variant}`}
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        {sku.markets.map(market => (
                          <Badge key={market} variant="secondary" className="text-xs">
                            {market}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="text-sm text-muted-foreground">
              {selected.length} SKU(s) selected
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={handleConfirm}>
                Link SKUs
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
