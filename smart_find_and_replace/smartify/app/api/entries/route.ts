import { type NextRequest, NextResponse } from "next/server"
import { mockEntries } from "@/lib/contentstack"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const contentType = searchParams.get("contentType")

    if (!contentType) {
      return NextResponse.json({ success: false, error: "Content type is required" }, { status: 400 })
    }

    // In a real implementation, you would:
    // 1. Get API credentials from headers or session
    // 2. Initialize Contentstack client
    // 3. Fetch real entries for the content type

    // For demo purposes, return mock data
    await new Promise((resolve) => setTimeout(resolve, 300)) // Simulate API delay

    const entries = mockEntries[contentType] || []

    return NextResponse.json({
      success: true,
      entries,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch entries",
      },
      { status: 500 },
    )
  }
}
