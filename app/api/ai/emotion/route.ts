import { generateText, Output } from 'ai'
import { z } from 'zod'
import { saveEmotionDetection } from '@/lib/db'

export const maxDuration = 30

export async function POST(req: Request) {
  const { text, streamId }: {
    text: string
    streamId: string
  } = await req.json()

  try {
    const result = await generateText({
      model: 'openai/gpt-5-mini',
      output: Output.object({
        schema: z.object({
          emotion: z.enum(['happy', 'sad', 'angry', 'surprised', 'neutral', 'excited', 'love']),
          confidence: z.number().min(0).max(1),
          sentiment: z.enum(['positive', 'negative', 'neutral']),
          suggestedResponse: z.string().nullable(),
        }),
      }),
      prompt: `Analyze the emotional tone of this Arabic message from a live stream viewer:

"${text}"

Determine:
1. The primary emotion (happy, sad, angry, surprised, neutral, excited, love)
2. Confidence score (0-1)
3. Overall sentiment (positive, negative, neutral)
4. A brief suggested response in Arabic if appropriate (or null)`,
    })

    const analysis = result.output

    // Save emotion detection to database
    if (analysis) {
      await saveEmotionDetection({
        stream_id: streamId,
        emotion: analysis.emotion,
        confidence: analysis.confidence,
      })
    }

    return Response.json({
      success: true,
      text,
      analysis,
    })
  } catch (error) {
    console.error('Emotion analysis error:', error)
    return Response.json(
      { success: false, error: 'Emotion analysis failed' },
      { status: 500 }
    )
  }
}
