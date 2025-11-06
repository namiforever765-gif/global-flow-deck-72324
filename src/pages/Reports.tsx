import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function Reports() {
  const overviewMetrics = [
    { label: 'Revenue', value: '$182,400', delta: '+12.3%', period: '7d' },
    { label: 'Gross Profit', value: '$87,192', delta: '+8.9%', period: '7d' },
    { label: 'Orders', value: '4,410', delta: '+15.2%', period: '7d' },
    { label: 'AOV', value: '$41.36', delta: '-2.1%', period: '7d' },
    { label: 'ROAS', value: '3.86', delta: '+0.3', period: '30d' },
    { label: 'TACoS', value: '18.9%', delta: '-1.2%', period: '30d' },
  ];

  const topGainers = [
    { item: 'WB-DermaS', market: 'PH', delta: '+42%', value: '$28,400' },
    { item: 'WB-C500', market: 'ID', delta: '+28%', value: '$48,200' },
    { item: 'Shopee SG', market: 'SG', delta: '+21%', value: '$34,100' },
  ];

  const topDecliners = [
    { item: 'WB-Probiotic', market: 'All', delta: '-18%', value: '$890' },
    { item: 'Lazada MY', market: 'MY', delta: '-12%', value: '$4,200' },
  ];

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Reports</h1>
        <p className="text-sm text-muted-foreground">P&L, Sales, Cohorts, CAC/TACoS & Working Capital</p>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="pl">P&L</TabsTrigger>
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="marketing">Marketing</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="cohorts">Cohorts</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Spark Tiles */}
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
            {overviewMetrics.map((metric) => (
              <Card key={metric.label} className="p-4">
                <div className="text-xs text-muted-foreground mb-1">{metric.label}</div>
                <div className="text-xl font-semibold mb-1">{metric.value}</div>
                <div className="flex items-center gap-1">
                  {metric.delta.startsWith('+') ? (
                    <TrendingUp className="h-3 w-3 text-green-500" />
                  ) : metric.delta.startsWith('-') ? (
                    <TrendingDown className="h-3 w-3 text-red-500" />
                  ) : (
                    <TrendingUp className="h-3 w-3 text-green-500" />
                  )}
                  <span className={`text-xs ${metric.delta.startsWith('+') ? 'text-green-600' : metric.delta.startsWith('-') ? 'text-red-600' : 'text-green-600'}`}>
                    {metric.delta}
                  </span>
                  <span className="text-xs text-muted-foreground ml-1">{metric.period}</span>
                </div>
              </Card>
            ))}
          </div>

          {/* Top Gainers/Decliners */}
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="p-6">
              <h3 className="text-sm font-semibold mb-4">Top Gainers (30d)</h3>
              <div className="space-y-3">
                {topGainers.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">{item.item}</div>
                      <div className="text-xs text-muted-foreground">{item.market}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-green-600">{item.delta}</div>
                      <div className="text-xs text-muted-foreground">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-sm font-semibold mb-4">Top Decliners (30d)</h3>
              <div className="space-y-3">
                {topDecliners.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">{item.item}</div>
                      <div className="text-xs text-muted-foreground">{item.market}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-red-600">{item.delta}</div>
                      <div className="text-xs text-muted-foreground">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="pl" className="space-y-4">
          <Card className="p-6">
            <h3 className="text-base font-semibold mb-4">P&L Contribution Waterfall (MTD)</h3>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-sm font-medium">Gross Revenue</span>
                <span className="text-sm font-mono font-semibold">$182,400</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-sm text-muted-foreground pl-4">- COGS</span>
                <span className="text-sm font-mono text-muted-foreground">($95,208)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-sm font-medium">Gross Profit</span>
                <span className="text-sm font-mono font-semibold">$87,192</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-sm text-muted-foreground pl-4">- Marketing</span>
                <span className="text-sm font-mono text-muted-foreground">($34,474)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-sm text-muted-foreground pl-4">- Fulfillment</span>
                <span className="text-sm font-mono text-muted-foreground">($12,768)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-sm font-medium">Net Contribution</span>
                <span className="text-sm font-mono font-semibold text-primary">$39,950</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-sm font-medium">Market Contribution Margin</span>
                <span className="text-sm font-mono font-semibold text-primary">21.9%</span>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="sales" className="space-y-4">
          <Card className="p-6">
            <div className="text-sm text-muted-foreground">
              Sales pivot by market/channel/SKU with sorting (demo placeholder)
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="marketing" className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-6">
              <div className="text-xs text-muted-foreground mb-2">Average ROAS</div>
              <div className="text-3xl font-semibold mb-1">3.86</div>
              <div className="text-xs text-green-600">+0.3 vs last period</div>
            </Card>
            <Card className="p-6">
              <div className="text-xs text-muted-foreground mb-2">TACoS</div>
              <div className="text-3xl font-semibold mb-1">18.9%</div>
              <div className="text-xs text-green-600">-1.2% vs last period</div>
            </Card>
            <Card className="p-6">
              <div className="text-xs text-muted-foreground mb-2">CAC</div>
              <div className="text-3xl font-semibold mb-1">$9.24</div>
              <div className="text-xs text-green-600">-$0.8 vs last period</div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-6">
              <div className="text-xs text-muted-foreground mb-2">Avg Cover Days</div>
              <div className="text-3xl font-semibold mb-1">18d</div>
              <div className="text-xs text-muted-foreground">Target: 15-30d</div>
            </Card>
            <Card className="p-6">
              <div className="text-xs text-muted-foreground mb-2">Aging {'>'}90d</div>
              <div className="text-3xl font-semibold mb-1">$4,200</div>
              <div className="text-xs text-warning-foreground">2.3% of total</div>
            </Card>
            <Card className="p-6">
              <div className="text-xs text-muted-foreground mb-2">Inventory Turns</div>
              <div className="text-3xl font-semibold mb-1">6.2x</div>
              <div className="text-xs text-muted-foreground">Annual rate</div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="cohorts" className="space-y-4">
          <Card className="p-6">
            <div className="text-sm text-muted-foreground">
              Door and campaign cohorts with numeric deltas (demo placeholder)
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
