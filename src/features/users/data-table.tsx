"use client"

import type { ColumnDef, RowData } from "@tanstack/react-table"

import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Button } from "@/components/ui/button"

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

// This fixes the "as any" type errors for table.options.meta
declare module "@tanstack/react-table" {
  interface TableMeta<TData extends RowData> {
    onEdit: (item: TData) => void
    onDelete: (item: TData) => void
  }
}

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  onEdit: (item: TData) => void
  onDelete: (item: TData) => void
}

export function DataTable<TData, TValue>({
  columns,
  data,
  onEdit,
  onDelete,
}: DataTableProps<TData, TValue>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
    meta: {
      onEdit,
      onDelete,
    },
  })

  return (
    <div className="flex flex-col rounded-none border border-border bg-card">
      <div className="relative w-full overflow-auto">
        <Table>
          <TableHeader className="border-b border-border bg-muted/50">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                className="border-0 hover:bg-transparent"
              >
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="h-10 px-4 text-left align-middle text-xs font-semibold tracking-wider text-muted-foreground uppercase"
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <ContextMenu key={row.id}>
                <ContextMenuTrigger
                  render={
                    <TableRow className="border-b border-border transition-colors last:border-0 hover:bg-muted/30" />
                  }
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="px-4 py-2.5 text-left align-middle text-sm"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </ContextMenuTrigger>

                <ContextMenuContent className="w-48 rounded-none border-border">
                  <ContextMenuItem
                    className="cursor-pointer rounded-none"
                    onClick={() => table.options.meta?.onEdit(row.original)}
                  >
                    Edit User
                  </ContextMenuItem>
                  <ContextMenuItem
                    className="cursor-pointer rounded-none text-destructive focus:bg-destructive/10 focus:text-destructive"
                    onClick={() => table.options.meta?.onDelete(row.original)}
                  >
                    Delete User
                  </ContextMenuItem>
                </ContextMenuContent>
              </ContextMenu>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* PAGINATION CONTROLS */}
      <div className="flex items-center justify-between border-t border-border bg-muted/10 px-4 py-3">
        <div className="text-xs font-medium text-muted-foreground">
          Page {table.getState().pagination.pageIndex + 1} of{" "}
          {table.getPageCount() || 1}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="h-8 rounded-none border-border bg-background px-3 text-xs shadow-none"
          >
            Prev
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="h-8 rounded-none border-border bg-background px-3 text-xs shadow-none"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
