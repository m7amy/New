import { sql } from './db'

// Run this script to set up the database schema
// Execute with: npx tsx lib/setup-db.ts

async function setupDatabase() {
  console.log('Setting up Neon database schema for AI features...')
  
  try {
    // Create AI chats table
    await sql`
      CREATE TABLE IF NOT EXISTS ai_chats (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        stream_id VARCHAR(255) NOT NULL,
        user_id VARCHAR(255) NOT NULL,
        user_name VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        response TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `
    console.log('Created ai_chats table')
    
    // Create translations table
    await sql`
      CREATE TABLE IF NOT EXISTS translations (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        stream_id VARCHAR(255) NOT NULL,
        original_text TEXT NOT NULL,
        original_language VARCHAR(10) NOT NULL,
        translated_text TEXT NOT NULL,
        target_language VARCHAR(10) NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `
    console.log('Created translations table')
    
    // Create TTS history table
    await sql`
      CREATE TABLE IF NOT EXISTS tts_history (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        stream_id VARCHAR(255) NOT NULL,
        text TEXT NOT NULL,
        language VARCHAR(10) NOT NULL,
        voice_type VARCHAR(50) NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `
    console.log('Created tts_history table')
    
    // Create emotion detections table
    await sql`
      CREATE TABLE IF NOT EXISTS emotion_detections (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        stream_id VARCHAR(255) NOT NULL,
        emotion VARCHAR(50) NOT NULL,
        confidence DECIMAL(5,4) NOT NULL,
        detected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `
    console.log('Created emotion_detections table')
    
    // Create indexes for better performance
    await sql`CREATE INDEX IF NOT EXISTS idx_ai_chats_stream_id ON ai_chats(stream_id)`
    await sql`CREATE INDEX IF NOT EXISTS idx_translations_stream_id ON translations(stream_id)`
    await sql`CREATE INDEX IF NOT EXISTS idx_tts_history_stream_id ON tts_history(stream_id)`
    await sql`CREATE INDEX IF NOT EXISTS idx_emotion_detections_stream_id ON emotion_detections(stream_id)`
    console.log('Created indexes')
    
    console.log('Database schema setup complete!')
  } catch (error) {
    console.error('Error setting up database:', error)
    throw error
  }
}

// Only run if this file is executed directly
setupDatabase()
