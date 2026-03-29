import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { IconDots } from "@tabler/icons-react"
import type { ColumnDef } from "@tanstack/react-table"
import type { User } from "./userType"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export const columns: ColumnDef<User>[] = [
  {
    id: "select",
    header: () => <Checkbox className="rounded-none" />,
    cell: () => <Checkbox className="rounded-none" />,
  },
  {
    id: "no",
    header: "No",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.index + 1}</span>
    ),
  },
  {
    accessorKey: "fullName",
    header: "Full Name",
    cell: ({ row }) => (
      <a href="#" className="font-medium text-primary hover:underline">
        {row.getValue("fullName")}
      </a>
    ),
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => (
      <Badge
        variant="secondary"
        className="rounded-none text-[10px] font-normal tracking-wider uppercase"
      >
        {row.getValue("role")}
      </Badge>
    ),
  },
  {
    accessorKey: "createdAt",
    header: "Created At",
  },
  {
    accessorKey: "termsAcceptedAt",
    header: "Terms Accepted",
  },
  {
    accessorKey: "enabled",
    header: "Status",
    cell: ({ row }) => {
      const enabled = row.getValue("enabled")
      return enabled ? (
        <Badge className="rounded-none border-green-600/20 bg-green-600/10 text-green-700 shadow-none hover:bg-green-600/20">
          Enabled
        </Badge>
      ) : (
        <Badge
          variant="secondary"
          className="rounded-none text-muted-foreground shadow-none"
        >
          Disabled
        </Badge>
      )
    },
  },
  {
    id: "menu",
    cell: ({ row, table }) => (
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-none hover:bg-muted"
              onClick={(e) => e.stopPropagation()} // Prevents row click conflicts
            >
              <IconDots size={16} className="text-muted-foreground" />
              <span className="sr-only">Open menu</span>
            </Button>
          }
        />

        <DropdownMenuContent
          align="end"
          className="w-48 rounded-none border-border"
        >
          <DropdownMenuItem
            className="cursor-pointer rounded-none"
            onClick={(e) => {
              e.stopPropagation()
              table.options.meta?.onEdit(row.original)
            }}
          >
            Edit User
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer rounded-none text-destructive focus:bg-destructive/10 focus:text-destructive"
            onClick={(e) => {
              e.stopPropagation()
              table.options.meta?.onDelete(row.original)
            }}
          >
            Delete User
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
]
