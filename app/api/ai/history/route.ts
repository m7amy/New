import { getAIChatHistory, getStreamAnalytics } from '@/lib/db'

export const maxDuration = 30

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const streamId = searchParams.get('streamId')

  if (!streamId) {
    return Response.json(
      { success: false, error: 'Stream ID is required' },
      { status: 400 }
    )
  }

  try {
    const [chatHistory, analytics] = await Promise.all([
      getAIChatHistory(streamId, 20),
      getStreamAnalytics(streamId),
    ])

    return Response.json({
      success: true,
      streamId,
      chatHistory,
      analytics,
    })
  } catch (error) {
    console.error('History fetch error:', error)
    return Response.json(
      { success: false, error: 'Failed to fetch history' },
      { status: 500 }
    )
  }
}
