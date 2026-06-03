import { generateText } from 'ai'

export const maxDuration = 30

export async function POST(req: Request) {
  const { text, style }: {
    text: string
    style: 'professional' | 'casual' | 'funny' | 'dramatic'
  } = await req.json()

  const stylePrompts = {
    professional: 'بأسلوب احترافي ورسمي',
    casual: 'بأسلوب عفوي وودي',
    funny: 'بأسلوب مضحك ومرح',
    dramatic: 'بأسلوب درامي ومؤثر',
  }

  try {
    const result = await generateText({
      model: 'openai/gpt-5-mini',
      prompt: `أعد صياغة النص التالي ${stylePrompts[style] || stylePrompts.casual}. اجعله مناسباً للبث المباشر ومختصراً:

"${text}"

أعد فقط النص المعاد صياغته، بدون أي شرح إضافي.`,
    })

    return Response.json({
      success: true,
      originalText: text,
      rewrittenText: result.text.trim().replace(/^["']|["']$/g, ''),
      style,
    })
  } catch (error) {
    console.error('Rewrite error:', error)
    return Response.json(
      { success: false, error: 'Rewrite failed' },
      { status: 500 }
    )
  }
}
