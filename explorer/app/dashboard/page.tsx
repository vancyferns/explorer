"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Search, Home, Settings, HelpCircle, Activity, FileText } from "lucide-react"
import type { ContentType, Entry } from "@/lib/contentstack-client"

export default function DashboardPage() {
  const [contentTypes, setContentTypes] = useState<ContentType[]>([])
  const [entries, setEntries] = useState<Entry[]>([])
  const [contentType, setContentType] = useState("")
  const [entry, setEntry] = useState("")
  const [findText, setFindText] = useState("")
  const [replaceText, setReplaceText] = useState("")
  const [linkUrl, setLinkUrl] = useState("")
  const [status, setStatus] = useState("Ready to run.")
  const [statusType, setStatusType] = useState<"default" | "success" | "error" | "processing">("default")
  const [isProcessing, setIsProcessing] = useState(false)
  const [isLoadingContentTypes, setIsLoadingContentTypes] = useState(true)
  const [isLoadingEntries, setIsLoadingEntries] = useState(false)

  // Load content types on component mount
  useEffect(() => {
    const loadContentTypes = async () => {
      try {
        const response = await fetch("/api/content-types")
        const data = await response.json()
        if (data.success) {
          setContentTypes(data.contentTypes)
        }
      } catch (error) {
        console.error("Failed to load content types:", error)
      } finally {
        setIsLoadingContentTypes(false)
      }
    }

    loadContentTypes()
  }, [])

  // Load entries when content type changes
  useEffect(() => {
    if (contentType) {
      const loadEntries = async () => {
        setIsLoadingEntries(true)
        try {
          const response = await fetch(`/api/entries?contentType=${contentType}`)
          const data = await response.json()
          if (data.success) {
            setEntries(data.entries)
          }
        } catch (error) {
          console.error("Failed to load entries:", error)
        } finally {
          setIsLoadingEntries(false)
        }
      }

      loadEntries()
    } else {
      setEntries([])
    }
  }, [contentType])

  const handleContentTypeChange = (value: string) => {
    setContentType(value)
    setEntry("") // Reset entry when content type changes
  }

  const handleRunFindReplace = async () => {
    if (!contentType || !entry || !findText || !replaceText) {
      setStatus("Please fill in all required fields.")
      setStatusType("error")
      return
    }

    setIsProcessing(true)
    setStatus("Processing your request...")
    setStatusType("processing")

    try {
      const response = await fetch("/api/find-replace", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contentType,
          entryUid: entry,
          findText,
          replaceText,
          linkUrl: linkUrl || undefined,
          caseSensitive: false,
          wholeWord: false,
        }),
      })

      const result = await response.json()

      if (result.success) {
        const message = `Successfully updated ${result.entriesUpdated} entries with ${result.replacementsMade} replacements${result.linksUpdated > 0 ? ` and ${result.linksUpdated} links` : ""}.`
        setStatus(message)
        setStatusType("success")
      } else {
        setStatus(result.error || "Operation failed. Please try again.")
        setStatusType("error")
      }
    } catch {
      setStatus("Network error. Please check your connection and try again.")
      setStatusType("error")
    } finally {
      setIsProcessing(false)
    }
  }

  const getStatusColor = () => {
    switch (statusType) {
      case "success":
        return "text-green-400"
      case "error":
        return "text-red-400"
      case "processing":
        return "text-blue-400"
      default:
        return "text-muted-foreground"
    }
  }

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
                <Link href="/dashboard" className="flex items-center space-x-2 text-foreground">
                  <Activity className="w-4 h-4" />
                  <span>Dashboard</span>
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total Runs</span>
                    <Badge variant="secondary">247</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Entries Updated</span>
                    <Badge variant="secondary">1,432</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Success Rate</span>
                    <Badge variant="secondary">99.8%</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="font-medium">Blog Posts</span>
                    </div>
                    <p className="text-muted-foreground text-xs">Updated 23 entries • 2 min ago</p>
                  </div>
                  <div className="text-sm">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="font-medium">Product Pages</span>
                    </div>
                    <p className="text-muted-foreground text-xs">Updated 8 entries • 1 hour ago</p>
                  </div>
                  <div className="text-sm">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="font-medium">Author Details</span>
                    </div>
                    <p className="text-muted-foreground text-xs">Updated 5 entries • 3 hours ago</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card className="bg-card border-border">
              <CardHeader className="space-y-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-3xl font-bold text-balance">Smart Find & Replace</CardTitle>
                  <Badge variant="outline">
                    <FileText className="w-3 h-3 mr-1" />
                    Contentstack
                  </Badge>
                </div>
                <p className="text-muted-foreground text-balance">
                  Bulk update text and links within your content entries.
                </p>
              </CardHeader>

              <CardContent className="space-y-8">
                {/* Section 1: Select Content */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">1. Select Content</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="content-type">Content Type</Label>
                      <Select
                        value={contentType}
                        onValueChange={handleContentTypeChange}
                        disabled={isLoadingContentTypes}
                      >
                        <SelectTrigger id="content-type">
                          <SelectValue placeholder={isLoadingContentTypes ? "Loading..." : "Select content type"} />
                        </SelectTrigger>
                        <SelectContent>
                          {contentTypes.map((ct) => (
                            <SelectItem key={ct.uid} value={ct.uid}>
                              {ct.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="entry">Entry</Label>
                      <Select value={entry} onValueChange={setEntry} disabled={!contentType || isLoadingEntries}>
                        <SelectTrigger id="entry">
                          <SelectValue
                            placeholder={
                              isLoadingEntries
                                ? "Loading entries..."
                                : contentType
                                  ? "Select an entry"
                                  : "Select a content type first"
                            }
                          />
                        </SelectTrigger>
                        <SelectContent>
                          {entries.map((entry) => (
                            <SelectItem key={entry.uid} value={entry.uid}>
                              {entry.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Section 2: Define Replacements */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">2. Define Replacements</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="find-text">Find this text</Label>
                      <Input
                        id="find-text"
                        placeholder="e.g., Gemini 2.5 Pro"
                        value={findText}
                        onChange={(e) => setFindText(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="replace-text">Replace with this text</Label>
                      <Input
                        id="replace-text"
                        placeholder="e.g., Claude Sonnet"
                        value={replaceText}
                        onChange={(e) => setReplaceText(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Smart Link Update Section */}
                <div className="border border-border rounded-lg p-4 bg-muted/20">
                  <h4 className="font-medium mb-2">Smart Link Update (Optional)</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    If the &apos;Find text&apos; is part of a hyperlink, this will also update the link&apos;s destination URL.
                  </p>

                  <div className="space-y-2">
                    <Label htmlFor="link-url">Update link URL to</Label>
                    <Input
                      id="link-url"
                      placeholder="e.g., https://claude.ai"
                      value={linkUrl}
                      onChange={(e) => setLinkUrl(e.target.value)}
                    />
                  </div>
                </div>

                {/* Action Button */}
                <Button
                  onClick={handleRunFindReplace}
                  disabled={isProcessing}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3"
                  size="lg"
                >
                  {isProcessing ? "Processing..." : "Run Find & Replace"}
                </Button>

                {/* Status */}
                <div className={`text-sm text-center ${getStatusColor()}`}>{status}</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
