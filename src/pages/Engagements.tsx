import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';
import { useStore } from '@/lib/store';
import CreateEngagementModal from '@/components/CreateEngagementModal';

export default function Engagements() {
  const navigate = useNavigate();
  const { engagements } = useStore();
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Active':
        return 'default';
      case 'Completed':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Engagements</h1>
            <p className="text-sm text-muted-foreground">
              Strategy → Access → Development (Incremental Engagement Ladder)
            </p>
          </div>
          <Button onClick={() => setCreateModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create / Setup New Engagement
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {engagements.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No engagements yet</p>
            <Button onClick={() => setCreateModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create First Engagement
            </Button>
          </Card>
        ) : (
          engagements.map((engagement) => (
            <Card
              key={engagement.id}
              className="p-6 hover:bg-muted/30 transition-colors cursor-pointer"
              onClick={() => navigate(`/engagement/${engagement.id}`)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold">{engagement.title}</h3>
                    <Badge variant={getStatusVariant(engagement.status)}>
                      {engagement.status}
                    </Badge>
                    <Badge variant="outline">{engagement.currentStage}</Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mt-4">
                    <div>
                      <div className="text-muted-foreground text-xs mb-1">Engagement ID</div>
                      <div className="font-medium">{engagement.id}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs mb-1">Market</div>
                      <div className="font-medium">{engagement.market}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs mb-1">Category</div>
                      <div className="font-medium">{engagement.category}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs mb-1">SG Ops Lead</div>
                      <div className="font-medium">{engagement.sgOpsLead}</div>
                    </div>
                  </div>

                  <div className="mt-3 text-xs text-muted-foreground">
                    Last updated: {formatDate(engagement.lastUpdated)}
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      <CreateEngagementModal open={createModalOpen} onOpenChange={setCreateModalOpen} />
    </div>
  );
}
