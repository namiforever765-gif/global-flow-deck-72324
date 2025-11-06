import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, CheckCircle2 } from 'lucide-react';

export default function MarketSetup() {
  const marketSetups = [
    {
      market: 'Indonesia (ID)',
      ior: 'SGV Indonesia',
      mah: 'RegNova ID',
      distributor: 'Kalbe Dist.',
      tpl: 'NinjaVan',
      taxId: 'NPWP-123x',
      broker: 'XYZ Trade',
      bank: 'HSBC IDR route',
      status: 'Active',
    },
    {
      market: 'Singapore (SG)',
      ior: 'SGV Singapore',
      mah: 'N/A',
      distributor: 'Direct',
      tpl: 'NinjaVan',
      taxId: 'GST-456y',
      broker: 'N/A',
      bank: 'HSBC SGD route',
      status: 'Active',
    },
    {
      market: 'Philippines (PH)',
      ior: 'SGV Philippines',
      mah: 'RegNova PH',
      distributor: 'Metro Pharma',
      tpl: 'NinjaVan',
      taxId: 'TIN-789z',
      broker: 'PH Trade Services',
      bank: 'HSBC PHP route',
      status: 'Setup in progress',
    },
  ];

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Market Setup</h1>
        <p className="text-sm text-muted-foreground">IOR, MAH, Distributor, 3PL & Compliance Spine</p>
      </div>

      <div className="space-y-4">
        {marketSetups.map((setup, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg">{setup.market}</h3>
                <div className="flex items-center gap-2 mt-1">
                  {setup.status === 'Active' ? (
                    <Badge variant="default">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      {setup.status}
                    </Badge>
                  ) : (
                    <Badge variant="secondary">{setup.status}</Badge>
                  )}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <div className="text-xs text-muted-foreground mb-1">IOR (Importer of Record)</div>
                <div className="text-sm font-medium">{setup.ior}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">MAH (Marketing Auth Holder)</div>
                <div className="text-sm font-medium">{setup.mah}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Distributor</div>
                <div className="text-sm font-medium">{setup.distributor}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">3PL</div>
                <div className="text-sm font-medium">{setup.tpl}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Tax ID</div>
                <div className="text-sm font-mono">{setup.taxId}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Customs Broker</div>
                <div className="text-sm font-medium">{setup.broker}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Bank Route</div>
                <div className="text-sm font-medium">{setup.bank}</div>
              </div>
              <div className="flex items-end">
                <button className="text-sm text-primary hover:underline flex items-center gap-1">
                  <FileText className="h-3 w-3" />
                  View contracts
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 p-4 bg-muted/50 rounded-md text-sm text-muted-foreground">
        <div className="font-medium mb-2">Partner Management</div>
        <p className="text-xs">
          All partners linked from Network Directory. Contract renewal dates tracked automatically.
          Switch Partner workflow available for operational flexibility.
        </p>
      </div>
    </div>
  );
}
