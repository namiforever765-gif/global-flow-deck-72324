import { Card } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Star, ShoppingCart, BarChart3 } from 'lucide-react';

export default function Insights() {
  const sentimentThemes = [
    { theme: 'Product Quality', mentions: 1240, sentiment: 'positive', score: 4.6 },
    { theme: 'Value for Money', mentions: 890, sentiment: 'positive', score: 4.3 },
    { theme: 'Packaging', mentions: 620, sentiment: 'neutral', score: 3.8 },
    { theme: 'Delivery Speed', mentions: 450, sentiment: 'positive', score: 4.4 },
  ];

  const competitorPricing = [
    { sku: 'WB-C500', ourPrice: 'IDR 69,000', competitor: 'Brand X', theirPrice: 'IDR 72,500', index: 95 },
    { sku: 'WB-SleepG', ourPrice: 'SGD 15.90', competitor: 'Brand Y', theirPrice: 'SGD 18.90', index: 84 },
    { sku: 'WB-DermaS', ourPrice: 'PHP 199', competitor: 'Brand Z', theirPrice: 'PHP 189', index: 105 },
  ];

  const demandIndex = [
    { week: 'Week 1', index: 102 },
    { week: 'Week 2', index: 108 },
    { week: 'Week 3', index: 115 },
    { week: 'Week 4', index: 112 },
  ];

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Insights & Signals</h1>
        <p className="text-sm text-muted-foreground">Consumer, Competitor, Retail & Category Intelligence</p>
      </div>

      <div className="space-y-6">
        {/* Consumer Sentiment */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold">Consumer Sentiment</h2>
              <div className="flex items-center gap-2 mt-1">
                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-medium">4.3 avg rating</span>
                <span className="text-xs text-muted-foreground">· 3,200 reviews</span>
                <TrendingUp className="h-3 w-3 text-green-500 ml-2" />
                <span className="text-xs text-green-600">+12% velocity MoM</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {sentimentThemes.map((item) => (
              <div key={item.theme} className="flex items-center justify-between p-3 border border-border rounded-md">
                <div className="flex-1">
                  <div className="text-sm font-medium">{item.theme}</div>
                  <div className="text-xs text-muted-foreground">{item.mentions} mentions</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono">{item.score.toFixed(1)}</span>
                  {item.sentiment === 'positive' ? (
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-muted/50 rounded-md text-sm">
            <span className="font-medium">Key Observation:</span>{' '}
            <span className="text-muted-foreground">
              Product quality consistently praised across all markets. Packaging feedback suggests opportunity for premium upgrade.
            </span>
          </div>
        </Card>

        {/* Competitor Pricing */}
        <Card className="p-6">
          <div className="mb-4">
            <h2 className="text-base font-semibold">Competitor Pricing Index</h2>
            <p className="text-xs text-muted-foreground mt-1">Relative RSPs for top SKUs across ID/PH/SG</p>
          </div>

          <div className="space-y-3">
            {competitorPricing.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-border rounded-md">
                <div>
                  <div className="text-sm font-medium">{item.sku}</div>
                  <div className="text-xs text-muted-foreground">Our price: {item.ourPrice}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm">{item.competitor}: {item.theirPrice}</div>
                  <div className={`text-xs font-medium ${item.index < 100 ? 'text-primary' : 'text-warning-foreground'}`}>
                    Index: {item.index}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-muted/50 rounded-md text-sm">
            <span className="font-medium">Key Observation:</span>{' '}
            <span className="text-muted-foreground">
              WB-C500 and WB-SleepG priced competitively below market leaders. WB-DermaS slightly premium positioning justified by quality perception.
            </span>
          </div>
        </Card>

        {/* Retail Execution Signals */}
        <Card className="p-6">
          <div className="mb-4">
            <h2 className="text-base font-semibold">Retail Execution Signals</h2>
            <p className="text-xs text-muted-foreground mt-1">On-shelf availability & planogram compliance</p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 border border-border rounded-md">
              <div className="flex items-center gap-2 mb-2">
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">On-shelf %</span>
              </div>
              <div className="text-2xl font-semibold">94.2%</div>
              <div className="text-xs text-muted-foreground mt-1">Target: ≥95%</div>
            </div>
            <div className="p-4 border border-border rounded-md">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Planogram</span>
              </div>
              <div className="text-2xl font-semibold">87%</div>
              <div className="text-xs text-muted-foreground mt-1">Compliance rate</div>
            </div>
            <div className="p-4 border border-border rounded-md">
              <div className="flex items-center gap-2 mb-2">
                <Star className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Promo Execution</span>
              </div>
              <div className="text-2xl font-semibold">92%</div>
              <div className="text-xs text-muted-foreground mt-1">Materials placed</div>
            </div>
          </div>
        </Card>

        {/* Demand Index */}
        <Card className="p-6">
          <div className="mb-4">
            <h2 className="text-base font-semibold">Demand Index</h2>
            <p className="text-xs text-muted-foreground mt-1">Next 4 weeks forecast (baseline: 100)</p>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {demandIndex.map((item, index) => (
              <div key={index} className="text-center p-4 border border-border rounded-md">
                <div className="text-xs text-muted-foreground mb-2">{item.week}</div>
                <div className={`text-2xl font-semibold ${item.index > 105 ? 'text-primary' : ''}`}>
                  {item.index}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-muted/50 rounded-md text-sm">
            <span className="font-medium">Key Observation:</span>{' '}
            <span className="text-muted-foreground">
              Seasonality trending upward through Week 3, driven by wellness category surge. Plan inventory buffers accordingly.
            </span>
          </div>
        </Card>
      </div>
    </div>
  );
}
