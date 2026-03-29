import * as React from "react"

import { NavAppManagement } from "@/components/nav-app-management"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarRail,
} from "@/components/ui/sidebar"
import {
  IconClipboardList,
  IconHome,
  IconShieldCog,
  IconUser,
} from "@tabler/icons-react"
import { NavMain } from "./nav-main"

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "#",
      icon: <IconHome />,
      isActive: true,
    },
  ],
  appManagement: [
    {
      name: "Users",
      url: "/users",
      icon: <IconUser />,
    },
    {
      name: "Projects",
      url: "#",
      icon: <IconClipboardList />,
    },
    {
      name: "Permissions",
      url: "#",
      icon: <IconShieldCog />,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavAppManagement projects={data.appManagement} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
