import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useStore } from '@/lib/store';
import { CheckCircle2, Clock, XCircle, TrendingUp, Package, DollarSign, Target } from 'lucide-react';
import { toast } from 'sonner';

export default function Home() {
  const { approvals, activities, approveItem, deferItem } = useStore();
  
  const handleApprove = (id: string) => {
    approveItem(id);
    toast.success('Approved successfully');
  };

  const handleDefer = (id: string) => {
    deferItem(id);
    toast.info('Deferred for later review');
  };

  const formatTime = (iso: string) => {
    const date = new Date(iso);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      {/* Quick Links */}
      <div className="flex justify-end gap-4 mb-6 text-sm">
        <a href="/tools" className="text-muted-foreground hover:text-primary">Tools</a>
        <span className="text-muted-foreground">·</span>
        <a href="/chat" className="text-muted-foreground hover:text-primary">Chat & Collaboration</a>
        <span className="text-muted-foreground">·</span>
        <a href="/network" className="text-muted-foreground hover:text-primary">Network Directory</a>
      </div>

      {/* Weekly Pulse KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Revenue MTD</span>
          </div>
          <div className="text-2xl font-semibold">$182,400</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <Target className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">GM%</span>
          </div>
          <div className="text-2xl font-semibold">47.8%</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <Package className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Stock Cover</span>
          </div>
          <div className="text-2xl font-semibold">16d</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <Target className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">TACoS</span>
          </div>
          <div className="text-2xl font-semibold">18.9%</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Velocity MoM</span>
          </div>
          <div className="text-2xl font-semibold text-primary">+8%</div>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Approvals */}
        <Card className="p-6">
          <h2 className="text-base font-semibold mb-4">Alerts & Approvals</h2>
          <div className="space-y-3">
            {approvals.filter(a => a.status === 'pending').map((approval) => (
              <div key={approval.id} className="flex items-center justify-between p-3 border border-border rounded-md">
                <div className="flex-1">
                  <div className="text-sm font-medium">{approval.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{approval.type}</div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleApprove(approval.id)}>
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Approve
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => handleDefer(approval.id)}>
                    <Clock className="h-3 w-3 mr-1" />
                    Defer
                  </Button>
                </div>
              </div>
            ))}
            {approvals.filter(a => a.status === 'pending').length === 0 && (
              <div className="text-center py-8 text-muted-foreground text-sm">
                No pending approvals
              </div>
            )}
          </div>
        </Card>

        {/* Today's Focus */}
        <Card className="p-6">
          <h2 className="text-base font-semibold mb-4">Today's Focus</h2>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-medium flex-shrink-0">
                1
              </div>
              <div>
                <div className="text-sm font-medium">Review PH stock cover - critical levels on WB-DermaS</div>
                <div className="text-xs text-muted-foreground mt-1">Current cover: 5 days · Recommended action: expedite PO</div>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-medium flex-shrink-0">
                2
              </div>
              <div>
                <div className="text-sm font-medium">Optimize SG excess inventory - WB-MultiV at 49d cover</div>
                <div className="text-xs text-muted-foreground mt-1">Consider cross-market transfer or promotional push</div>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-medium flex-shrink-0">
                3
              </div>
              <div>
                <div className="text-sm font-medium">Approve PH prospecting budget adjustment</div>
                <div className="text-xs text-muted-foreground mt-1">Current TACoS trending above target · Recommended reduction: 15%</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="p-6 md:col-span-2">
          <h2 className="text-base font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-2">
            {activities.slice(0, 10).map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 py-2">
                <div className="text-xs text-muted-foreground w-16 flex-shrink-0">
                  {formatTime(activity.timestamp)}
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                <div className="text-sm flex-1">{activity.description}</div>
                <div className="text-xs text-muted-foreground px-2 py-0.5 bg-muted rounded">
                  {activity.type}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
