import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

interface Column {
  key: string;
  label: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface DataTableProps {
  columns: Column[];
  data: any[];
  searchPlaceholder?: string;
  actions?: (row: any) => React.ReactNode;
}

export function DataTable({ columns, data, searchPlaceholder = "Search...", actions }: DataTableProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder={searchPlaceholder} className="pl-9 bg-card" />
        </div>
      </div>

      <div className="rounded-lg border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              {columns.map((col) => (
                <TableHead key={col.key} className="font-display font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                  {col.label}
                </TableHead>
              ))}
              {actions && <TableHead className="font-display font-semibold text-xs uppercase tracking-wider text-muted-foreground">Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row, i) => (
              <TableRow key={i} className="hover:bg-muted/30 transition-colors duration-150">
                {columns.map((col) => (
                  <TableCell key={col.key} className="text-sm">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </TableCell>
                ))}
                {actions && <TableCell>{actions(row)}</TableCell>}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Showing 1-{data.length} of {data.length * 10} results</p>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" className="h-8 w-8"><ChevronLeft className="h-4 w-4" /></Button>
          <Button variant="outline" size="sm" className="h-8 min-w-8 bg-action text-action-foreground border-action">1</Button>
          <Button variant="outline" size="sm" className="h-8 min-w-8">2</Button>
          <Button variant="outline" size="sm" className="h-8 min-w-8">3</Button>
          <span className="text-sm text-muted-foreground px-1">...</span>
          <Button variant="outline" size="sm" className="h-8 min-w-8">68</Button>
          <Button variant="outline" size="icon" className="h-8 w-8"><ChevronRight className="h-4 w-4" /></Button>
        </div>
      </div>
    </div>
  );
}
