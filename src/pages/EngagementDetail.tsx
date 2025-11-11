import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useStore } from '@/lib/store';
import { toast } from 'sonner';
import { ArrowLeft, Lock, CheckCircle2, Clock, Upload, FileText, Sparkles, Plus, ExternalLink, FolderOpen, Building2 } from 'lucide-react';
import UpgradeModal from '@/components/UpgradeModal';
import SKUPickerModal from '@/components/SKUPickerModal';
import { skus } from '@/lib/data';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface Module {
  name: string;
  tier: 'Basic' | 'Advance' | 'Add-On';
  status: 'Complete' | 'In Progress' | 'Locked' | 'Add-On Available';
  cta: string;
}

const strategyModules: Module[] = [
  { name: 'Market Sizing & Landscape', tier: 'Basic', status: 'Complete', cta: 'View Report' },
  { name: 'Competitive Scan', tier: 'Basic', status: 'Complete', cta: 'View Report' },
  { name: 'Label & Claim Review', tier: 'Basic', status: 'In Progress', cta: 'Upload Doc' },
  { name: 'Retailer Fit Map', tier: 'Advance', status: 'Locked', cta: 'Upgrade to Unlock' },
  { name: 'Profitability Simulation', tier: 'Advance', status: 'Locked', cta: 'Upgrade to Unlock' },
  { name: 'Go/No-Go Checklist', tier: 'Add-On', status: 'Add-On Available', cta: 'Purchase Add-On' },
];

const accessModules: Module[] = [
  { name: 'MAH Registration', tier: 'Basic', status: 'Complete', cta: 'View Docs' },
  { name: 'IOR Entity Setup', tier: 'Basic', status: 'In Progress', cta: 'View Note' },
  { name: 'Distributor Onboarding', tier: 'Basic', status: 'Complete', cta: 'View Partner Activation' },
  { name: 'Channel Activation', tier: 'Basic', status: 'In Progress', cta: 'Add Info' },
  { name: 'PMS Calendar Setup', tier: 'Advance', status: 'Locked', cta: 'Upgrade to Unlock' },
];

