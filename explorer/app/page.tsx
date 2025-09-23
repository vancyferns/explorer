import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Zap, Shield, Clock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                  <Search className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">Smart Find & Replace</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <Link href="/help">
                <Button variant="ghost">Help</Button>
              </Link>
              <Link href="/dashboard">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6">
            Contentstack Marketplace App
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-balance mb-6">
            The complete solution to <span className="text-primary">bulk update content</span>.
          </h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto">
            Your team&apos;s toolkit to stop manual editing and start innovating. Securely find, replace, and update text and
            links across all your Contentstack entries with intelligent precision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="text-lg px-8 py-6">
                Get Started
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
              View Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="bg-card/50 border-border">
              <CardContent className="p-6">
                <div className="text-3xl font-bold mb-2">95%</div>
                <div className="text-sm text-muted-foreground mb-1">faster</div>
                <div className="text-sm text-muted-foreground">content updates.</div>
                <div className="mt-4 text-xs font-medium">CONTENTSTACK</div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border">
              <CardContent className="p-6">
                <div className="text-3xl font-bold mb-2">1000+</div>
                <div className="text-sm text-muted-foreground mb-1">entries</div>
                <div className="text-sm text-muted-foreground">updated in minutes.</div>
                <div className="mt-4 text-xs font-medium">ENTERPRISE</div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border">
              <CardContent className="p-6">
                <div className="text-3xl font-bold mb-2">Zero</div>
                <div className="text-sm text-muted-foreground mb-1">manual</div>
                <div className="text-sm text-muted-foreground">errors.</div>
                <div className="mt-4 text-xs font-medium">PRECISION</div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border">
              <CardContent className="p-6">
                <div className="text-3xl font-bold mb-2">24/7</div>
                <div className="text-sm text-muted-foreground mb-1">automated</div>
                <div className="text-sm text-muted-foreground">processing.</div>
                <div className="mt-4 text-xs font-medium">RELIABILITY</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="outline" className="mb-4">
                <Zap className="w-3 h-3 mr-1" />
                Collaboration
              </Badge>
              <h2 className="text-4xl font-bold mb-6">Make content updates seamless.</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Tools for your team and stakeholders to bulk update content and iterate faster. Smart Find & Replace
                goes beyond simple text replacement with contextual understanding.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Smart Link Updates</h3>
                    <p className="text-sm text-muted-foreground">
                      Automatically update hyperlink destinations when replacing text
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Bulk Processing</h3>
                    <p className="text-sm text-muted-foreground">
                      Update hundreds of entries across multiple content types simultaneously
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Search className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Contextual Replacement</h3>
                    <p className="text-sm text-muted-foreground">
                      Intelligent text matching that understands context and formatting
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card/30 border border-border rounded-lg p-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium">Content Type: Blog Posts</span>
                </div>
                <div className="bg-background/50 rounded p-3 text-sm">
                  <div className="text-muted-foreground mb-1">Find:</div>
                  <div className="font-mono bg-muted/50 px-2 py-1 rounded">Gemini 2.5 Pro</div>
                </div>
                <div className="bg-background/50 rounded p-3 text-sm">
                  <div className="text-muted-foreground mb-1">Replace with:</div>
                  <div className="font-mono bg-muted/50 px-2 py-1 rounded">Claude Sonnet</div>
                </div>
                <div className="bg-primary/10 border border-primary/20 rounded p-3 text-sm">
                  <div className="text-primary font-medium">✓ 47 entries updated</div>
                  <div className="text-primary/80">✓ 156 text replacements</div>
                  <div className="text-primary/80">✓ 23 links updated</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to transform your content workflow?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of content teams who trust Smart Find & Replace for their bulk content updates.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="text-lg px-8 py-6">
              Start Using Smart Find & Replace
            </Button>
          </Link>
          <p className="text-sm text-muted-foreground mt-4">Free to use • No API keys required • Instant setup</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <Search className="w-3 h-3 text-primary-foreground" />
              </div>
              <span className="font-semibold">Smart Find & Replace</span>
            </div>
            <div className="flex space-x-6 text-sm text-muted-foreground">
              <Link href="/help" className="hover:text-foreground">
                Help
              </Link>
              <Link href="/dashboard" className="hover:text-foreground">
                Dashboard
              </Link>
              <a href="https://contentstack.com" className="hover:text-foreground">
                Contentstack
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
