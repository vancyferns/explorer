import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Search, Home, Settings, HelpCircle, Activity, Save, Key, Bell, Shield } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-6">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                  <Search className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">Smart Find & Replace</span>
              </Link>
              <div className="hidden md:flex items-center space-x-4">
                <Link href="/" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground">
                  <Home className="w-4 h-4" />
                  <span>Home</span>
                </Link>
                <Link
                  href="/dashboard"
                  className="flex items-center space-x-2 text-muted-foreground hover:text-foreground"
                >
                  <Activity className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
                <Link href="/settings" className="flex items-center space-x-2 text-foreground">
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/help">
                <Button variant="ghost" size="sm">
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Help
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Settings</h1>
            <p className="text-muted-foreground mt-2">
              Configure your Smart Find & Replace preferences and integrations.
            </p>
          </div>

          {/* Contentstack Integration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Key className="w-5 h-5" />
                <span>Contentstack Integration</span>
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Connect your Contentstack space to enable content operations.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="api-key">API Key</Label>
                  <Input
                    id="api-key"
                    type="password"
                    placeholder="Enter your Contentstack API key"
                    defaultValue="cs_••••••••••••••••"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stack-uid">Stack UID</Label>
                  <Input id="stack-uid" placeholder="Enter your Stack UID" defaultValue="blt••••••••••••••••" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="environment">Environment</Label>
                <Input id="environment" placeholder="e.g., production, development" defaultValue="production" />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-green-500/10 text-green-500 border-green-500/20">
                    Connected
                  </Badge>
                  <span className="text-sm text-muted-foreground">Last synced 2 minutes ago</span>
                </div>
                <Button>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Preferences</span>
              </CardTitle>
              <p className="text-sm text-muted-foreground">Customize your Smart Find & Replace experience.</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Auto-save drafts</Label>
                  <p className="text-sm text-muted-foreground">Automatically save your find & replace configurations</p>
                </div>
                <Switch defaultChecked />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Confirm before bulk operations</Label>
                  <p className="text-sm text-muted-foreground">
                    Show confirmation dialog for operations affecting 10+ entries
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Case-sensitive matching</Label>
                  <p className="text-sm text-muted-foreground">Enable case-sensitive text matching by default</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="w-5 h-5" />
                <span>Notifications</span>
              </CardTitle>
              <p className="text-sm text-muted-foreground">Configure when and how you receive notifications.</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Operation completion</Label>
                  <p className="text-sm text-muted-foreground">Notify when find & replace operations complete</p>
                </div>
                <Switch defaultChecked />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Error alerts</Label>
                  <p className="text-sm text-muted-foreground">Receive alerts when operations encounter errors</p>
                </div>
                <Switch defaultChecked />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Weekly summary</Label>
                  <p className="text-sm text-muted-foreground">Get a weekly summary of your activity</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Security */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>Security</span>
              </CardTitle>
              <p className="text-sm text-muted-foreground">Manage your account security and access.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>API Key Rotation</Label>
                  <p className="text-sm text-muted-foreground">Last rotated 30 days ago</p>
                </div>
                <Button variant="outline">Rotate Key</Button>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <Label>Activity Log</Label>
                  <p className="text-sm text-muted-foreground">View your recent activity and operations</p>
                </div>
                <Button variant="outline">View Log</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
