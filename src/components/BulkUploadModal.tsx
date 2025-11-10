import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Download, Upload, CheckCircle2, AlertCircle } from 'lucide-react';

interface BulkUploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function BulkUploadModal({ open, onOpenChange }: BulkUploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [validationResults, setValidationResults] = useState<{
    valid: number;
    invalid: number;
    duplicates: number;
  } | null>(null);

  const handleDownloadTemplate = () => {
    // Create CSV template
    const headers = ['Product Name', 'Brand', 'Category', 'Market', 'Variant', 'Readiness', 'Linked Engagement'];
    const sampleRow = ['Vitamin C 500mg', 'Wellbene Global', 'Supplements', 'ID', '60 tablets', '92', 'ENG-001'];
    const csv = [headers.join(','), sampleRow.join(',')].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'products_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    
    toast.success('Template downloaded');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'text/csv' && !selectedFile.name.endsWith('.csv')) {
        toast.error('Please upload a CSV file');
        return;
      }
      setFile(selectedFile);
      setValidationResults(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error('Please select a file');
      return;
    }

    setUploading(true);

    // Simulate file processing and validation
    setTimeout(() => {
      const mockResults = {
        valid: Math.floor(Math.random() * 20) + 10,
        invalid: Math.floor(Math.random() * 3),
        duplicates: Math.floor(Math.random() * 2)
      };
      
      setValidationResults(mockResults);
      setUploading(false);

      if (mockResults.valid > 0) {
        toast.success(`✅ Products uploaded successfully (${mockResults.valid} entries added)`);
        
        // Close modal after a short delay
        setTimeout(() => {
          onOpenChange(false);
          setFile(null);
          setValidationResults(null);
        }, 2000);
      }
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>📥 Bulk Upload Products via CSV</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-muted/50 p-4 rounded-lg">
            <h3 className="font-medium mb-2">Step 1: Download Template</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Download our CSV template with the correct headers and format
            </p>
            <Button variant="outline" onClick={handleDownloadTemplate}>
              <Download className="h-4 w-4 mr-2" />
              Download CSV Template
            </Button>
          </div>

          <div className="bg-muted/50 p-4 rounded-lg">
            <h3 className="font-medium mb-2">Step 2: Fill & Upload</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Fill in your product data and upload the CSV file
            </p>
            <div className="flex gap-2">
              <Input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="flex-1"
              />
              <Button 
                onClick={handleUpload}
                disabled={!file || uploading}
              >
                <Upload className="h-4 w-4 mr-2" />
                {uploading ? 'Uploading...' : 'Upload'}
              </Button>
            </div>
            {file && (
              <p className="text-xs text-muted-foreground mt-2">
                Selected: {file.name}
              </p>
            )}
          </div>

          {validationResults && (
            <div className="space-y-3">
              <h3 className="font-medium">Validation Results</h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-green-50 dark:bg-green-950 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">Valid</span>
                  </div>
                  <p className="text-2xl font-semibold text-green-600">
                    {validationResults.valid}
                  </p>
                </div>
                
                {validationResults.invalid > 0 && (
                  <div className="bg-red-50 dark:bg-red-950 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <span className="text-sm font-medium">Invalid</span>
                    </div>
                    <p className="text-2xl font-semibold text-red-600">
                      {validationResults.invalid}
                    </p>
                  </div>
                )}
                
                {validationResults.duplicates > 0 && (
                  <div className="bg-yellow-50 dark:bg-yellow-950 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <AlertCircle className="h-4 w-4 text-yellow-600" />
                      <span className="text-sm font-medium">Duplicates</span>
                    </div>
                    <p className="text-2xl font-semibold text-yellow-600">
                      {validationResults.duplicates}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
            <h4 className="text-sm font-medium mb-2">Integration Notes:</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Pricing automatically detects new SKUs for rate setup</li>
              <li>• Orders pull available SKUs when placing new entries</li>
              <li>• Finance auto-links invoice and rebate data to SKUs</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
