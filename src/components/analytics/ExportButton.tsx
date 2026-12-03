import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

interface Props {
  data: Record<string, any>[];
  filename?: string;
}

export function ExportButton({ data, filename = 'poll-analytics' }: Props) {
  const handleExport = (format: 'csv' | 'xlsx') => {
    if (format === 'csv') {
      const csv = data.map(r => Object.values(r).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `${filename}.csv`; a.click();
    } else {
      console.log('xlsx export placeholder - integrate exceljs');
    }
  };
  return (
    <div className="flex gap-2">
      <Button variant="outline" onClick={() => handleExport('csv')}><Download className="mr-2 h-4 w-4"/>CSV</Button>
      <Button variant="outline" onClick={() => handleExport('xlsx')}><Download className="mr-2 h-4 w-4"/>XLSX</Button>
    </div>
  );
}
