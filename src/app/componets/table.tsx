import { useState } from "react";
import {
  columnFilteringFeature,
  columnResizingFeature,
  columnSizingFeature,
  createColumnHelper,
  createFilteredRowModel,
  filterFn_equalsString,
  filterFn_includesString,
  rowSelectionFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { FilterIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Invoice = {
  invoice: string;
  paymentStatus: "Paid" | "Pending" | "Unpaid";
  totalAmount: number;
  paymentMethod: "Credit Card" | "PayPal" | "Bank Transfer";
};

const invoices: Invoice[] = [
  {
    invoice: "INV001",
    paymentStatus: "Paid",
    totalAmount: 250,
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV002",
    paymentStatus: "Pending",
    totalAmount: 150,
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV003",
    paymentStatus: "Unpaid",
    totalAmount: 350,
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV004",
    paymentStatus: "Paid",
    totalAmount: 450,
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV005",
    paymentStatus: "Paid",
    totalAmount: 550,
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV006",
    paymentStatus: "Pending",
    totalAmount: 200,
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV007",
    paymentStatus: "Unpaid",
    totalAmount: 300,
    paymentMethod: "Credit Card",
  },
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// Columns listed here get a dropdown filter; the rest get a text input.
const filterOptions: Record<string, string[]> = {
  paymentStatus: ["Paid", "Pending", "Unpaid"],
  paymentMethod: ["Credit Card", "PayPal", "Bank Transfer"],
};

const features = tableFeatures({
  columnFilteringFeature,
  columnSizingFeature,
  columnResizingFeature,
  rowSelectionFeature,
  filteredRowModel: createFilteredRowModel(),
});

const helper = createColumnHelper<typeof features, Invoice>();

const columns = helper.columns([
  helper.display({
    id: "select",
    size: 48,
    enableResizing: false,
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all rows"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onChange={table.getToggleAllPageRowsSelectedHandler()}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label={`Select ${row.original.invoice}`}
        checked={row.getIsSelected()}
        onChange={row.getToggleSelectedHandler()}
      />
    ),
  }),
  helper.accessor("invoice", {
    header: "Invoice",
    filterFn: filterFn_includesString,
    cell: (info) => <span className="font-medium">{info.getValue()}</span>,
  }),
  helper.accessor("paymentStatus", {
    header: "Status",
    filterFn: filterFn_equalsString,
  }),
  helper.accessor("paymentMethod", {
    header: "Method",
    filterFn: filterFn_equalsString,
  }),
  helper.accessor((row) => currency.format(row.totalAmount), {
    id: "totalAmount",
    header: "Amount",
    filterFn: filterFn_includesString,
  }),
]);

function Checkbox({
  indeterminate = false,
  ...props
}: React.ComponentProps<"input"> & { indeterminate?: boolean }) {
  return (
    <input
      type="checkbox"
      className="size-4 cursor-pointer align-middle accent-primary"
      ref={(element) => {
        if (element) element.indeterminate = indeterminate;
      }}
      {...props}
    />
  );
}

export function TableDemo() {
  const [showFilters, setShowFilters] = useState(false);
  const table = useTable({
    features,
    columns,
    data: invoices,
    getRowId: (row) => row.invoice,
    columnResizeMode: "onChange",
    defaultColumn: { size: 170, minSize: 100, maxSize: 500 },
  });

  const rows = table.getRowModel().rows;
  const total = rows.reduce((sum, row) => sum + row.original.totalAmount, 0);
  const selectedCount = Object.keys(table.state.rowSelection).length;
  const filterCount = table.state.columnFilters.length;

  return (
    <div className="mx-auto w-fit max-w-full">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm text-muted-foreground">
          {selectedCount} of {invoices.length} row(s) selected
        </span>
        <div className="flex gap-2">
          {filterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => table.resetColumnFilters()}
            >
              Clear filters
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            aria-expanded={showFilters}
            onClick={() => setShowFilters((show) => !show)}
          >
            <FilterIcon size={"18px"} data-icon="inline-start" />
            Filter{filterCount > 0 && ` (${filterCount})`}
          </Button>
        </div>
      </div>

      <Table className="table-fixed" style={{ width: "100%" }}>
        {/* <TableCaption>A list of your recent invoices.</TableCaption> */}
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className="relative"
                  style={{ width: header.getSize() }}
                >
                  <table.FlexRender header={header} />
                  {header.column.getCanResize() && (
                    <div
                      aria-hidden
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      onDoubleClick={() => header.column.resetSize()}
                      className={`absolute top-0 right-0 h-full cursor-col-resize touch-none select-none hover:bg-ring ${
                        header.column.getIsResizing()
                          ? "br-resize-active"
                          : "br-resize"
                      }`}
                    />
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
          {showFilters && (
            <TableRow>
              {table.getAllLeafColumns().map((column) => (
                <TableHead key={column.id} className="py-2">
                  {column.getCanFilter() &&
                    (filterOptions[column.id] ? (
                      <div className="select-wrap">
                        <select
                          aria-label={`Filter ${column.id}`}

                          value={(column.getFilterValue() as string) ?? ""}
                          onChange={(e) =>
                            column.setFilterValue(e.target.value)
                          }
                        >
                          <option value="">All</option>
                          {filterOptions[column.id].map((option) => (
                            <option key={option}>{option}</option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <input
                        aria-label={`Filter ${column.id}`}
                        placeholder="Search..."
                        className="h-8 w-full rounded-md border bg-background px-2 text-sm font-normal"
                        value={(column.getFilterValue() as string) ?? ""}
                        onChange={(e) => column.setFilterValue(e.target.value)}
                      />
                    ))}
                </TableHead>
              ))}
            </TableRow>
          )}
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={table.getAllLeafColumns().length}
                className="h-24 text-center text-muted-foreground"
              >
                No matching invoices.
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
              >
                {row.getAllCells().map((cell) => (
                  <TableCell key={cell.id} className="truncate">
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={table.getAllLeafColumns().length - 1}>
              Total
            </TableCell>
            <TableCell className="truncate">{currency.format(total)}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}
