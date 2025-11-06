import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { campaigns } from '@/lib/data';
import { Pause, Play, CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function Marketing() {
  const [campaignStates, setCampaignStates] = useState<Record<string, string>>(
    Object.fromEntries(campaigns.map(c => [c.id, c.status]))
  );

  const toggleCampaign = (id: string) => {
    const newStatus = campaignStates[id] === 'Active' ? 'Paused' : 'Active';
    setCampaignStates(prev => ({ ...prev, [id]: newStatus }));
    toast.success(`Campaign ${newStatus.toLowerCase()}`);
  };

  const pdpHealthScores = [
    { sku: 'WB-C500', score: 92, images: 8, video: true, aPlus: true, claimsSafe: true, keywords: 95 },
    { sku: 'WB-SleepG', score: 87, images: 6, video: true, aPlus: true, claimsSafe: true, keywords: 88 },
    { sku: 'WB-DermaS', score: 94, images: 9, video: true, aPlus: true, claimsSafe: true, keywords: 97 },
    { sku: 'WB-CollagenS', score: 76, images: 5, video: false, aPlus: false, claimsSafe: true, keywords: 82 },
  ];

  const funnelSteps = [
    { step: 'Impressions', value: 2450000, conversion: 100 },
    { step: 'Clicks', value: 98000, conversion: 4.0 },
    { step: 'PDP Views', value: 73500, conversion: 75.0 },
    { step: 'Add to Cart', value: 14700, conversion: 20.0 },
    { step: 'Orders', value: 4410, conversion: 30.0 },
  ];

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Marketing Console</h1>
        <p className="text-sm text-muted-foreground">Campaigns, PDP Health, Funnel & Planner</p>
      </div>

      <Tabs defaultValue="campaigns" className="space-y-4">
        <TabsList>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="pdp">PDP Health</TabsTrigger>
          <TabsTrigger value="funnel">Funnel</TabsTrigger>
          <TabsTrigger value="planner">Planner</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="campaigns" className="space-y-4">
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Campaign</th>
                    <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Platform</th>
                    <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Market</th>
                    <th className="text-right p-4 text-xs font-semibold text-muted-foreground">Spend</th>
                    <th className="text-right p-4 text-xs font-semibold text-muted-foreground">Sales</th>
                    <th className="text-right p-4 text-xs font-semibold text-muted-foreground">ROAS</th>
                    <th className="text-right p-4 text-xs font-semibold text-muted-foreground">TACoS</th>
                    <th className="text-right p-4 text-xs font-semibold text-muted-foreground">CPA</th>
                    <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Status</th>
                    <th className="text-right p-4 text-xs font-semibold text-muted-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.map((campaign) => (
                    <tr key={campaign.id} className="border-b border-border hover:bg-muted/30">
                      <td className="p-4 text-sm font-medium">{campaign.name}</td>
                      <td className="p-4 text-sm">{campaign.platform}</td>
                      <td className="p-4 text-sm">{campaign.market}</td>
                      <td className="p-4 text-sm font-mono text-right">${campaign.spend.toLocaleString()}</td>
                      <td className="p-4 text-sm font-mono text-right">${campaign.sales.toLocaleString()}</td>
                      <td className="p-4 text-sm font-mono text-right">{campaign.roas.toFixed(2)}</td>
                      <td className="p-4 text-sm font-mono text-right">{campaign.tacos.toFixed(1)}%</td>
                      <td className="p-4 text-sm font-mono text-right">${campaign.cpa.toFixed(2)}</td>
                      <td className="p-4">
                        <Badge variant={campaignStates[campaign.id] === 'Active' ? 'default' : 'secondary'}>
                          {campaignStates[campaign.id]}
                        </Badge>
                      </td>
                      <td className="p-4 text-right">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => toggleCampaign(campaign.id)}
                        >
                          {campaignStates[campaign.id] === 'Active' ? (
                            <Pause className="h-3 w-3" />
                          ) : (
                            <Play className="h-3 w-3" />
                          )}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="pdp" className="space-y-4">
          {pdpHealthScores.map((item) => (
            <Card key={item.sku} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold">{item.sku}</h3>
                  <div className="text-xs text-muted-foreground mt-0.5">Product Detail Page Health</div>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-semibold ${item.score >= 85 ? 'text-primary' : 'text-warning-foreground'}`}>
                    {item.score}/100
                  </div>
                  <div className="text-xs text-muted-foreground">Target: ≥85</div>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    {item.images >= 6 ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-yellow-500" />
                    )}
                  </div>
                  <div className="text-sm font-medium">{item.images} images</div>
                  <div className="text-xs text-muted-foreground">Min: 6</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    {item.video ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-yellow-500" />
                    )}
                  </div>
                  <div className="text-sm font-medium">Video</div>
                  <div className="text-xs text-muted-foreground">{item.video ? 'Yes' : 'Missing'}</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    {item.aPlus ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-yellow-500" />
                    )}
                  </div>
                  <div className="text-sm font-medium">A+ Content</div>
                  <div className="text-xs text-muted-foreground">{item.aPlus ? 'Complete' : 'Missing'}</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  </div>
                  <div className="text-sm font-medium">Claims</div>
                  <div className="text-xs text-muted-foreground">Safe</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    {item.keywords >= 90 ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-yellow-500" />
                    )}
                  </div>
                  <div className="text-sm font-medium">{item.keywords}%</div>
                  <div className="text-xs text-muted-foreground">Keywords</div>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="funnel" className="space-y-4">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Marketing Funnel (Last 30 Days)</h3>
            <div className="space-y-4">
              {funnelSteps.map((step, index) => (
                <div key={step.step}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{step.step}</span>
                    <span className="text-sm font-mono">{step.value.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${step.conversion}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-12 text-right">
                      {step.conversion.toFixed(1)}%
                    </span>
                  </div>
                  {index === 2 && (
                    <div className="mt-1 text-xs text-warning-foreground">
                      ⚠ Weakest step: 75% PDP → ATC conversion
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="planner" className="space-y-4">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Campaign Planner</h3>
            <div className="text-sm text-muted-foreground">
              Calendar view with budget guardrails and approval flows (demo placeholder)
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            {['Meta', 'Google Ads', 'TikTok Ads', 'Amazon Ads', 'Shopee Ads', 'Lazada Ads'].map((platform) => (
              <Card key={platform} className="p-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{platform}</span>
                  <Badge variant="default">Connected</Badge>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
