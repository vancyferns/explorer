export interface ContentstackConfig {
  apiKey: string
  stackUid: string
  environment: string
  region?: string
}

export interface ContentType {
  uid: string
  title: string
  description?: string
  schema: any[]
}

export interface Entry {
  uid: string
  title: string
  url?: string
  created_at: string
  updated_at: string
  [key: string]: any
}

export interface FindReplaceOperation {
  contentType: string
  entryUid: string
  findText: string
  replaceText: string
  linkUrl?: string
  caseSensitive?: boolean
  wholeWord?: boolean
}

export interface OperationResult {
  success: boolean
  entriesUpdated: number
  replacementsMade: number
  linksUpdated: number
  errors?: string[]
}

class ContentstackClient {
  private config: ContentstackConfig
  private baseUrl: string

  constructor(config: ContentstackConfig) {
    this.config = config
    this.baseUrl = config.region === "eu" ? "https://eu-api.contentstack.io/v3" : "https://api.contentstack.io/v3"
  }

  private async makeRequest(endpoint: string, options: RequestInit = {}) {
    const url = `${this.baseUrl}${endpoint}`
    const headers = {
      api_key: this.config.apiKey,
      "Content-Type": "application/json",
      ...options.headers,
    }

    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      throw new Error(`Contentstack API error: ${response.status} ${response.statusText}`)
    }

    return response.json()
  }

  async getContentTypes(): Promise<ContentType[]> {
    try {
      const response = await this.makeRequest("/content_types")
      return response.content_types || []
    } catch (error) {
      console.error("Error fetching content types:", error)
      return []
    }
  }

  async getEntries(contentTypeUid: string, limit = 100): Promise<Entry[]> {
    try {
      const response = await this.makeRequest(
        `/content_types/${contentTypeUid}/entries?environment=${this.config.environment}&limit=${limit}`,
      )
      return response.entries || []
    } catch (error) {
      console.error("Error fetching entries:", error)
      return []
    }
  }

  async getEntry(contentTypeUid: string, entryUid: string): Promise<Entry | null> {
    try {
      const response = await this.makeRequest(
        `/content_types/${contentTypeUid}/entries/${entryUid}?environment=${this.config.environment}`,
      )
      return response.entry || null
    } catch (error) {
      console.error("Error fetching entry:", error)
      return null
    }
  }

  async updateEntry(contentTypeUid: string, entryUid: string, data: any): Promise<Entry | null> {
    try {
      const response = await this.makeRequest(`/content_types/${contentTypeUid}/entries/${entryUid}`, {
        method: "PUT",
        body: JSON.stringify({ entry: data }),
      })
      return response.entry || null
    } catch (error) {
      console.error("Error updating entry:", error)
      return null
    }
  }

  // Smart find and replace with link update support
  async performFindReplace(operation: FindReplaceOperation): Promise<OperationResult> {
    try {
      const entry = await this.getEntry(operation.contentType, operation.entryUid)
      if (!entry) {
        return {
          success: false,
          entriesUpdated: 0,
          replacementsMade: 0,
          linksUpdated: 0,
          errors: ["Entry not found"],
        }
      }

      let replacementsMade = 0
      let linksUpdated = 0
      const updatedEntry = { ...entry }

      // Recursively process all text fields in the entry
      const processField = (obj: any, key: string, value: any): any => {
        if (typeof value === "string") {
          const regex = operation.caseSensitive
            ? new RegExp(operation.wholeWord ? `\\b${operation.findText}\\b` : operation.findText, "g")
            : new RegExp(operation.wholeWord ? `\\b${operation.findText}\\b` : operation.findText, "gi")

          const matches = value.match(regex)
          if (matches) {
            replacementsMade += matches.length
            let newValue = value.replace(regex, operation.replaceText)

            // Check for links and update URLs if specified
            if (operation.linkUrl && value.includes("href=")) {
              const linkRegex = /href=["']([^"']*)['"]/g
              const linkMatches = [...value.matchAll(linkRegex)]

              for (const match of linkMatches) {
                if (match[1].includes(operation.findText)) {
                  newValue = newValue.replace(match[1], operation.linkUrl)
                  linksUpdated++
                }
              }
            }

            return newValue
          }
        } else if (typeof value === "object" && value !== null) {
          const newObj: any = Array.isArray(value) ? [] : {}
          for (const [subKey, subValue] of Object.entries(value)) {
            newObj[subKey] = processField(value, subKey, subValue)
          }
          return newObj
        }
        return value
      }

      // Process all fields except system fields
      const systemFields = ["uid", "created_at", "updated_at", "created_by", "updated_by", "ACL", "_version"]
      for (const [key, value] of Object.entries(entry)) {
        if (!systemFields.includes(key)) {
          updatedEntry[key] = processField(entry, key, value)
        }
      }

      // Update the entry if changes were made
      if (replacementsMade > 0) {
        const result = await this.updateEntry(operation.contentType, operation.entryUid, updatedEntry)
        if (result) {
          return {
            success: true,
            entriesUpdated: 1,
            replacementsMade,
            linksUpdated,
          }
        } else {
          return {
            success: false,
            entriesUpdated: 0,
            replacementsMade: 0,
            linksUpdated: 0,
            errors: ["Failed to update entry"],
          }
        }
      }

      return {
        success: true,
        entriesUpdated: 0,
        replacementsMade: 0,
        linksUpdated: 0,
      }
    } catch (error) {
      return {
        success: false,
        entriesUpdated: 0,
        replacementsMade: 0,
        linksUpdated: 0,
        errors: [error instanceof Error ? error.message : "Unknown error"],
      }
    }
  }
}

