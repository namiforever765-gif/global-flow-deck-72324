import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

interface AddSKUModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (sku: any) => void;
}

export default function AddSKUModal({ open, onOpenChange, onAdd }: AddSKUModalProps) {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    category: 'Supplements',
    brand: 'Wellbene Global',
    variant: '',
    status: 'Pending' as 'Strategy-fit' | 'Access-ready' | 'Live' | 'Pending',
    markets: [] as string[],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.id || !formData.name) {
      toast.error('Please fill in SKU ID and Product Name');
      return;
    }

    const newSKU = {
      ...formData,
      readinessScore: 0,
      linkedEngagements: [],
    };

    onAdd(newSKU);
    toast.success('SKU added successfully');
    onOpenChange(false);

    // Reset form
    setFormData({
      id: '',
      name: '',
      category: 'Supplements',
      brand: 'Wellbene Global',
      variant: '',
      status: 'Pending',
      markets: [],
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add Single SKU</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="skuId">SKU ID *</Label>
              <Input
                id="skuId"
                value={formData.id}
                onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                placeholder="e.g., WB-C500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Product Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Vitamin C 500mg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="variant">Variant</Label>
              <Input
                id="variant"
                value={formData.variant}
                onChange={(e) => setFormData({ ...formData, variant: e.target.value })}
                placeholder="e.g., 60 capsules"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Supplements">Supplements</SelectItem>
                  <SelectItem value="Beauty">Beauty</SelectItem>
                  <SelectItem value="Wellness">Wellness</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="brand">Brand</Label>
              <Input
                id="brand"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={formData.status} onValueChange={(value: any) => setFormData({ ...formData, status: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Strategy-fit">Strategy-fit</SelectItem>
                  <SelectItem value="Access-ready">Access-ready</SelectItem>
                  <SelectItem value="Live">Live</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Add SKU</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
