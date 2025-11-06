import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { pricingData } from '@/lib/data';
import { ChevronRight, AlertTriangle } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function Pricing() {
  const { currentUser } = useStore();
  const canEditPricing = ['Brand Exec', 'Finance', 'SG Ops'].includes(currentUser?.role || '');

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold mb-2">Pricing</h1>
        <p className="text-sm text-muted-foreground">Global → Market → Channel Waterfalls & Guardrails</p>
      </div>

      <Tabs defaultValue="global" className="space-y-6">
        <TabsList className="bg-muted">
          <TabsTrigger value="global">Global Pricing</TabsTrigger>
          <TabsTrigger value="market">Market-wise Pricing</TabsTrigger>
          <TabsTrigger value="guardrails">Pricing Guardrails</TabsTrigger>
        </TabsList>

        <TabsContent value="global" className="space-y-4">

          {pricingData.map((item) => (
            <Card key={item.sku} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold">{item.sku}</h3>
                  <div className="text-xs text-muted-foreground mt-0.5">Ex-works → Landed Cost</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">Gross Margin</div>
                    <div className="text-lg font-semibold text-primary">{item.gm}%</div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Ex-works</div>
                  <div className="font-mono text-sm">${item.exWorks.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Freight</div>
                  <div className="font-mono text-sm">+${item.freight.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Duty/Tax</div>
                  <div className="font-mono text-sm">+${item.duty.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Landed</div>
                  <div className="font-mono text-sm font-semibold">${item.landed.toFixed(2)}</div>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="market" className="space-y-4">
          {pricingData.map((item) => (
            <Card key={item.sku} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold">{item.sku}</h3>
                  <div className="text-xs text-muted-foreground mt-0.5">Market-wise RSP Guidance</div>
                </div>
                {item.gm < 40 && (
                  <Badge variant="destructive" className="gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    Low Margin
                  </Badge>
                )}
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-muted-foreground">Indonesia</div>
                  <div className="font-mono text-lg font-semibold">{item.rsp.id}</div>
                  <div className="text-xs text-muted-foreground">Landed: ${item.landed.toFixed(2)}</div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-muted-foreground">Singapore</div>
                  <div className="font-mono text-lg font-semibold">{item.rsp.sg}</div>
                  <div className="text-xs text-muted-foreground">Trade margin: {item.gm}%</div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-muted-foreground">Philippines</div>
                  <div className="font-mono text-lg font-semibold">{item.rsp.ph}</div>
                  <div className="text-xs text-muted-foreground">GM: {item.gm}%</div>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="guardrails">
          <div className="space-y-4">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Active Pricing Guardrails</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Badge variant="default">MAP</Badge>
                  <div className="flex-1">
                    <div className="text-sm font-medium">Minimum Advertised Price Enforcement</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      MAP enforced on all channels. Any pricing below MAP triggers automatic alert.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Badge variant="secondary">Promo</Badge>
                  <div className="flex-1">
                    <div className="text-sm font-medium">Promotion Guardrails</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Maximum 30% discount off RSP without approval. Requires Brand Exec sign-off for deeper discounts.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Badge variant="destructive">Margin</Badge>
                  <div className="flex-1">
                    <div className="text-sm font-medium">Soft Margin Alert</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Triggers yellow alert if GM% drops below 40%. Red alert if below 35%.
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-amber-50 border-amber-200">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-amber-900">2 SKUs below margin threshold</div>
                  <div className="text-xs text-amber-700 mt-1">
                    WB-C500 (ID) and WB-MultiV (PH) showing GM% below 40%. Review recommended.
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