// Singleton instance
let clientInstance: ContentstackClient | null = null

export function getContentstackClient(config?: ContentstackConfig): ContentstackClient {
  if (!clientInstance && config) {
    clientInstance = new ContentstackClient(config)
  }
  if (!clientInstance) {
    throw new Error("Contentstack client not initialized. Please provide configuration.")
  }
  return clientInstance
}

// Mock data for development/demo purposes
export const mockContentTypes: ContentType[] = [
  {
    uid: "blog_posts",
    title: "Blog Posts",
    description: "Blog post content type",
    schema: [],
  },
  {
    uid: "product_pages",
    title: "Product Pages",
    description: "Product page content type",
    schema: [],
  },
  {
    uid: "author_details",
    title: "Author Details",
    description: "Author profile content type",
    schema: [],
  },
  {
    uid: "landing_pages",
    title: "Landing Pages",
    description: "Landing page content type",
    schema: [],
  },
  {
    uid: "case_studies",
    title: "Case Studies",
    description: "Case study content type",
    schema: [],
  },
]

export const mockEntries: Record<string, Entry[]> = {
  blog_posts: [
    {
      uid: "getting-started-guide",
      title: "Getting Started Guide",
      url: "/blog/getting-started",
      created_at: "2024-01-15T10:00:00Z",
      updated_at: "2024-01-20T14:30:00Z",
    },
    {
      uid: "advanced-features",
      title: "Advanced Features",
      url: "/blog/advanced-features",
      created_at: "2024-01-10T09:00:00Z",
      updated_at: "2024-01-18T16:45:00Z",
    },
    {
      uid: "best-practices",
      title: "Best Practices",
      url: "/blog/best-practices",
      created_at: "2024-01-05T11:00:00Z",
      updated_at: "2024-01-15T13:20:00Z",
    },
  ],
  product_pages: [
    {
      uid: "premium-plan",
      title: "Premium Plan",
      url: "/products/premium",
      created_at: "2024-01-12T08:00:00Z",
      updated_at: "2024-01-22T10:15:00Z",
    },
    {
      uid: "enterprise-solution",
      title: "Enterprise Solution",
      url: "/products/enterprise",
      created_at: "2024-01-08T07:30:00Z",
      updated_at: "2024-01-19T15:00:00Z",
    },
  ],
  author_details: [
    {
      uid: "john-smith",
      title: "John Smith",
      url: "/authors/john-smith",
      created_at: "2024-01-01T12:00:00Z",
      updated_at: "2024-01-10T09:30:00Z",
    },
    {
      uid: "sarah-johnson",
      title: "Sarah Johnson",
      url: "/authors/sarah-johnson",
      created_at: "2024-01-02T14:00:00Z",
      updated_at: "2024-01-12T11:45:00Z",
    },
  ],
}
