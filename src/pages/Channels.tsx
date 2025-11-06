import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { channels } from '@/lib/data';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';

export default function Channels() {
  const handleRequestIntro = (channelName: string) => {
    toast.success(`Introduction request created for ${channelName}`, {
      description: 'Task added to Engagements → Access Workplan'
    });
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive'> = {
      Live: 'default',
      Pending: 'secondary',
      Blocked: 'destructive',
    };
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Channels</h1>
        <p className="text-sm text-muted-foreground">Retail, Marketplace & Wholesale Activation</p>
      </div>

      <div className="space-y-4">
        {/* Retail */}
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase mb-3">Retail</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {channels.filter(c => c.type === 'Retail').map((channel) => (
              <Card key={channel.id} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold">{channel.name}</h3>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {channel.markets.join(', ')}
                    </div>
                  </div>
                  {getStatusBadge(channel.status)}
                </div>
                <div className="text-xs text-muted-foreground mb-3">{channel.tradeTerms}</div>
                {channel.introAvailable && channel.status !== 'Live' && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full"
                    onClick={() => handleRequestIntro(channel.name)}
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Request Intro
                  </Button>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Marketplaces */}
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase mb-3">Marketplaces</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {channels.filter(c => c.type === 'Marketplace').map((channel) => (
              <Card key={channel.id} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold">{channel.name}</h3>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {channel.markets.join(', ')}
                    </div>
                  </div>
                  {getStatusBadge(channel.status)}
                </div>
                <div className="text-xs text-muted-foreground mb-3">{channel.tradeTerms}</div>
                {channel.introAvailable && channel.status !== 'Live' && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full"
                    onClick={() => handleRequestIntro(channel.name)}
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Request Intro
                  </Button>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Wholesale/Rx */}
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase mb-3">Wholesale / Rx</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {channels.filter(c => c.type === 'Wholesale/Rx').map((channel) => (
              <Card key={channel.id} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold">{channel.name}</h3>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {channel.markets.join(', ')}
                    </div>
                  </div>
                  {getStatusBadge(channel.status)}
                </div>
                <div className="text-xs text-muted-foreground mb-3">{channel.tradeTerms}</div>
                {channel.introAvailable && channel.status !== 'Live' && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full"
                    onClick={() => handleRequestIntro(channel.name)}
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Request Intro
                  </Button>
                )}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
