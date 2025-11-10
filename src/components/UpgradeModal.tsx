import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

interface UpgradeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  featureName?: string;
  benefits?: string[];
}

export default function UpgradeModal({ 
  open, 
  onOpenChange, 
  featureName = 'Advanced Features',
  benefits = [
    'Unlock Advanced Modules',
    'Enable Partner Activation',
    'Add Custom Reports',
    'Access Live KPI Tools'
  ]
}: UpgradeModalProps) {

  const handleUpgrade = () => {
    toast.success('Upgrade request submitted', {
      description: 'Our team will contact you shortly'
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Upgrade to Unlock {featureName}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-6 rounded-lg">
            <h3 className="font-semibold mb-4">Upgrade Benefits:</h3>
            <ul className="space-y-3">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-sm text-muted-foreground">
              You're currently on a <span className="font-medium text-foreground">Strategy-only plan</span>.
              Upgrade to access full capabilities including regulatory setup, partner activation, and market entry coordination.
            </p>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Maybe Later
            </Button>
            <Button onClick={handleUpgrade} className="flex-1">
              Request Upgrade
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
