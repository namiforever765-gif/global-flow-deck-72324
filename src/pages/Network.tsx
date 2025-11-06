import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { partners } from '@/lib/data';
import { Plus, Star } from 'lucide-react';
import { toast } from 'sonner';

export default function Network() {
  const [filter, setFilter] = useState<string>('All');

  const filteredPartners = filter === 'All' 
    ? partners 
    : partners.filter(p => p.type === filter);

  const partnerTypes = ['All', 'Distributor', '3PL', 'Wholesale/Rx', 'IOR', 'MAH/Reg Agent'];

  const handleRequestIntro = (partnerName: string) => {
    toast.success(`Introduction request sent for ${partnerName}`, {
      description: 'Optional NDA flow initiated'
    });
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary'> = {
      Onboarded: 'default',
      Active: 'default',
      Candidate: 'secondary',
    };
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Network Directory</h1>
            <p className="text-sm text-muted-foreground">Ecosystem Partners & Service Providers</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Partner
          </Button>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Filter Rail */}
        <div className="w-48 flex-shrink-0">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">Partner Type</div>
            {partnerTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`w-full text-left px-3 py-1.5 text-sm rounded-md transition-colors ${
                  filter === type ? 'bg-accent font-medium' : 'hover:bg-accent/50'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-1">
            <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">Quick Filters</div>
            <button className="w-full text-left px-3 py-1.5 text-sm rounded-md hover:bg-accent/50">
              Favorites
            </button>
            <button className="w-full text-left px-3 py-1.5 text-sm rounded-md hover:bg-accent/50">
              My Added Partners
            </button>
          </div>
        </div>

        {/* Partner Grid */}
        <div className="flex-1">
          <div className="grid md:grid-cols-2 gap-4">
            {filteredPartners.map((partner) => (
              <Card key={partner.id} className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{partner.name}</h3>
                      <button className="text-muted-foreground hover:text-yellow-500">
                        <Star className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="text-xs text-muted-foreground">{partner.type}</div>
                  </div>
                  {getStatusBadge(partner.status)}
                </div>

                <div className="space-y-2 mb-4">
                  <div>
                    <div className="text-xs text-muted-foreground">Markets</div>
                    <div className="text-sm">{partner.markets.join(', ')}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Capabilities</div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {partner.capabilities.map((cap, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {cap}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  {partner.status === 'Candidate' && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => handleRequestIntro(partner.name)}
                    >
                      Request Intro
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" className="flex-1">
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {filteredPartners.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No partners match the selected filter
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 p-4 bg-muted/50 rounded-md text-sm text-muted-foreground">
        <div className="font-medium mb-2">Governance & Privacy</div>
        <ul className="list-disc list-inside space-y-1 text-xs">
          <li>Tenants may share partners to ecosystem; contact details masked until intro approved</li>
          <li>Blacklist flag and compliance incidents tracked</li>
          <li>Renewal reminders automated for all contracts</li>
        </ul>
      </div>
    </div>
  );
}
