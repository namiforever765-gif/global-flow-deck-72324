import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Hash, AtSign, Calendar, FileText, Send } from 'lucide-react';

export default function Chat() {
  const channels = [
    { id: '1', name: 'wellbene-global', unread: 3, type: 'Brand' },
    { id: '2', name: 'indonesia-ops', unread: 0, type: 'Market' },
    { id: '3', name: 'singapore-ops', unread: 1, type: 'Market' },
    { id: '4', name: 'pricing-finance', unread: 0, type: 'Topic' },
    { id: '5', name: 'regulatory-compliance', unread: 2, type: 'Topic' },
  ];

  const messages = [
    {
      id: '1',
      user: 'Anika',
      role: 'SG Ops',
      time: '10:24 AM',
      content: 'PO#1021 has been approved and released to distributor',
      type: 'update',
    },
    {
      id: '2',
      user: 'Kiran',
      role: 'Brand Exec',
      time: '10:31 AM',
      content: 'Thanks @Anika - can we expedite the PH stock? WB-DermaS is at 5 day cover',
      mentions: ['Anika'],
    },
    {
      id: '3',
      user: 'Ravi',
      role: 'Finance',
      time: '11:15 AM',
      content: 'Updated pricing waterfall for #WB-C500 - new duty rate reflected',
      links: ['WB-C500'],
    },
    {
      id: '4',
      user: 'Meera',
      role: 'Reg Lead',
      time: '2:45 PM',
      content: 'KSA label v2 artwork approved. Proceeding with production.',
      type: 'decision',
    },
  ];

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Chat & Collaboration</h1>
        <p className="text-sm text-muted-foreground">Workspace-wide Communication & Decision Capture</p>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        {/* Channels Sidebar */}
        <Card className="p-4">
          <div className="mb-4">
            <h3 className="text-sm font-semibold mb-3">Channels</h3>
            <div className="space-y-1">
              {channels.map((channel) => (
                <button
                  key={channel.id}
                  className="w-full flex items-center justify-between px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Hash className="h-3 w-3 text-muted-foreground" />
                    <span>{channel.name}</span>
                  </div>
                  {channel.unread > 0 && (
                    <Badge variant="default" className="h-5 min-w-5 text-xs px-1">
                      {channel.unread}
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <h3 className="text-sm font-semibold mb-3">Direct Messages</h3>
            <div className="space-y-1">
              <button className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span>Anika</span>
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-accent transition-colors">
                <div className="w-2 h-2 rounded-full bg-muted" />
                <span>Ravi</span>
              </button>
            </div>
          </div>

          <div className="border-t border-border pt-4 mt-4">
            <h3 className="text-sm font-semibold mb-3">Views</h3>
            <div className="space-y-1">
              <button className="w-full text-left px-3 py-1.5 text-xs rounded-md hover:bg-accent/50">
                My mentions
              </button>
              <button className="w-full text-left px-3 py-1.5 text-xs rounded-md hover:bg-accent/50">
                Decisions only
              </button>
              <button className="w-full text-left px-3 py-1.5 text-xs rounded-md hover:bg-accent/50">
                Engagement feed
              </button>
            </div>
          </div>
        </Card>

        {/* Messages Panel */}
        <Card className="flex flex-col h-[calc(100vh-16rem)]">
          <div className="border-b border-border p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Hash className="h-4 w-4 text-muted-foreground" />
              <h2 className="font-semibold">wellbene-global</h2>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost">
                <Calendar className="h-4 w-4 mr-2" />
                Weekly Agenda
              </Button>
              <Button size="sm" variant="ghost">
                <FileText className="h-4 w-4 mr-2" />
                Meeting Notes
              </Button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-medium flex-shrink-0">
                  {msg.user[0]}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{msg.user}</span>
                    <span className="text-xs text-muted-foreground">{msg.role}</span>
                    <span className="text-xs text-muted-foreground">{msg.time}</span>
                    {msg.type === 'decision' && (
                      <Badge variant="secondary" className="text-xs">Decision</Badge>
                    )}
                  </div>
                  <div className="text-sm">
                    {msg.content.split(/(@\w+|#[\w-]+)/).map((part, idx) => {
                      if (part.startsWith('@')) {
                        return (
                          <span key={idx} className="text-primary font-medium">
                            {part}
                          </span>
                        );
                      }
                      if (part.startsWith('#')) {
                        return (
                          <span key={idx} className="text-primary font-medium">
                            {part}
                          </span>
                        );
                      }
                      return <span key={idx}>{part}</span>;
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border p-4">
            <div className="flex gap-2">
              <Input placeholder="Message #wellbene-global" className="flex-1" />
              <Button size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
              <button className="hover:text-foreground flex items-center gap-1">
                <AtSign className="h-3 w-3" />
                Mention
              </button>
              <button className="hover:text-foreground flex items-center gap-1">
                <Hash className="h-3 w-3" />
                Link object
              </button>
              <button className="hover:text-foreground flex items-center gap-1">
                <FileText className="h-3 w-3" />
                Attach file
              </button>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6 p-4 bg-muted/50 rounded-md text-sm text-muted-foreground">
        <div className="font-medium mb-2">Features</div>
        <ul className="list-disc list-inside space-y-1 text-xs">
          <li>Threaded messages with @mentions and #object-linking</li>
          <li>Decision capture: toggle posts to Decision Log automatically</li>
          <li>Meeting note templates (Weekly Review, MBR, QBR)</li>
          <li>AI Assist: ask "What changed this week in ID?" (demo)</li>
          <li>Export restricted to Brand Exec/SG Ops (RBAC-aware)</li>
        </ul>
      </div>
    </div>
  );
}
