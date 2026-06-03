import { generateText } from 'ai'

export const maxDuration = 30

export async function POST(req: Request) {
  const { topic, type }: {
    topic: string
    type: 'greeting' | 'announcement' | 'question' | 'activity' | 'farewell'
  } = await req.json()

  const typePrompts = {
    greeting: 'رسالة ترحيب حماسية للمشاهدين الجدد',
    announcement: 'إعلان مثير للاهتمام',
    question: 'سؤال تفاعلي لإشراك المشاهدين',
    activity: 'فكرة نشاط أو لعبة للبث',
    farewell: 'رسالة وداع للمشاهدين',
  }

  try {
    const result = await generateText({
      model: 'openai/gpt-5-mini',
      prompt: `اكتب ${typePrompts[type] || 'نص'} للبث المباشر حول الموضوع التالي: "${topic}"

المتطلبات:
- جملة أو جملتين فقط
- باللغة العربية
- أسلوب حماسي ومشجع
- مناسب للبث المباشر

اكتب النص مباشرة بدون مقدمة:`,
    })

    return Response.json({
      success: true,
      topic,
      type,
      content: result.text.trim(),
    })
  } catch (error) {
    console.error('Content generation error:', error)
    return Response.json(
      { success: false, error: 'Content generation failed' },
      { status: 500 }
    )
  }
}