export default function EngagementDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { engagements, currentUser, linkSKUsToEngagement, unlinkSKUFromEngagement } = useStore();
  
  const engagement = engagements.find(e => e.id === id);
  const [selectedPhase, setSelectedPhase] = useState<'strategy' | 'access' | 'development' | null>(null);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [upgradeFeature, setUpgradeFeature] = useState('');
  const [skuPickerOpen, setSKUPickerOpen] = useState(false);
  
  // Access Phase tab state
  const [accessTab, setAccessTab] = useState<'entity' | 'documents' | 'dashboard'>('entity');
  
  // Entity Configuration state
  const [mahEntity, setMahEntity] = useState<'sgv' | 'client' | '3p'>('sgv');
  const [iorEntity, setIorEntity] = useState<'sgv' | 'client' | '3p'>('sgv');
  const [warehouse, setWarehouse] = useState<'sgv' | 'client' | '3p'>('sgv');
  const [distributor, setDistributor] = useState<'sgv' | 'client' | '3p'>('client');
  const [partnerLiaison, setPartnerLiaison] = useState<'sgv' | 'client' | '3p'>('sgv');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [currentUploadEntity, setCurrentUploadEntity] = useState('');
  const [entityConfigStatus, setEntityConfigStatus] = useState<'draft' | 'pending' | 'approved'>('draft');
  const [documentModalOpen, setDocumentModalOpen] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState('');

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

  const handleModuleCTA = (module: Module) => {
    if (module.status === 'Locked' || module.status === 'Add-On Available') {
      setUpgradeFeature(module.name);
      setUpgradeModalOpen(true);
    } else {
      toast.info(`Opening: ${module.name}`, {
        description: 'This is a demo placeholder'
      });
    }
  };

  const getStatusBadge = (status: Module['status']) => {
    switch (status) {
      case 'Complete':
        return <Badge className="bg-green-600">✅ Complete</Badge>;
      case 'In Progress':
        return <Badge className="bg-yellow-600">🟡 In Progress</Badge>;
      case 'Locked':
        return <Badge variant="outline" className="text-muted-foreground">🔒 Locked</Badge>;
      case 'Add-On Available':
        return <Badge variant="outline" className="text-orange-600">🟠 Add-On Available</Badge>;
    }
  };

  const handleLinkSKUs = (skuIds: string[]) => {
    if (engagement) {
      linkSKUsToEngagement(engagement.id, skuIds);
      toast.success('SKUs linked successfully');
    }
  };

  const handleUnlinkSKU = (skuId: string) => {
    if (engagement) {
      unlinkSKUFromEngagement(engagement.id, skuId);
      toast.success('SKU unlinked');
    }
  };

  const linkedSKUDetails = engagement?.linkedSKUs.map(skuId => skus.find(s => s.id === skuId)).filter(Boolean) || [];

  // Phase Dashboard Views
  const renderStrategyDashboard = () => (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedPhase(null)}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Phases
          </Button>
        </div>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6">Strategy Phase Dashboard</h2>
          <div className="space-y-3">
            {strategyModules.map((module, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors"
              >
                <div className="flex-1">
                  <div className="font-medium mb-1">{module.name}</div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">{module.tier}</Badge>
                    {getStatusBadge(module.status)}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant={module.status === 'Complete' ? 'outline' : module.status === 'Locked' ? 'outline' : 'default'}
                  onClick={() => handleModuleCTA(module)}
                >
                  {module.cta}
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Right Panel - Report Center */}
      <div className="space-y-4">
        <Card className="p-6">
          <h3 className="font-semibold mb-4">📊 Report Center</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">2 of 6 modules complete</span>
              </div>
              <Progress value={33} className="h-2" />
            </div>

            <div className="pt-4 border-t">
              <h4 className="text-sm font-medium mb-3">Unlocked Modules</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Market Sizing</span>
                  <Button size="sm" variant="ghost">View</Button>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Competitive Scan</span>
                  <Button size="sm" variant="ghost">View</Button>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h4 className="text-sm font-medium mb-3">Add-Ons</h4>
              <div className="bg-muted/50 p-3 rounded-lg mb-2">
                <div className="text-sm font-medium mb-1">Go/No-Go Checklist</div>
                <div className="text-xs text-muted-foreground mb-2">SGD 2,000</div>
                <Button size="sm" className="w-full" onClick={() => setUpgradeModalOpen(true)}>
                  Add to Plan
                </Button>
              </div>
            </div>

            <div className="pt-4 border-t space-y-2">
              <Button variant="outline" className="w-full">View Full Plan</Button>
              <Button className="w-full" onClick={() => setUpgradeModalOpen(true)}>
                <Sparkles className="h-4 w-4 mr-2" />
                Upgrade Tier
              </Button>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-3">Key Metrics</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Completion</span>
              <span className="font-medium">33%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Active Tasks</span>
              <span className="font-medium">1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Documents</span>
              <span className="font-medium">3</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const handleEntityUpload = (entityName: string) => {
    setCurrentUploadEntity(entityName);
    setUploadModalOpen(true);
  };

  const handleUploadComplete = () => {
    setUploadModalOpen(false);
    toast.success(`Documents uploaded for ${currentUploadEntity}`);
  };

  const handleSubmitForReview = () => {
    setEntityConfigStatus('pending');
    toast.success('Entity configuration submitted for SGV review');
  };

  const openDocumentFolder = (folderName: string) => {
    setSelectedFolder(folderName);
    setDocumentModalOpen(true);
  };

  const renderEntityRow = (
    label: string,
    description: string,
    value: 'sgv' | 'client' | '3p',
    onChange: (value: 'sgv' | 'client' | '3p') => void,
    entityKey: string
  ) => (
    <div className="border border-border rounded-lg p-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="font-medium mb-1">{label}</div>
          <div className="text-sm text-muted-foreground">{description}</div>
        </div>
      </div>
      <RadioGroup value={value} onValueChange={onChange} className="flex gap-4">
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="sgv" id={`${entityKey}-sgv`} />
          <Label htmlFor={`${entityKey}-sgv`}>SGV</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="client" id={`${entityKey}-client`} />
          <Label htmlFor={`${entityKey}-client`}>Client</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="3p" id={`${entityKey}-3p`} />
          <Label htmlFor={`${entityKey}-3p`}>3rd Party</Label>
        </div>
      </RadioGroup>
      
      {value === 'client' && (
        <div className="mt-3 pt-3 border-t">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleEntityUpload(label)}
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload Client Entity Documentation
          </Button>
        </div>
      )}
      
      {(value === 'sgv' || value === '3p') && (
        <div className="mt-3 pt-3 border-t">
          <p className="text-xs text-muted-foreground italic">
            This entity will be assigned and approved by Scale Global.
          </p>
          {entityConfigStatus === 'approved' && (
            <div className="mt-2 p-2 bg-muted/50 rounded text-xs space-y-1">
              <div><strong>Assigned Entity:</strong> Gulf Trade Partners LLC</div>
              <div><strong>Market:</strong> Indonesia</div>
              <div><strong>Status:</strong> <Badge variant="outline" className="text-green-600">Approved</Badge></div>
            </div>
          )}
        </div>
      )}
    </div>
  );

  // Determine if engagement is seeded (dummy data)
  const isSeededEngagement = engagement?.id.startsWith('ENG-00');

  const renderAccessDashboard = () => (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedPhase(null)}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Phases
          </Button>
        </div>

        {/* Tabs Header */}
        <Card className="p-6">
          <div className="flex gap-6 border-b mb-6">
            <button
              onClick={() => setAccessTab('entity')}
              className={`pb-3 px-1 relative transition-colors ${
                accessTab === 'entity' 
                  ? 'text-foreground font-medium' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Entity Configuration
              {accessTab === 'entity' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600" />
              )}
            </button>
            <button
              onClick={() => setAccessTab('documents')}
              className={`pb-3 px-1 relative transition-colors ${
                accessTab === 'documents' 
                  ? 'text-foreground font-medium' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Engagement Documents
              {accessTab === 'documents' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600" />
              )}
            </button>
            <button
              onClick={() => setAccessTab('dashboard')}
              className={`pb-3 px-1 relative transition-colors ${
                accessTab === 'dashboard' 
                  ? 'text-foreground font-medium' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Access Phase Dashboard
              {accessTab === 'dashboard' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600" />
              )}
            </button>
          </div>

          {/* Tab Content with fade transition */}
          <div className="transition-opacity duration-150">
            {/* Entity Configuration Tab */}
            {accessTab === 'entity' && (
              <div>
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground">Ownership and coordination setup for regulatory and commercial entities</p>
                </div>
                
                <div className="space-y-3 mb-4">
                  {renderEntityRow(
                    'MAH Entity',
                    'Marketing Authorization Holder responsible for regulatory registration.',
                    mahEntity,
                    setMahEntity,
                    'mah'
                  )}
                  
                  {renderEntityRow(
                    'IOR Entity',
                    'Importer of Record responsible for customs documentation.',
                    iorEntity,
                    setIorEntity,
                    'ior'
                  )}
                  
                  {renderEntityRow(
                    'Warehouse',
                    'Storage facility for product intake and distribution.',
                    warehouse,
                    setWarehouse,
                    'warehouse'
                  )}
                  
                  {renderEntityRow(
                    'Distributor',
                    'Partner handling market distribution.',
                    distributor,
                    setDistributor,
                    'distributor'
                  )}
                  
                  {renderEntityRow(
                    'Partner Liaison',
                    'Coordination contact between partners and SGV.',
                    partnerLiaison,
                    setPartnerLiaison,
                    'liaison'
                  )}
                </div>

                <div className="pt-4 border-t flex justify-end">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div>
                        <Button 
                          onClick={handleSubmitForReview} 
                          disabled={entityConfigStatus === 'pending'}
                        >
                          {entityConfigStatus === 'pending' ? (
                            <>
                              <Clock className="h-4 w-4 mr-2" />
                              Pending SGV Review
                            </>
                          ) : (
                            'Submit for Review'
                          )}
                        </Button>
                      </div>
                    </TooltipTrigger>
                    {entityConfigStatus === 'pending' && (
                      <TooltipContent>
                        <p className="text-xs">Editing disabled until SGV unlock</p>
                      </TooltipContent>
                    )}
                  </Tooltip>
                </div>
              </div>
            )}

            {/* Engagement Documents Tab */}
            {accessTab === 'documents' && (
              <div>
                <div className="grid md:grid-cols-2 gap-3">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => openDocumentFolder('Compliance')}
                        className="flex items-start gap-3 p-4 border border-border rounded-xl hover:bg-muted/30 transition-colors text-left shadow-sm bg-card"
                      >
                        <FolderOpen className="h-5 w-5 text-primary mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium mb-1">Compliance</div>
                          <div className="text-xs text-muted-foreground mb-2">All MAH and regulatory files</div>
                          <Badge variant="secondary" className="text-xs">{isSeededEngagement ? '2 files' : '0 files'}</Badge>
                        </div>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs">Click to open folder and upload documents</p>
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => openDocumentFolder('Import Logs')}
                        className="flex items-start gap-3 p-4 border border-border rounded-xl hover:bg-muted/30 transition-colors text-left shadow-sm bg-card"
                      >
                        <FolderOpen className="h-5 w-5 text-primary mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium mb-1">Import Logs</div>
                          <div className="text-xs text-muted-foreground mb-2">Import/export and customs-related documents</div>
                          <Badge variant="secondary" className="text-xs">{isSeededEngagement ? '3 files' : '0 files'}</Badge>
                        </div>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs">Click to open folder and upload documents</p>
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => openDocumentFolder('Warehouse')}
                        className="flex items-start gap-3 p-4 border border-border rounded-xl hover:bg-muted/30 transition-colors text-left shadow-sm bg-card"
                      >
                        <FolderOpen className="h-5 w-5 text-primary mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium mb-1">Warehouse</div>
                          <div className="text-xs text-muted-foreground mb-2">Proof of stock, delivery notes, inspection certificates</div>
                          <Badge variant="secondary" className="text-xs">{isSeededEngagement ? '5 files' : '0 files'}</Badge>
                        </div>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs">Click to open folder and upload documents</p>
                    </TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => openDocumentFolder('Partner Docs')}
                        className="flex items-start gap-3 p-4 border border-border rounded-xl hover:bg-muted/30 transition-colors text-left shadow-sm bg-card"
                      >
                        <FolderOpen className="h-5 w-5 text-primary mt-0.5" />
                        <div className="flex-1">
                          <div className="font-medium mb-1">Partner Docs</div>
                          <div className="text-xs text-muted-foreground mb-2">Distributor contracts, partnership confirmations</div>
                          <Badge variant="secondary" className="text-xs">{isSeededEngagement ? '4 files' : '0 files'}</Badge>
                        </div>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs">Click to open folder and upload documents</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>
            )}

            {/* Access Phase Dashboard Tab - Card Style */}
            {accessTab === 'dashboard' && (
              <div>
                {isSeededEngagement ? (
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Regulatory Workplan Card */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-semibold">Regulatory Workplan</h3>
                            <Badge className="bg-green-600">Complete</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            MAH, PMS, and documentation readiness tracker
                          </p>
                          <Button variant="link" className="p-0 h-auto">
                            View Details →
                          </Button>
                        </Card>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="text-xs">Review MAH, PMS, and documentation readiness</p>
                      </TooltipContent>
                    </Tooltip>

                    {/* Partner Activation Card */}
                    <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold">Partner Activation</h3>
                        <Badge className="bg-yellow-600">In Progress</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Distributor and liaison coordination status
                      </p>
                      <Button variant="link" className="p-0 h-auto">
                        View Details →
                      </Button>
                    </Card>

                    {/* Pricing Readiness Card */}
                    <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold">Pricing Readiness</h3>
                        <Badge className="bg-green-600">Complete</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Market pricing configuration validation
                      </p>
                      <Button variant="link" className="p-0 h-auto">
                        View Details →
                      </Button>
                    </Card>

                    {/* Dependencies Card */}
                    <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold">Dependencies</h3>
                        <Badge variant="secondary">Basic</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Checklist of linked docs and SKUs
                      </p>
                      <Button variant="link" className="p-0 h-auto">
                        View Details →
                      </Button>
                    </Card>

                    {/* Submit for Development Approval Card - Full Width */}
                    <Card className="p-4 md:col-span-2 bg-primary/5 border-primary/20">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold mb-1">Submit for Development Approval</h3>
                          <p className="text-sm text-muted-foreground">
                            {currentUser?.role === 'SG Ops' 
                              ? 'Propose transition to Development Phase' 
                              : currentUser?.role === 'Brand Exec'
                              ? 'Review and approve Access Phase completion'
                              : 'Awaiting approval from authorized roles'}
                          </p>
                        </div>
                        {(currentUser?.role === 'SG Ops' || currentUser?.role === 'Brand Exec') && (
                          <Button onClick={() => toast.success('Proposed Access → Development')}>
                            {currentUser?.role === 'SG Ops' ? 'Propose' : 'Approve'}
                          </Button>
                        )}
                      </div>
                    </Card>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Building2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">No data yet</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Access Phase Dashboard will populate as you complete Entity Configuration and upload documents.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Right Panel */}
      <div className="space-y-4">
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Phase Progress</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Completion</span>
                <span className="font-medium">3 of 5 completed</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-3">Key Metrics</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Active Partners</span>
              <span className="font-medium">2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Live Channels</span>
              <span className="font-medium">1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Pending Approvals</span>
              <span className="font-medium">1</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderDevelopmentLocked = () => (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSelectedPhase(null)}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Phases
        </Button>
      </div>

      <Card className="p-8 text-center">
        <Lock className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
        <h2 className="text-2xl font-semibold mb-3">Development Phase Locked</h2>
        <p className="text-muted-foreground mb-6">
          This phase unlocks after Access approval. Upgrade your plan to enable full development and market rollout tools.
        </p>

        <div className="bg-muted/50 p-6 rounded-lg mb-6 text-left">
          <h3 className="font-semibold mb-4">What You'll Get:</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <span>Post-approval readiness tracking</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <span>Pricing guardrails and campaign configuration</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <span>KPI monitoring (velocity, GM%, TACoS)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <span>Linked SKUs and project management</span>
            </li>
          </ul>
        </div>

        <Button size="lg" onClick={() => setUpgradeModalOpen(true)}>
          <Sparkles className="h-4 w-4 mr-2" />
          Upgrade Plan
        </Button>
      </Card>
    </div>
  );

  // Main phase selection view
  if (selectedPhase === 'strategy') return <div className="p-8">{renderStrategyDashboard()}</div>;
  if (selectedPhase === 'access') return <div className="p-8">{renderAccessDashboard()}</div>;
  if (selectedPhase === 'development') return <div className="p-8">{renderDevelopmentLocked()}</div>;

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <Button
        variant="ghost"
        onClick={() => navigate('/engagements')}
        className="mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Engagements
      </Button>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h1 className="text-2xl font-semibold mb-2">{engagement.title}</h1>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span>{engagement.market}</span>
              <span>•</span>
              <span>{engagement.category}</span>
              <span>•</span>
              <span>{engagement.id}</span>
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

      {/* Linked SKUs Section */}
      <Card className="mb-6 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Associated SKUs</h2>
          <Button variant="outline" size="sm" onClick={() => setSKUPickerOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Link More SKUs
          </Button>
        </div>

        {linkedSKUDetails.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b">
                <tr>
                  <th className="text-left py-2 px-3 text-sm font-medium">SKU</th>
                  <th className="text-left py-2 px-3 text-sm font-medium">Product Name</th>
                  <th className="text-left py-2 px-3 text-sm font-medium">Market</th>
                  <th className="text-left py-2 px-3 text-sm font-medium">Category</th>
                  <th className="text-left py-2 px-3 text-sm font-medium">Readiness</th>
                  <th className="text-left py-2 px-3 text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {linkedSKUDetails.map((sku: any) => (
                  <tr key={sku.id} className="hover:bg-muted/30">
                    <td className="py-3 px-3 font-medium text-sm">{sku.id}</td>
                    <td className="py-3 px-3 text-sm">{sku.name}</td>
                    <td className="py-3 px-3">
                      <div className="flex gap-1 flex-wrap">
                        {sku.markets.map((m: string) => (
                          <Badge key={m} variant="secondary" className="text-xs">{m}</Badge>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-sm">{sku.category}</td>
                    <td className="py-3 px-3">
                      <Badge variant="outline">{sku.status}</Badge>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigate('/products')}
                        >
                          <ExternalLink className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUnlinkSKU(sku.id)}
                        >
                          Unlink
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p className="mb-4">No SKUs linked to this engagement yet</p>
            <Button variant="outline" onClick={() => setSKUPickerOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Link SKUs
            </Button>
          </div>
        )}
      </Card>

      {/* Phase Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Strategy Card */}
        <Card
          className="p-6 cursor-pointer hover:shadow-lg transition-all duration-150 border-2 hover:border-primary"
          onClick={() => setSelectedPhase('strategy')}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">1. Strategy</h2>
            <Badge>Active</Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Market analysis, competitive landscape, and strategic planning
          </p>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">2 of 6 modules</span>
            </div>
            <Progress value={33} className="h-1.5" />
          </div>
          <Button className="w-full">
            Open Dashboard
          </Button>
        </Card>

        {/* Access Card */}
        <Card
          className="p-6 cursor-pointer hover:shadow-lg transition-all duration-150 border-2 hover:border-primary"
          onClick={() => setSelectedPhase('access')}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">2. Access</h2>
            <Badge>Active</Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Regulatory setup, partner activation, and market entry coordination
          </p>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">3 of 5 modules</span>
            </div>
            <Progress value={60} className="h-1.5" />
          </div>
          <Button className="w-full">
            Open Dashboard
          </Button>
        </Card>

        {/* Development Card */}
        <Card
          className="p-6 cursor-pointer hover:shadow-lg transition-all duration-150 border-2 hover:border-muted-foreground/20"
          onClick={() => setSelectedPhase('development')}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-muted-foreground">3. Development</h2>
            <Badge variant="outline" className="text-muted-foreground">
              <Lock className="h-3 w-3 mr-1" />
              Locked
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Post-approval readiness, pricing guardrails, and KPI monitoring
          </p>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium text-muted-foreground">Coming Soon</span>
            </div>
            <Progress value={0} className="h-1.5" />
          </div>
          <Button variant="outline" className="w-full">
            View Requirements
          </Button>
        </Card>
      </div>

      {/* Info Banner */}
      <Card className="mt-6 p-4 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
        <p className="text-sm text-blue-900 dark:text-blue-100">
          💡 <strong>Tip:</strong> Click any phase card to open its interactive dashboard with detailed modules and progress tracking.
        </p>
      </Card>

      <UpgradeModal
        open={upgradeModalOpen}
        onOpenChange={setUpgradeModalOpen}
        featureName={upgradeFeature}
      />

      <SKUPickerModal
        open={skuPickerOpen}
        onOpenChange={setSKUPickerOpen}
        selectedSKUs={engagement?.linkedSKUs || []}
        onConfirm={handleLinkSKUs}
      />

      {/* Entity Upload Modal */}
      <Dialog open={uploadModalOpen} onOpenChange={setUploadModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Client Entity Documentation</DialogTitle>
            <DialogDescription>
              Upload relevant documentation for {currentUploadEntity}
            </DialogDescription>
          </DialogHeader>
          <div className="py-6">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">
                Drag and drop files here, or click to browse
              </p>
              <p className="text-xs text-muted-foreground">
                Accepted formats: PDF, DOC, DOCX, JPG, PNG
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setUploadModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUploadComplete}>
              Upload Documents
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Document Folder Modal */}
      <Dialog open={documentModalOpen} onOpenChange={setDocumentModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedFolder}</DialogTitle>
            <DialogDescription>
              View and manage documents in this folder
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/30">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium text-sm">Registration_Certificate.pdf</div>
                    <div className="text-xs text-muted-foreground">Uploaded 2 days ago</div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  View
                </Button>
              </div>
              <div className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/30">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium text-sm">License_Approval.pdf</div>
                    <div className="text-xs text-muted-foreground">Uploaded 5 days ago</div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  View
                </Button>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t">
              <Button variant="outline" className="w-full">
                <Upload className="h-4 w-4 mr-2" />
                Upload New Document
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
