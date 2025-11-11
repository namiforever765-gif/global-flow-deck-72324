import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { useStore, Engagement, ServiceComponent } from '@/lib/store';
import { toast } from 'sonner';
import SKUPickerModal from './SKUPickerModal';
import { skus } from '@/lib/data';

interface CreateEngagementModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreateEngagementModal({ open, onOpenChange }: CreateEngagementModalProps) {
  const { addEngagement, currentUser } = useStore();
  const [formData, setFormData] = useState({
    title: '',
    market: 'Indonesia',
    category: 'Wellness',
    clientName: '',
    startDate: new Date().toISOString().split('T')[0],
    targetCompletion: '',
  });

  const [serviceComponents, setServiceComponents] = useState<ServiceComponent[]>([
    { id: 'reg', name: 'Regulatory & Compliance Management', enabled: false },
    { id: 'pms', name: 'PMS', enabled: false },
    { id: 'renewals', name: 'Renewals', enabled: false },
    { id: 'docs', name: 'Documentation Maintenance', enabled: false },
  ]);

  const [selectedSKUs, setSelectedSKUs] = useState<string[]>([]);
  const [skuPickerOpen, setSKUPickerOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.clientName || !formData.targetCompletion) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newEngagement: Engagement = {
      id: `eng-${Date.now().toString().slice(-6)}`,
      title: formData.title,
      market: formData.market,
      category: formData.category,
      status: 'Draft',
      currentStage: 'Strategy',
      sgOpsLead: currentUser?.role === 'SG Ops' ? currentUser.name : 'Anika',
      brandExec: 'Kiran',
      regLead: 'Meera',
      financeContact: 'Ravi',
      clientName: formData.clientName,
      serviceComponents: serviceComponents,
      startDate: formData.startDate,
      targetCompletion: formData.targetCompletion,
      lastUpdated: new Date().toISOString(),
      strategyNotes: '',
      strategyFiles: [],
      accessWorkplan: '',
      developmentNotes: '',
      linkedSKUs: selectedSKUs,
      decisionLog: [
        {
          id: `dec-${Date.now()}`,
          timestamp: new Date().toISOString(),
          user: currentUser?.name || 'System',
          role: currentUser?.role || 'Viewer',
          description: 'Engagement created',
          actionType: 'note'
        }
      ],
      accessApproved: false,
      developmentApproved: false,
    };

    addEngagement(newEngagement);
    toast.success('Engagement created successfully');
    onOpenChange(false);

    // Reset form
    setFormData({
      title: '',
      market: 'Indonesia',
      category: 'Wellness',
      clientName: '',
      startDate: new Date().toISOString().split('T')[0],
      targetCompletion: '',
    });
    setServiceComponents(serviceComponents.map(c => ({ ...c, enabled: false })));
    setSelectedSKUs([]);
  };

  const handleConfirmSKUs = (skuIds: string[]) => {
    setSelectedSKUs(skuIds);
  };

  const removeSKU = (skuId: string) => {
    setSelectedSKUs(selectedSKUs.filter(id => id !== skuId));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Engagement</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Engagement Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., WB Indonesia Market Entry"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="market">Market</Label>
              <Input
                id="market"
                value={formData.market}
                onChange={(e) => setFormData({ ...formData, market: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="clientName">Client Name *</Label>
              <Input
                id="clientName"
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                placeholder="e.g., Kalbe Distribution"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetCompletion">Target Completion *</Label>
              <Input
                id="targetCompletion"
                type="date"
                value={formData.targetCompletion}
                onChange={(e) => setFormData({ ...formData, targetCompletion: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label>Service Components</Label>
            {serviceComponents.map((component) => (
              <div key={component.id} className="flex items-center space-x-2">
                <Checkbox
                  id={`new-${component.id}`}
                  checked={component.enabled}
                  onCheckedChange={(checked) => {
                    setServiceComponents(
                      serviceComponents.map(c =>
                        c.id === component.id ? { ...c, enabled: checked as boolean } : c
                      )
                    );
                  }}
                />
                <Label htmlFor={`new-${component.id}`} className="text-sm font-normal">
                  {component.name}
                </Label>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <Label>Linked SKUs (Optional)</Label>
            <div className="flex flex-wrap gap-2 mb-2">
              {selectedSKUs.map(skuId => {
                const sku = skus.find(s => s.id === skuId);
                return sku ? (
                  <Badge key={skuId} variant="secondary" className="cursor-pointer">
                    {sku.id} - {sku.name}
                    <button
                      type="button"
                      onClick={() => removeSKU(skuId)}
                      className="ml-2 text-muted-foreground hover:text-foreground"
                    >
                      ×
                    </button>
                  </Badge>
                ) : null;
              })}
            </div>
            <Button type="button" variant="outline" onClick={() => setSKUPickerOpen(true)}>
              {selectedSKUs.length > 0 ? 'Edit Linked SKUs' : 'Link SKUs'}
            </Button>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Engagement</Button>
          </div>
        </form>
      </DialogContent>

      <SKUPickerModal
        open={skuPickerOpen}
        onOpenChange={setSKUPickerOpen}
        selectedSKUs={selectedSKUs}
        onConfirm={handleConfirmSKUs}
      />
    </Dialog>
  );
}
