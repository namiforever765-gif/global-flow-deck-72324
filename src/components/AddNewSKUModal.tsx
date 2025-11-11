import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

interface AddNewSKUModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSKUCreated: (skuId: string) => void;
}

export default function AddNewSKUModal({ open, onOpenChange, onSKUCreated }: AddNewSKUModalProps) {
  const [formData, setFormData] = useState({
    skuId: '',
    name: '',
    category: 'Supplements',
    market: 'Indonesia',
    status: 'Strategy-fit' as const,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.skuId || !formData.name) {
      toast.error('Please fill in all required fields');
      return;
    }

    // In a real app, this would save to the backend
    toast.success(`SKU ${formData.skuId} created and linked to engagement`);
    onSKUCreated(formData.skuId);
    onOpenChange(false);

    // Reset form
    setFormData({
      skuId: '',
      name: '',
      category: 'Supplements',
      market: 'Indonesia',
      status: 'Strategy-fit',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add New SKU</DialogTitle>
          <DialogDescription>
            Create a new SKU and automatically link it to this engagement
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="skuId">SKU ID *</Label>
            <Input
              id="skuId"
              value={formData.skuId}
              onChange={(e) => setFormData({ ...formData, skuId: e.target.value })}
              placeholder="e.g., WB-C1000"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Product Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Vitamin C 1000mg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
              <SelectTrigger id="category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Supplements">Supplements</SelectItem>
                <SelectItem value="Beauty">Beauty</SelectItem>
                <SelectItem value="Wellness">Wellness</SelectItem>
                <SelectItem value="Personal Care">Personal Care</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="market">Market</Label>
            <Select value={formData.market} onValueChange={(value) => setFormData({ ...formData, market: value })}>
              <SelectTrigger id="market">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Indonesia">Indonesia</SelectItem>
                <SelectItem value="Singapore">Singapore</SelectItem>
                <SelectItem value="Philippines">Philippines</SelectItem>
                <SelectItem value="Malaysia">Malaysia</SelectItem>
                <SelectItem value="Thailand">Thailand</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={formData.status} onValueChange={(value: any) => setFormData({ ...formData, status: value })}>
              <SelectTrigger id="status">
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

          <DialogFooter className="pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create & Link SKU</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
