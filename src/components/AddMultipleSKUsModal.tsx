import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface SKURow {
  id: string;
  name: string;
  category: string;
  variant: string;
  status: string;
}

interface AddMultipleSKUsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (skus: any[]) => void;
}

export default function AddMultipleSKUsModal({ open, onOpenChange, onAdd }: AddMultipleSKUsModalProps) {
  const [rows, setRows] = useState<SKURow[]>([
    { id: '', name: '', category: 'Supplements', variant: '', status: 'Pending' }
  ]);

  const addRow = () => {
    setRows([...rows, { id: '', name: '', category: 'Supplements', variant: '', status: 'Pending' }]);
  };

  const removeRow = (index: number) => {
    if (rows.length > 1) {
      setRows(rows.filter((_, i) => i !== index));
    }
  };

  const updateRow = (index: number, field: keyof SKURow, value: string) => {
    const newRows = [...rows];
    newRows[index] = { ...newRows[index], [field]: value };
    setRows(newRows);
  };

  const handleSubmit = () => {
    const validRows = rows.filter(row => row.id && row.name);
    
    if (validRows.length === 0) {
      toast.error('Please add at least one valid SKU (ID and Name required)');
      return;
    }

    const newSKUs = validRows.map(row => ({
      ...row,
      brand: 'Wellbene Global',
      readinessScore: 0,
      markets: [],
      linkedEngagements: [],
    }));

    onAdd(newSKUs);
    toast.success(`${newSKUs.length} SKU(s) added successfully`);
    onOpenChange(false);

    // Reset
    setRows([{ id: '', name: '', category: 'Supplements', variant: '', status: 'Pending' }]);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Multiple SKUs</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2 text-sm font-medium">SKU ID *</th>
                  <th className="text-left p-2 text-sm font-medium">Product Name *</th>
                  <th className="text-left p-2 text-sm font-medium">Variant</th>
                  <th className="text-left p-2 text-sm font-medium">Category</th>
                  <th className="text-left p-2 text-sm font-medium">Status</th>
                  <th className="w-12"></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-2">
                      <Input
                        value={row.id}
                        onChange={(e) => updateRow(index, 'id', e.target.value)}
                        placeholder="WB-XXX"
                        className="min-w-[120px]"
                      />
                    </td>
                    <td className="p-2">
                      <Input
                        value={row.name}
                        onChange={(e) => updateRow(index, 'name', e.target.value)}
                        placeholder="Product name"
                        className="min-w-[180px]"
                      />
                    </td>
                    <td className="p-2">
                      <Input
                        value={row.variant}
                        onChange={(e) => updateRow(index, 'variant', e.target.value)}
                        placeholder="60 capsules"
                        className="min-w-[120px]"
                      />
                    </td>
                    <td className="p-2">
                      <Input
                        value={row.category}
                        onChange={(e) => updateRow(index, 'category', e.target.value)}
                        className="min-w-[120px]"
                      />
                    </td>
                    <td className="p-2">
                      <Input
                        value={row.status}
                        onChange={(e) => updateRow(index, 'status', e.target.value)}
                        className="min-w-[100px]"
                      />
                    </td>
                    <td className="p-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeRow(index)}
                        disabled={rows.length === 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Button type="button" variant="outline" onClick={addRow} className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add Row
          </Button>

          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>Save All SKUs</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
