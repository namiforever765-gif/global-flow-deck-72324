import { Card } from '@/components/ui/card';
import { pricingData } from '@/lib/data';
import { ChevronRight } from 'lucide-react';

export default function Pricing() {
  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Pricing</h1>
        <p className="text-sm text-muted-foreground">Global → Market → Channel Waterfalls & Guardrails</p>
      </div>

      <div className="space-y-4">
        {pricingData.map((item) => (
          <Card key={item.sku} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold">{item.sku}</h3>
                <div className="text-xs text-muted-foreground mt-0.5">Pricing Waterfall</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-xs text-muted-foreground">Gross Margin</div>
                  <div className="text-lg font-semibold text-primary">{item.gm}%</div>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>

            {/* Waterfall */}
            <div className="grid grid-cols-7 gap-4 mb-4">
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
              <div>
                <div className="text-xs text-muted-foreground mb-1">Trade</div>
                <div className="font-mono text-sm">-${item.trade.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Net</div>
                <div className="font-mono text-sm font-semibold text-primary">${item.net.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">GM%</div>
                <div className="font-mono text-sm font-semibold">{item.gm}%</div>
              </div>
            </div>

            {/* RSP Guidance */}
            <div className="border-t border-border pt-4">
              <div className="text-xs text-muted-foreground mb-2">RSP Guidance by Market</div>
              <div className="flex gap-6">
                <div>
                  <span className="text-xs text-muted-foreground">ID:</span>{' '}
                  <span className="font-mono text-sm font-medium ml-1">{item.rsp.id}</span>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">SG:</span>{' '}
                  <span className="font-mono text-sm font-medium ml-1">{item.rsp.sg}</span>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">PH:</span>{' '}
                  <span className="font-mono text-sm font-medium ml-1">{item.rsp.ph}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 p-4 bg-muted/50 rounded-md text-sm text-muted-foreground">
        <div className="font-medium mb-1">Pricing Guardrails</div>
        <ul className="list-disc list-inside space-y-1 text-xs">
          <li>MAP enforced on all channels</li>
          <li>Promo guardrails: max 30% off RSP without approval</li>
          <li>Soft margin alert if GM% drops below 40%</li>
        </ul>
      </div>
    </div>
  );
}
