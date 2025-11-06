import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useStore } from '@/lib/store';

interface Invoice {
  id: string;
  client: string;
  market: string;
  amount: number;
  currency: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  date: string;
}

interface Rebate {
  id: string;
  type: 'Vendor' | 'Trade';
  vendor: string;
  amount: number;
  currency: string;
  engagementId: string;
}

interface BankAccount {
  id: string;
  bankName: string;
  accountNo: string;
  currency: string;
  country: string;
  market: string;
}

const mockInvoices: Invoice[] = [
  { id: 'INV-1001', client: 'Kalbe Distribution', market: 'Indonesia', amount: 12450, currency: 'USD', status: 'Paid', date: '2025-10-15' },
  { id: 'INV-1002', client: 'Guardian SG', market: 'Singapore', amount: 8900, currency: 'SGD', status: 'Pending', date: '2025-10-28' },
  { id: 'INV-1003', client: 'Watsons PH', market: 'Philippines', amount: 15600, currency: 'USD', status: 'Overdue', date: '2025-09-30' },
];

const mockRebates: Rebate[] = [
  { id: 'REB-001', type: 'Vendor', vendor: 'Kalbe Dist.', amount: 1250, currency: 'USD', engagementId: 'eng-001' },
  { id: 'REB-002', type: 'Trade', vendor: 'Shopee SG', amount: 890, currency: 'SGD', engagementId: 'eng-001' },
];

const mockBankAccounts: BankAccount[] = [
  { id: 'BANK-01', bankName: 'HSBC Indonesia', accountNo: 'ID-12345678', currency: 'IDR', country: 'Indonesia', market: 'Indonesia' },
  { id: 'BANK-02', bankName: 'DBS Singapore', accountNo: 'SG-98765432', currency: 'SGD', country: 'Singapore', market: 'Singapore' },
  { id: 'BANK-03', bankName: 'BDO Philippines', accountNo: 'PH-11223344', currency: 'PHP', country: 'Philippines', market: 'Philippines' },
];

export default function Finance() {
  const { currentUser } = useStore();
  const [invoices] = useState<Invoice[]>(mockInvoices);
  const [rebates] = useState<Rebate[]>(mockRebates);
  const [bankAccounts] = useState<BankAccount[]>(mockBankAccounts);

  // Role-based visibility
  const canViewFinance = ['Brand Exec', 'Finance', 'SG Ops'].includes(currentUser?.role || '');

  if (!canViewFinance) {
    return (
      <div className="p-8 max-w-[1400px] mx-auto">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">You don't have permission to view Finance module.</p>
        </Card>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive'> = {
      Paid: 'default',
      Pending: 'secondary',
      Overdue: 'destructive',
    };
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  return (
    <div className="p-8 max-w-[1400px] mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold mb-2">Finance</h1>
        <p className="text-sm text-muted-foreground">Invoices, POs, Rebates & Banking Setup</p>
      </div>

      <Tabs defaultValue="invoices" className="space-y-6">
        <TabsList className="bg-muted">
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="rebates">POs & Rebates</TabsTrigger>
          <TabsTrigger value="banking">Banking Setup</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices" className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-sm text-muted-foreground">{invoices.length} invoices</div>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Invoice
            </Button>
          </div>

          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border">
                  <tr className="text-left">
                    <th className="p-4 text-xs font-semibold text-muted-foreground">Invoice ID</th>
                    <th className="p-4 text-xs font-semibold text-muted-foreground">Client</th>
                    <th className="p-4 text-xs font-semibold text-muted-foreground">Market</th>
                    <th className="p-4 text-xs font-semibold text-muted-foreground">Amount</th>
                    <th className="p-4 text-xs font-semibold text-muted-foreground">Date</th>
                    <th className="p-4 text-xs font-semibold text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b border-border last:border-0 hover:bg-accent/50">
                      <td className="p-4 text-sm font-medium">{invoice.id}</td>
                      <td className="p-4 text-sm">{invoice.client}</td>
                      <td className="p-4 text-sm text-muted-foreground">{invoice.market}</td>
                      <td className="p-4 text-sm font-mono">
                        {invoice.currency} {invoice.amount.toLocaleString()}
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">{invoice.date}</td>
                      <td className="p-4">{getStatusBadge(invoice.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="rebates" className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-sm text-muted-foreground">{rebates.length} rebates</div>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Rebate
            </Button>
          </div>

          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border">
                  <tr className="text-left">
                    <th className="p-4 text-xs font-semibold text-muted-foreground">Rebate ID</th>
                    <th className="p-4 text-xs font-semibold text-muted-foreground">Type</th>
                    <th className="p-4 text-xs font-semibold text-muted-foreground">Vendor</th>
                    <th className="p-4 text-xs font-semibold text-muted-foreground">Amount</th>
                    <th className="p-4 text-xs font-semibold text-muted-foreground">Engagement</th>
                  </tr>
                </thead>
                <tbody>
                  {rebates.map((rebate) => (
                    <tr key={rebate.id} className="border-b border-border last:border-0 hover:bg-accent/50">
                      <td className="p-4 text-sm font-medium">{rebate.id}</td>
                      <td className="p-4">
                        <Badge variant="secondary">{rebate.type}</Badge>
                      </td>
                      <td className="p-4 text-sm">{rebate.vendor}</td>
                      <td className="p-4 text-sm font-mono">
                        {rebate.currency} {rebate.amount.toLocaleString()}
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">{rebate.engagementId}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="banking" className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-sm text-muted-foreground">{bankAccounts.length} bank accounts</div>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Bank Account
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {bankAccounts.map((account) => (
              <Card key={account.id} className="p-6">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">{account.bankName}</h3>
                      <div className="text-xs text-muted-foreground mt-1">{account.country}</div>
                    </div>
                    <Badge variant="secondary">{account.currency}</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Account No:</span>
                      <span className="font-mono">{account.accountNo}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Market:</span>
                      <span>{account.market}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
