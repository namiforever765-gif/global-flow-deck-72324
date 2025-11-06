import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, TrendingUp, FileCheck, Calculator, Palette, Users } from 'lucide-react';
import { toast } from 'sonner';

export default function Tools() {
  const toolCategories = [
    {
      category: 'Market Intelligence',
      icon: TrendingUp,
      tools: [
        {
          name: 'Market Map AI',
          description: 'Summarize SEA category dynamics for your product categories',
          inputs: 'Category, Markets',
          output: 'Market summary report',
          latency: '~15s',
        },
      ],
    },
    {
      category: 'Pricing & Margin',
      icon: Calculator,
      tools: [
        {
          name: 'Pricing Sandbox',
          description: 'Compute GM% waterfall with dynamic duty/FX scenarios',
          inputs: 'SKU, Market, Duty %, FX rate',
          output: 'Waterfall analysis',
          latency: '~2s',
        },
      ],
    },
    {
      category: 'Compliance & Claims',
      icon: FileCheck,
      tools: [
        {
          name: 'Compliance Checker',
          description: 'Flag risky phrases for regulatory compliance',
          inputs: 'Copy text, Market rules',
          output: 'Risk assessment',
          latency: '~8s',
        },
      ],
    },
    {
      category: 'Forecasting & Inventory',
      icon: TrendingUp,
      tools: [
        {
          name: 'Forecast Sandbox',
          description: 'Suggest reorder qty based on velocity and lead time',
          inputs: 'SKU, Velocity, Lead time',
          output: 'Reorder recommendation',
          latency: '~3s',
        },
      ],
    },
    {
      category: 'Creative & PDP',
      icon: Palette,
      tools: [
        {
          name: 'Creative Co-Pilot',
          description: 'Draft claims-safe PDP bullets and product descriptions',
          inputs: 'Product specs, Market',
          output: 'Copy suggestions',
          latency: '~12s',
        },
      ],
    },
    {
      category: 'BD & Outreach',
      icon: Users,
      tools: [
        {
          name: 'BD Finder',
          description: 'Generate target retailer/distributor lists by market',
          inputs: 'Market, Category, Type',
          output: 'Partner list (25-50)',
          latency: '~20s',
        },
      ],
    },
  ];

  const handleTry = (toolName: string) => {
    toast.success(`Opening ${toolName} demo`, {
      description: 'Sample input/output modal (demo)'
    });
  };

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Tools</h1>
        <p className="text-sm text-muted-foreground">AI & Decision-Support Catalog</p>
      </div>

      <div className="mb-6 p-4 bg-muted/50 rounded-md text-sm">
        <div className="font-medium mb-1">Governance Note</div>
        <p className="text-xs text-muted-foreground">
          Tool outputs are guidance only. Operational decisions live in Engagements. 
          Saving a tool output to a Project creates traceable artifact entry.
        </p>
      </div>

      <div className="space-y-6">
        {toolCategories.map((category) => {
          const Icon = category.icon;
          return (
            <div key={category.category}>
              <div className="flex items-center gap-2 mb-3">
                <Icon className="h-4 w-4 text-muted-foreground" />
                <h2 className="text-sm font-semibold text-muted-foreground uppercase">
                  {category.category}
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {category.tools.map((tool) => (
                  <Card key={tool.name} className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold mb-1">{tool.name}</h3>
                        <p className="text-sm text-muted-foreground">{tool.description}</p>
                      </div>
                      <Sparkles className="h-4 w-4 text-primary flex-shrink-0 ml-2" />
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                      <div>
                        <div className="text-muted-foreground mb-0.5">Inputs</div>
                        <div>{tool.inputs}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground mb-0.5">Output</div>
                        <div>{tool.output}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-xs">
                        {tool.latency}
                      </Badge>
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleTry(tool.name)}>
                          Try
                        </Button>
                        <Button size="sm" variant="ghost">
                          Save
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
