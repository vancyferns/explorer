export const routes = {
  home: "/",
  dashboard: "/dashboard",
  settings: "/settings",
  help: "/help",
  api: {
    findReplace: "/api/find-replace",
    contentTypes: "/api/content-types",
    entries: "/api/entries",
  },
} as const

export type Route = (typeof routes)[keyof typeof routes]

// Navigation items for consistent navigation across the app
export const navigationItems = [
  {
    name: "Home",
    href: routes.home,
    icon: "Home",
  },
  {
    name: "Dashboard",
    href: routes.dashboard,
    icon: "Activity",
  },
  {
    name: "Settings",
    href: routes.settings,
    icon: "Settings",
  },
  {
    name: "Help",
    href: routes.help,
    icon: "HelpCircle",
  },
] as const
