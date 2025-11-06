import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useStore, DecisionLogEntry } from '@/lib/store';
import { toast } from 'sonner';
import { ArrowLeft, Save, CheckCircle2, Upload } from 'lucide-react';

export default function EngagementDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { engagements, currentUser, updateEngagement, addDecisionLogEntry } = useStore();
  
  const engagement = engagements.find(e => e.id === id);
  const [activeTab, setActiveTab] = useState('setup');

  if (!engagement) {
    return (
      <div className="p-6 max-w-[1400px] mx-auto">
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">Engagement not found</p>
          <Button onClick={() => navigate('/engagements')}>Back to Engagements</Button>
        </div>
      </div>
    );
  }

  const handleSaveSetup = () => {
    toast.success('Setup saved successfully');
  };

  const handleProposeAccess = () => {
    if (currentUser?.role !== 'SG Ops' && currentUser?.role !== 'Brand Exec') {
      toast.error('Only SG Ops can propose ACCESS stage');
      return;
    }
    
    const entry: DecisionLogEntry = {
      id: `dec-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: currentUser.name,
      role: currentUser.role,
      description: 'Proposed ACCESS stage progression',
      actionType: 'gate_transition'
    };
    
    addDecisionLogEntry(engagement.id, entry);
    toast.success('ACCESS stage proposed', {
      description: 'Pending Brand Exec approval'
    });
  };

  const handleApproveAccess = () => {
    if (currentUser?.role !== 'Brand Exec') {
      toast.error('Only Brand Exec can approve gate progression');
      return;
    }

    const entry: DecisionLogEntry = {
      id: `dec-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: currentUser.name,
      role: currentUser.role,
      description: 'Approved ACCESS → DEVELOPMENT gate',
      actionType: 'approval'
    };

    updateEngagement(engagement.id, { 
      accessApproved: true,
      currentStage: 'Development'
    });
    addDecisionLogEntry(engagement.id, entry);
    toast.success('ACCESS → DEVELOPMENT approved');
  };

  const handleSubmitForDevelopment = () => {
    if (currentUser?.role !== 'SG Ops' && currentUser?.role !== 'Brand Exec') {
      toast.error('Only SG Ops can submit for development approval');
      return;
    }

    const entry: DecisionLogEntry = {
      id: `dec-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: currentUser.name,
      role: currentUser.role,
      description: 'Submitted for DEVELOPMENT stage approval',
      actionType: 'gate_transition'
    };

    addDecisionLogEntry(engagement.id, entry);
    toast.success('Submitted for Development approval', {
      description: 'Pending Brand Exec approval'
    });
  };

  const handleMarkCompleted = () => {
    if (currentUser?.role !== 'Brand Exec') {
      toast.error('Only Brand Exec can mark engagement as completed');
      return;
    }

    const entry: DecisionLogEntry = {
      id: `dec-${Date.now()}`,
      timestamp: new Date().toISOString(),
      user: currentUser.name,
      role: currentUser.role,
      description: 'Marked engagement as Completed',
      actionType: 'update'
    };

    updateEngagement(engagement.id, { status: 'Completed' });
    addDecisionLogEntry(engagement.id, entry);
    toast.success('Engagement marked as completed');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => navigate('/engagements')}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Engagements
        </Button>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-2">{engagement.title}</h1>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span>{engagement.id}</span>
              <span>•</span>
              <span>{engagement.market}</span>
              <span>•</span>
              <span>{engagement.category}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={engagement.status === 'Active' ? 'default' : 'secondary'}>
              {engagement.status}
            </Badge>
            <Badge variant="outline">{engagement.currentStage}</Badge>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="setup">Setup</TabsTrigger>
          <TabsTrigger value="strategy">Strategy</TabsTrigger>
          <TabsTrigger value="access">Access</TabsTrigger>
          <TabsTrigger value="development">Development</TabsTrigger>
          <TabsTrigger value="decisions">Decision Log</TabsTrigger>
        </TabsList>

        <TabsContent value="setup" className="space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Engagement Details</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label>Engagement ID</Label>
                  <Input value={engagement.id} disabled className="mt-1.5" />
                </div>
                <div>
                  <Label>Title</Label>
                  <Input 
                    value={engagement.title} 
                    onChange={(e) => updateEngagement(engagement.id, { title: e.target.value })}
                    className="mt-1.5" 
                  />
                </div>
                <div>
                  <Label>Market</Label>
                  <Input value={engagement.market} disabled className="mt-1.5" />
                </div>
                <div>
                  <Label>Category</Label>
                  <Input value={engagement.category} disabled className="mt-1.5" />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label>Client Name</Label>
                  <Input 
                    value={engagement.clientName}
                    onChange={(e) => updateEngagement(engagement.id, { clientName: e.target.value })}
                    className="mt-1.5" 
                  />
                </div>
                <div>
                  <Label>Start Date</Label>
                  <Input 
                    type="date"
                    value={engagement.startDate}
                    onChange={(e) => updateEngagement(engagement.id, { startDate: e.target.value })}
                    className="mt-1.5" 
                  />
                </div>
                <div>
                  <Label>Target Completion</Label>
                  <Input 
                    type="date"
                    value={engagement.targetCompletion}
                    onChange={(e) => updateEngagement(engagement.id, { targetCompletion: e.target.value })}
                    className="mt-1.5" 
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Service Components</h2>
            <div className="space-y-3">
              {engagement.serviceComponents.map((component) => (
                <div key={component.id} className="flex items-center space-x-2">
                  <Checkbox 
                    id={component.id}
                    checked={component.enabled}
                    onCheckedChange={(checked) => {
                      const updated = engagement.serviceComponents.map(c =>
                        c.id === component.id ? { ...c, enabled: checked as boolean } : c
                      );
                      updateEngagement(engagement.id, { serviceComponents: updated });
                    }}
                  />
                  <Label htmlFor={component.id} className="text-sm font-normal">
                    {component.name}
                  </Label>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Assigned Roles</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>SG Ops Lead</Label>
                <Input value={engagement.sgOpsLead} disabled className="mt-1.5" />
              </div>
              <div>
                <Label>Brand Exec</Label>
                <Input value={engagement.brandExec} disabled className="mt-1.5" />
              </div>
              <div>
                <Label>Reg Lead</Label>
                <Input value={engagement.regLead} disabled className="mt-1.5" />
              </div>
              <div>
                <Label>Finance Contact</Label>
                <Input value={engagement.financeContact} disabled className="mt-1.5" />
              </div>
            </div>
          </Card>

          <div className="flex justify-end">
            <Button onClick={handleSaveSetup}>
              <Save className="h-4 w-4 mr-2" />
              Save Setup
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="strategy" className="space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Strategic Notes</h2>
            <Textarea 
              value={engagement.strategyNotes}
              onChange={(e) => updateEngagement(engagement.id, { strategyNotes: e.target.value })}
              placeholder="Market fit, opportunity sizing, hypotheses..."
              className="min-h-[200px]"
            />
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">File Attachments</h2>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">Mock file upload (demo only)</p>
            </div>
          </Card>

          <div className="flex justify-end gap-2">
            {(currentUser?.role === 'SG Ops' || currentUser?.role === 'Brand Exec') && (
              <Button onClick={handleProposeAccess}>
                Propose ACCESS Stage
              </Button>
            )}
          </div>
        </TabsContent>

        <TabsContent value="access" className="space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Regulatory Workplan</h2>
            <Textarea 
              value={engagement.accessWorkplan}
              onChange={(e) => updateEngagement(engagement.id, { accessWorkplan: e.target.value })}
              placeholder="MAH, PMS, Liaison, Renewals details..."
              className="min-h-[150px]"
            />
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Partner & Channel Activation</h2>
            <div className="text-sm text-muted-foreground">
              Dependencies pulled from Market Setup & Network Directory
            </div>
          </Card>

          <div className="flex justify-end gap-2">
            {!engagement.accessApproved && (currentUser?.role === 'SG Ops' || currentUser?.role === 'Brand Exec') && (
              <Button onClick={handleSubmitForDevelopment}>
                Submit for Development Approval
              </Button>
            )}
            {!engagement.accessApproved && currentUser?.role === 'Brand Exec' && (
              <Button onClick={handleApproveAccess} variant="default">
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Approve ACCESS → DEVELOPMENT
              </Button>
            )}
            {engagement.accessApproved && (
              <Badge variant="default" className="py-2 px-4">
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Approved for Development
              </Badge>
            )}
          </div>
        </TabsContent>

        <TabsContent value="development" className="space-y-6">
          {engagement.accessApproved ? (
            <>
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">Post-Approval Readiness</h2>
                <Textarea 
                  value={engagement.developmentNotes}
                  onChange={(e) => updateEngagement(engagement.id, { developmentNotes: e.target.value })}
                  placeholder="Pricing guardrails, campaign configuration, KPI monitoring..."
                  className="min-h-[150px]"
                />
              </Card>

              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-4">Linked SKUs</h2>
                <div className="flex gap-2">
                  {engagement.linkedSKUs.map((sku) => (
                    <Badge key={sku} variant="secondary">{sku}</Badge>
                  ))}
                </div>
              </Card>

              {currentUser?.role === 'Brand Exec' && engagement.status !== 'Completed' && (
                <div className="flex justify-end">
                  <Button onClick={handleMarkCompleted}>
                    Mark Engagement as Completed
                  </Button>
                </div>
              )}
            </>
          ) : (
            <Card className="p-6 text-center">
              <p className="text-muted-foreground">Development stage will be available after ACCESS approval</p>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="decisions" className="space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Decision Log</h2>
            <div className="space-y-3">
              {engagement.decisionLog.slice().reverse().map((entry) => (
                <div key={entry.id} className="flex items-start gap-4 py-3 border-b border-border last:border-0">
                  <div className="text-xs text-muted-foreground w-32 flex-shrink-0">
                    {formatDate(entry.timestamp)}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{entry.description}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {entry.user} · {entry.role} · {entry.actionType.replace('_', ' ')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
