import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, ChevronDown, CheckCircle2, Clock, FileText } from 'lucide-react';
import { useStore } from '@/lib/store';
import { toast } from 'sonner';

export default function Engagements() {
  const { currentUser } = useStore();
  const [strategyExpanded, setStrategyExpanded] = useState(false);
  const [accessExpanded, setAccessExpanded] = useState(false);
  const [developmentExpanded, setDevelopmentExpanded] = useState(false);
  const [accessApproved, setAccessApproved] = useState(false);

  const handleProposeAccess = () => {
    if (currentUser?.role !== 'SG Ops' && currentUser?.role !== 'Brand Exec') {
      toast.error('Only SG Ops can propose ACCESS→DEVELOPMENT readiness');
      return;
    }
    toast.success('ACCESS→DEVELOPMENT readiness proposed', {
      description: 'Pending Brand Exec approval'
    });
  };

  const handleApproveAccess = () => {
    if (currentUser?.role !== 'Brand Exec') {
      toast.error('Only Brand Exec can approve gate progression');
      return;
    }
    setAccessApproved(true);
    setDevelopmentExpanded(true);
    toast.success('ACCESS→DEVELOPMENT approved', {
      description: 'Development layer now visible'
    });
  };

  const decisionLog = [
    { id: '1', date: '2025-11-04', decision: 'Approved ID market entry for WB-C500', decidedBy: 'Kiran', context: 'Strategy gate' },
    { id: '2', date: '2025-11-03', decision: 'Selected Kalbe as primary distributor', decidedBy: 'Anika', context: 'Access workplan' },
    { id: '3', date: '2025-11-01', decision: 'Set RSP at IDR 69,000 for WB-C500', decidedBy: 'Ravi', context: 'Pricing guardrails' },
    { id: '4', date: '2025-10-30', decision: 'Approved MAH partnership with RegNova', decidedBy: 'Meera', context: 'Regulatory access' },
    { id: '5', date: '2025-10-28', decision: 'Channel activation priority: Shopee, then Watsons', decidedBy: 'Kiran', context: 'Go-to-market' },
    { id: '6', date: '2025-10-25', decision: 'Budget allocation: 35% to prospecting, 65% to retargeting', decidedBy: 'Kiran', context: 'Marketing plan' },
    { id: '7', date: '2025-10-22', decision: 'Approved cross-market transfer SG→ID for WB-MultiV', decidedBy: 'Anika', context: 'Inventory optimization' },
    { id: '8', date: '2025-10-20', decision: 'Label artwork v2 approved for production', decidedBy: 'Meera', context: 'Compliance' },
    { id: '9', date: '2025-10-18', decision: 'Launched Sleep Week campaign with 20% discount', decidedBy: 'Kiran', context: 'Promotional strategy' },
    { id: '10', date: '2025-10-15', decision: 'Set minimum cover target at 15 days for all SKUs', decidedBy: 'Anika', context: 'Inventory policy' },
  ];

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Engagements</h1>
        <p className="text-sm text-muted-foreground">Strategy → Access → Development (Incremental Engagement Ladder)</p>
      </div>

      <div className="space-y-6">
        {/* STRATEGY Layer */}
        <Card>
          <button
            onClick={() => setStrategyExpanded(!strategyExpanded)}
            className="w-full p-6 flex items-center justify-between hover:bg-muted/30 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold">
                1
              </div>
              <div className="text-left">
                <h2 className="text-lg font-semibold">STRATEGY</h2>
                <p className="text-sm text-muted-foreground">Market fit, opportunity sizing & hypotheses</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="default">Active</Badge>
              {strategyExpanded ? (
                <ChevronDown className="h-5 w-5 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              )}
            </div>
          </button>

          {strategyExpanded && (
            <div className="px-6 pb-6 space-y-4 border-t border-border pt-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-semibold mb-2">Market Fit Assessment</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Market size (ID)</span>
                      <span className="font-medium">$420M TAM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Category growth</span>
                      <span className="font-medium">+18% YoY</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Competitive intensity</span>
                      <span className="font-medium">Medium</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2">Hypotheses</h3>
                  <ul className="space-y-2 text-sm list-disc list-inside text-muted-foreground">
                    <li>Online-first distribution will capture 60% of initial sales</li>
                    <li>Wellness category surge provides 12-18 month growth window</li>
                    <li>Premium positioning sustainable at 15% price premium vs. local brands</li>
                  </ul>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <FileText className="h-3 w-3 mr-2" />
                  View Full Analysis
                </Button>
                <Button size="sm" variant="ghost">
                  Decision Thread
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* ACCESS Layer */}
        <Card>
          <button
            onClick={() => setAccessExpanded(!accessExpanded)}
            className="w-full p-6 flex items-center justify-between hover:bg-muted/30 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold">
                2
              </div>
              <div className="text-left">
                <h2 className="text-lg font-semibold">ACCESS</h2>
                <p className="text-sm text-muted-foreground">Regulatory, partner & channel activation workplan</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={accessApproved ? 'default' : 'secondary'}>
                {accessApproved ? 'Approved' : 'In Progress'}
              </Badge>
              {accessExpanded ? (
                <ChevronDown className="h-5 w-5 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              )}
            </div>
          </button>

          {accessExpanded && (
            <div className="px-6 pb-6 space-y-4 border-t border-border pt-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-border rounded-md">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <div>
                      <div className="text-sm font-medium">BPOM registration (ID)</div>
                      <div className="text-xs text-muted-foreground">MAH: RegNova ID</div>
                    </div>
                  </div>
                  <Badge variant="default">Complete</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border border-border rounded-md">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <div>
                      <div className="text-sm font-medium">Distributor partnership</div>
                      <div className="text-xs text-muted-foreground">Kalbe Distribution</div>
                    </div>
                  </div>
                  <Badge variant="default">Active</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border border-border rounded-md">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <div>
                      <div className="text-sm font-medium">Channel activation: Shopee ID</div>
                      <div className="text-xs text-muted-foreground">5% + 3% terms agreed</div>
                    </div>
                  </div>
                  <Badge variant="default">Live</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border border-border rounded-md">
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-yellow-500" />
                    <div>
                      <div className="text-sm font-medium">Channel activation: Watsons ID</div>
                      <div className="text-xs text-muted-foreground">Intro requested</div>
                    </div>
                  </div>
                  <Badge variant="secondary">Pending</Badge>
                </div>
              </div>

              {!accessApproved && (
                <div className="flex gap-2 pt-2">
                  <Button size="sm" onClick={handleProposeAccess}>
                    Propose ACCESS→DEVELOPMENT
                  </Button>
                  {currentUser?.role === 'Brand Exec' && (
                    <Button size="sm" variant="outline" onClick={handleApproveAccess}>
                      <CheckCircle2 className="h-3 w-3 mr-2" />
                      Approve Gate
                    </Button>
                  )}
                </div>
              )}
            </div>
          )}
        </Card>

        {/* DEVELOPMENT Layer (only visible after approval) */}
        {accessApproved && (
          <Card>
            <button
              onClick={() => setDevelopmentExpanded(!developmentExpanded)}
              className="w-full p-6 flex items-center justify-between hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold">
                  3
                </div>
                <div className="text-left">
                  <h2 className="text-lg font-semibold">DEVELOPMENT</h2>
                  <p className="text-sm text-muted-foreground">Ops readiness, pricing guardrails & campaign execution</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="default">Active</Badge>
                {developmentExpanded ? (
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                )}
              </div>
            </button>

            {developmentExpanded && (
              <div className="px-6 pb-6 space-y-4 border-t border-border pt-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-semibold mb-2">Operational Readiness</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Stock on-hand (ID)</span>
                        <span className="font-medium">1,240 units · 15d cover</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">PDP health score</span>
                        <span className="font-medium text-primary">92/100</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Pricing configured</span>
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold mb-2">Active Campaigns</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Vitamin C Awareness (Meta)</span>
                        <span className="font-medium">ROAS 3.86</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Multivitamin Retargeting</span>
                        <span className="font-medium">ROAS 3.38</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    View Marketing Console
                  </Button>
                  <Button size="sm" variant="outline">
                    View Inventory
                  </Button>
                </div>
              </div>
            )}
          </Card>
        )}

        {/* Decision Log */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Decision Log</h2>
          <p className="text-sm text-muted-foreground mb-4">Traceable decisions across all engagement stages (last 14 days)</p>

          <div className="space-y-2">
            {decisionLog.map((decision) => (
              <div key={decision.id} className="flex items-center gap-4 py-3 border-b border-border last:border-0">
                <div className="text-xs text-muted-foreground w-20 flex-shrink-0">{decision.date}</div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{decision.decision}</div>
                  <div className="text-xs text-muted-foreground">
                    {decision.decidedBy} · {decision.context}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
