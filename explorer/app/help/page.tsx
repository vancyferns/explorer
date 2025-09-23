import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Search,
  Home,
  Settings,
  HelpCircle,
  Activity,
  BookOpen,
  MessageCircle,
  ExternalLink,
  Zap,
  Shield,
} from "lucide-react"

export default function HelpPage() {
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
                <Link href="/help" className="flex items-center space-x-2 text-foreground">
                  <HelpCircle className="w-4 h-4" />
                  <span>Help</span>
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/settings">
                <Button variant="ghost" size="sm">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Help & Documentation</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to know about using Smart Find & Replace effectively.
            </p>
          </div>

          {/* Quick Start */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-5 h-5" />
                <span>Quick Start Guide</span>
              </CardTitle>
              <p className="text-sm text-muted-foreground">Get up and running with Smart Find & Replace in minutes.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">1</Badge>
                    <h3 className="font-semibold">Connect Contentstack</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Add your API key and Stack UID in Settings to connect your Contentstack space.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">2</Badge>
                    <h3 className="font-semibold">Select Content</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Choose your content type and specific entries you want to update.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">3</Badge>
                    <h3 className="font-semibold">Run Operation</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Define your find & replace text and execute the bulk update.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Search className="w-5 h-5" />
                  <span>Smart Text Replacement</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Our intelligent text replacement goes beyond simple find & replace:
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                    <span>Contextual matching that preserves formatting</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                    <span>Case-sensitive and case-insensitive options</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                    <span>Whole word matching to avoid partial replacements</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                    <span>Preview changes before applying them</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="w-5 h-5" />
                  <span>Smart Link Updates</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">Automatically update hyperlinks when replacing text:</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                    <span>Detect when replaced text is part of a hyperlink</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                    <span>Update link destinations automatically</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                    <span>Preserve link attributes and styling</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                    <span>Validate new URLs before updating</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* API Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="w-5 h-5" />
                <span>Contentstack API Requirements</span>
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Information about the Contentstack API integration and requirements.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Required API Credentials</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">API Key:</span>
                    <span>Your Contentstack Management API key</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Stack UID:</span>
                    <span>Your Contentstack Stack unique identifier</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Environment:</span>
                    <span>Target environment (production, development, etc.)</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <h3 className="font-semibold text-green-700 dark:text-green-400 mb-2">Free to Use</h3>
                <p className="text-sm text-green-600 dark:text-green-300">
                  Smart Find & Replace uses your existing Contentstack API quota. No additional API keys or
                  subscriptions required beyond your Contentstack account.
                </p>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Need help setting up?</h3>
                  <p className="text-sm text-muted-foreground">
                    Check out the Contentstack documentation for API setup
                  </p>
                </div>
                <Button variant="outline">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Docs
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* FAQ */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageCircle className="w-5 h-5" />
                <span>Frequently Asked Questions</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">How many entries can I update at once?</h3>
                <p className="text-sm text-muted-foreground">
                  There&apos;s no hard limit, but we recommend processing in batches of 100-500 entries for optimal
                  performance. Large operations are automatically queued and processed in the background.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold mb-2">Can I undo a find & replace operation?</h3>
                <p className="text-sm text-muted-foreground">
                  Currently, operations cannot be automatically undone. We recommend testing on a development
                  environment first, or creating backups of critical content before bulk operations.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold mb-2">What content fields are supported?</h3>
                <p className="text-sm text-muted-foreground">
                  Smart Find & Replace works with text fields, rich text fields, and markdown fields. It can also update
                  URLs in link fields and reference fields.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold mb-2">Is my data secure?</h3>
                <p className="text-sm text-muted-foreground">
                  Yes. All operations use your Contentstack API credentials directly. We don&apos;t store your content or API
                  keys. All processing happens securely through Contentstack&apos;s official APIs.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Support */}
          <Card>
            <CardHeader>
              <CardTitle>Need More Help?</CardTitle>
              <p className="text-sm text-muted-foreground">Can&apos;t find what you&apos;re looking for? We&apos;re here to help.</p>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="flex-1">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Contact Support
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Documentation
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
