import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from 'ai'
import { saveAIChat } from '@/lib/db'

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages, streamId, userId, userName }: { 
    messages: UIMessage[]
    streamId: string
    userId: string
    userName: string
  } = await req.json()

  const lastMessage = messages[messages.length - 1]
  const userMessageText = lastMessage?.parts
    ?.filter((p): p is { type: 'text'; text: string } => p.type === 'text')
    .map((p) => p.text)
    .join('') || ''

  const result = streamText({
    model: 'openai/gpt-5-mini',
    system: `أنت مساعد ذكي في بث مباشر على منصة "كليك" العربية للتواصل الاجتماعي.
مهمتك هي:
- الإجابة على أسئلة المشاهدين بطريقة ودية ومختصرة
- المساعدة في تنشيط البث والتفاعل
- الرد بالعربية دائماً إلا إذا طُلب غير ذلك
- إبقاء الردود قصيرة ومناسبة للبث المباشر (جملة أو جملتين)
- تجنب المواضيع السياسية أو المثيرة للجدل`,
    messages: await convertToModelMessages(messages),
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    originalMessages: messages,
    onFinish: async ({ messages: allMessages, isAborted }) => {
      if (isAborted) return
      
      // Get the AI response from the last message
      const aiMessage = allMessages[allMessages.length - 1]
      const aiResponseText = aiMessage?.parts
        ?.filter((p): p is { type: 'text'; text: string } => p.type === 'text')
        .map((p) => p.text)
        .join('') || ''
      
      // Save to database
      try {
        await saveAIChat({
          stream_id: streamId,
          user_id: userId,
          user_name: userName,
          message: userMessageText,
          response: aiResponseText,
        })
      } catch (error) {
        console.error('Failed to save AI chat:', error)
      }
    },
    consumeSseStream: consumeStream,
  })
}
