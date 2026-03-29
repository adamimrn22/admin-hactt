"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { User } from "@/features/users/userType"
import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { DataTable } from "@/features/users/data-table"
import { columns } from "@/features/users/table-column"
import { IconFileSpreadsheet, IconPlus } from "@tabler/icons-react"

// Mock Data
const users: User[] = [
  {
    id: "1",
    fullName: "Adam Imran",
    email: "adam@example.com",
    role: "Admin",
    createdAt: "2026-03-01",
    termsAcceptedAt: "2026-03-01",
    enabled: true,
  },
  {
    id: "2",
    fullName: "Sarah Tan",
    email: "sarah@example.com",
    role: "Member",
    createdAt: "2026-02-22",
    termsAcceptedAt: "2026-02-22",
    enabled: false,
  },
]

export const Route = createFileRoute("/_layout/users/")({
  component: UsersPage,
})

function UsersPage() {
  const [userToEdit, setUserToEdit] = useState<User | null>(null)
  const [userToDelete, setUserToDelete] = useState<User | null>(null)

  return (
    <div className="flex h-full flex-col bg-background">
      {/* HEADER */}
      <div className="flex items-center justify-between border-b border-border px-6 py-5">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Users</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage users across organizations
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2 rounded-none shadow-none">
            <IconFileSpreadsheet size={16} />
            Bulk Import
          </Button>

          {/* ADD USER */}
          <Dialog>
            <DialogTrigger
              render={
                <Button className="gap-2 rounded-none shadow-none">
                  <IconPlus size={16} />
                  Add User
                </Button>
              }
            />

            <DialogContent className="max-w-md rounded-none border-border">
              <DialogHeader>
                <DialogTitle>Add User</DialogTitle>
              </DialogHeader>

              <div className="grid gap-5 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                      First Name
                    </Label>
                    <Input
                      className="w-full rounded-none shadow-none"
                      placeholder="e.g. Adam"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                      Last Name
                    </Label>
                    <Input
                      className="w-full rounded-none shadow-none"
                      placeholder="e.g. Imran"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                    Email Address
                  </Label>
                  <Input
                    className="w-full rounded-none shadow-none"
                    placeholder="adam@example.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                    Role
                  </Label>
                  <Select>
                    <SelectTrigger className="w-full rounded-none shadow-none">
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent className="rounded-none border-border">
                      <SelectItem className="rounded-none" value="admin">
                        Admin
                      </SelectItem>
                      <SelectItem className="rounded-none" value="member">
                        Member
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button className="mt-2 w-full rounded-none shadow-none">
                  Create User
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* TABLE */}
      <div className="flex-1 p-6">
        <DataTable
          columns={columns}
          data={users}
          onEdit={(user: User) => setUserToEdit(user)}
          onDelete={(user: User) => setUserToDelete(user)}
        />
      </div>

      {/* EDIT USER MODAL */}
      <Dialog
        open={!!userToEdit}
        onOpenChange={(open) => !open && setUserToEdit(null)}
      >
        <DialogContent className="max-w-md rounded-none border-border">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
          </DialogHeader>

          <div className="grid gap-5 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                  First Name
                </Label>
                <Input
                  className="w-full rounded-none shadow-none"
                  defaultValue={userToEdit?.fullName.split(" ")[0]}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                  Last Name
                </Label>
                <Input
                  className="w-full rounded-none shadow-none"
                  defaultValue={userToEdit?.fullName.split(" ")[1] || ""}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                Email Address
              </Label>
              <Input
                className="w-full rounded-none shadow-none"
                defaultValue={userToEdit?.email}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                Role
              </Label>
              <Select defaultValue={userToEdit?.role.toLowerCase()}>
                <SelectTrigger className="w-full rounded-none shadow-none">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-none border-border">
                  <SelectItem className="rounded-none" value="admin">
                    Admin
                  </SelectItem>
                  <SelectItem className="rounded-none" value="member">
                    Member
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="mt-2 flex gap-3">
              <Button
                variant="outline"
                className="w-full rounded-none shadow-none"
                onClick={() => setUserToEdit(null)}
              >
                Cancel
              </Button>
              <Button className="w-full rounded-none shadow-none">
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* DELETE ALERT DIALOG */}
      <AlertDialog
        open={!!userToDelete}
        onOpenChange={(open) => !open && setUserToDelete(null)}
      >
        <AlertDialogContent className="rounded-none border-border">
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {userToDelete?.fullName}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently remove this
              user from the organization and clear their data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-none shadow-none">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              className="text-destructive-foreground rounded-none bg-destructive shadow-none hover:bg-destructive/90"
              onClick={() => {
                console.log("Deleting...", userToDelete?.id)
                setUserToDelete(null)
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
