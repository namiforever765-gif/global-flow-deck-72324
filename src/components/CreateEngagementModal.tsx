import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useStore, Engagement, ServiceComponent } from '@/lib/store';
import { toast } from 'sonner';
import SKUPickerModal from './SKUPickerModal';
import AddNewSKUModal from './AddNewSKUModal';
import { skus } from '@/lib/data';
import { CheckCircle2 } from 'lucide-react';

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
  });

  const [serviceComponents, setServiceComponents] = useState<ServiceComponent[]>([
    { id: 'reg', name: 'Regulatory & Compliance Management', enabled: false },
    { id: 'import', name: 'Import & Commercial Coordination', enabled: false },
    { id: 'fulfillment', name: 'Fulfilment & Logistics', enabled: false },
  ]);

  const [selectedSKUs, setSelectedSKUs] = useState<string[]>([]);
  const [skuPickerOpen, setSKUPickerOpen] = useState(false);
  const [addNewSKUOpen, setAddNewSKUOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.clientName) {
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
      targetCompletion: '',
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

  const handleNewSKUCreated = (skuId: string) => {
    setSelectedSKUs([...selectedSKUs, skuId]);
  };

  const serviceCardData = [
    {
      id: 'reg',
      title: 'Regulatory & Compliance Management',
      description: 'MAH setup, product registration (BPOM, HSA, FDA), label review, and ongoing compliance monitoring.'
    },
    {
      id: 'import',
      title: 'Import & Commercial Coordination',
      description: 'IOR setup, customs documentation, duty/tax optimization, trade term negotiation, and partner onboarding.'
    },
    {
      id: 'fulfillment',
      title: 'Fulfilment & Logistics',
      description: 'Warehousing, inventory management, order fulfillment, last-mile delivery, and returns processing.'
    }
  ];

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

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-base">Service Components</Label>
            <div className="grid gap-3">
              {serviceCardData.map((service) => {
                const component = serviceComponents.find(c => c.id === service.id);
                const isSelected = component?.enabled || false;
                
                return (
                  <Tooltip key={service.id} delayDuration={400}>
                    <TooltipTrigger asChild>
                      <Card
                        className={`p-4 cursor-pointer transition-all duration-150 ${
                          isSelected 
                            ? 'border-2 border-primary bg-primary/5' 
                            : 'border-2 border-border hover:border-primary/50'
                        }`}
                        onClick={() => {
                          setServiceComponents(
                            serviceComponents.map(c =>
                              c.id === service.id ? { ...c, enabled: !c.enabled } : c
                            )
                          );
                        }}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 flex-shrink-0 h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                            isSelected ? 'border-primary bg-primary' : 'border-muted-foreground'
                          }`}>
                            {isSelected && <CheckCircle2 className="h-3 w-3 text-primary-foreground" />}
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-sm mb-1">{service.title}</div>
                            {isSelected && (
                              <div className="text-xs text-muted-foreground">
                                {service.description}
                              </div>
                            )}
                          </div>
                        </div>
                      </Card>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="max-w-xs">
                      <p className="text-xs">{service.description}</p>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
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
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => setSKUPickerOpen(true)}>
                {selectedSKUs.length > 0 ? 'Edit Linked SKUs' : 'Link SKUs'}
              </Button>
              <Button type="button" variant="outline" onClick={() => setAddNewSKUOpen(true)}>
                + Add New SKU
              </Button>
            </div>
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

      <AddNewSKUModal
        open={addNewSKUOpen}
        onOpenChange={setAddNewSKUOpen}
        onSKUCreated={handleNewSKUCreated}
      />
    </Dialog>
  );
}
