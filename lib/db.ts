import { neon, NeonQueryFunction } from '@neondatabase/serverless'

// Lazy initialization to avoid build-time errors
let _sql: NeonQueryFunction<false, false> | null = null

function getSQL() {
  if (!_sql) {
    if (!process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL environment variable is not set')
    }
    _sql = neon(process.env.DATABASE_URL)
  }
  return _sql
}

// Types for AI features
export interface AIChat {
  id: string
  stream_id: string
  user_id: string
  user_name: string
  message: string
  response: string
  created_at: Date
}

export interface Translation {
  id: string
  stream_id: string
  original_text: string
  original_language: string
  translated_text: string
  target_language: string
  created_at: Date
}

export interface TTSHistory {
  id: string
  stream_id: string
  text: string
  language: string
  voice_type: string
  created_at: Date
}

export interface EmotionDetection {
  id: string
  stream_id: string
  emotion: string
  confidence: number
  detected_at: Date
}

// Helper functions
export async function saveAIChat(data: Omit<AIChat, 'id' | 'created_at'>) {
  const sql = getSQL()
  const result = await sql`
    INSERT INTO ai_chats (stream_id, user_id, user_name, message, response)
    VALUES (${data.stream_id}, ${data.user_id}, ${data.user_name}, ${data.message}, ${data.response})
    RETURNING *
  `
  return result[0]
}

export async function getAIChatHistory(streamId: string, limit = 50) {
  const sql = getSQL()
  return await sql`
    SELECT * FROM ai_chats 
    WHERE stream_id = ${streamId}
    ORDER BY created_at DESC
    LIMIT ${limit}
  `
}

export async function saveTranslation(data: Omit<Translation, 'id' | 'created_at'>) {
  const sql = getSQL()
  const result = await sql`
    INSERT INTO translations (stream_id, original_text, original_language, translated_text, target_language)
    VALUES (${data.stream_id}, ${data.original_text}, ${data.original_language}, ${data.translated_text}, ${data.target_language})
    RETURNING *
  `
  return result[0]
}

export async function saveTTSHistory(data: Omit<TTSHistory, 'id' | 'created_at'>) {
  const sql = getSQL()
  const result = await sql`
    INSERT INTO tts_history (stream_id, text, language, voice_type)
    VALUES (${data.stream_id}, ${data.text}, ${data.language}, ${data.voice_type})
    RETURNING *
  `
  return result[0]
}

export async function saveEmotionDetection(data: Omit<EmotionDetection, 'id' | 'detected_at'>) {
  const sql = getSQL()
  const result = await sql`
    INSERT INTO emotion_detections (stream_id, emotion, confidence)
    VALUES (${data.stream_id}, ${data.emotion}, ${data.confidence})
    RETURNING *
  `
  return result[0]
}

export async function getStreamAnalytics(streamId: string) {
  const sql = getSQL()
  const [chatCount, translationCount, emotions] = await Promise.all([
    sql`SELECT COUNT(*) as count FROM ai_chats WHERE stream_id = ${streamId}`,
    sql`SELECT COUNT(*) as count FROM translations WHERE stream_id = ${streamId}`,
    sql`
      SELECT emotion, COUNT(*) as count, AVG(confidence) as avg_confidence 
      FROM emotion_detections 
      WHERE stream_id = ${streamId}
      GROUP BY emotion
      ORDER BY count DESC
    `
  ])
  
  return {
    totalChats: Number(chatCount[0]?.count || 0),
    totalTranslations: Number(translationCount[0]?.count || 0),
    emotions
  }
}
