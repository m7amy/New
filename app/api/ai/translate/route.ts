import { generateText } from 'ai'
import { saveTranslation } from '@/lib/db'

export const maxDuration = 30

export async function POST(req: Request) {
  const { text, targetLanguage, streamId }: {
    text: string
    targetLanguage: string
    streamId: string
  } = await req.json()

  // Language names mapping for the prompt
  const languageNames: Record<string, string> = {
    ar: 'Arabic',
    en: 'English',
    fr: 'French',
    es: 'Spanish',
    de: 'German',
    tr: 'Turkish',
    ur: 'Urdu',
    hi: 'Hindi',
    zh: 'Chinese',
    ja: 'Japanese',
    ko: 'Korean',
  }

  const targetLangName = languageNames[targetLanguage] || targetLanguage

  try {
    const result = await generateText({
      model: 'openai/gpt-5-mini',
      prompt: `Translate the following text to ${targetLangName}. Only provide the translation, nothing else:

"${text}"`,
    })

    const translatedText = result.text.trim().replace(/^["']|["']$/g, '')

    // Save to database
    await saveTranslation({
      stream_id: streamId,
      original_text: text,
      original_language: 'auto',
      translated_text: translatedText,
      target_language: targetLanguage,
    })

    return Response.json({
      success: true,
      originalText: text,
      translatedText,
      targetLanguage,
    })
  } catch (error) {
    console.error('Translation error:', error)
    return Response.json(
      { success: false, error: 'Translation failed' },
      { status: 500 }
    )
  }
}
