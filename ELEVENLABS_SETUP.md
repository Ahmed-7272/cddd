# ElevenLabs Voice Integration Setup

## Overview
This project integrates ElevenLabs AI voice synthesis to provide high-quality, natural-sounding speech for the voice-enabled AI agents. The integration uses a server-side API approach to ensure compatibility and security, with intelligent fallback to Web Speech API.

## Features
- **Professional Voice Synthesis**: High-quality AI voices from ElevenLabs
- **Server-Side Processing**: Secure API implementation avoiding browser compatibility issues
- **Intelligent Fallback**: Automatically falls back to Web Speech API if ElevenLabs is unavailable
- **Enhanced User Experience**: More natural and engaging voice interactions
- **Easy Configuration**: Simple environment variable setup

## Voice Assignments
- **Inbound Agent**: Matilda (SAz9YHcvj6GT2YYXdXww) - Middle-aged American female, warm and friendly
- **Outbound Agent**: Rachel (21m00Tcm4TlvDq8ikWAM) - Articulate, calm, and young; professional default
- **Support Agent**: Sarah (bIHbv24MWmeRgasZH58o) - Young American female with soft, news-style tone

## Setup Instructions

### 1. Get ElevenLabs API Key

1. Visit [ElevenLabs](https://elevenlabs.io/app/speech-synthesis)
2. Create an account or sign in
3. Navigate to your profile settings
4. Copy your API key

### 2. Configure Environment Variables

1. Open `.env.local` in your project root
2. Replace `your_elevenlabs_api_key_here` with your actual API key:

```env
NEXT_PUBLIC_ELEVENLABS_API_KEY=sk_your_actual_api_key_here
```

### 3. Restart Development Server

```bash
npm run dev
```

## Usage

1. Navigate to the Services page (`/services`)
2. Click any "Try AI Agent" button
3. The voice modal will open with ElevenLabs integration
4. Speak or type to interact with the AI agent
5. Experience high-quality AI voice responses

## Voice Settings

The integration uses optimized voice settings <mcreference link="https://elevenlabs.io/docs/api-reference/text-to-speech/convert" index="4">4</mcreference>:

- **Model**: `eleven_multilingual_v2`
- **Stability**: 0.5 (balanced)
- **Similarity Boost**: 0.8 (high voice consistency)
- **Style**: 0.2 (natural)
- **Speaker Boost**: Enabled

## Fallback Behavior

If ElevenLabs is not configured or fails:
- The system automatically falls back to browser Web Speech API
- Users can still interact with voice features
- No functionality is lost

## Troubleshooting

### No Voice Output
1. Check API key in `.env.local`
2. Verify internet connection
3. Check browser console for errors
4. Ensure microphone permissions are granted

### Poor Voice Quality
1. Verify you're using ElevenLabs (check console logs)
2. Check your ElevenLabs subscription tier
3. Try refreshing the page

### API Errors
1. Verify API key is correct
2. Check ElevenLabs account status
3. Monitor API usage limits

## Cost Considerations

- ElevenLabs charges per character converted to speech
- Monitor usage in your ElevenLabs dashboard
- Consider implementing usage limits for production
- Free tier includes limited monthly characters

## Technical Details

### Dependencies
- `@elevenlabs/elevenlabs-js`: Official ElevenLabs JavaScript SDK (server-side only)

### Modified Files
- `components/voice-agent-modal.tsx`: Updated with server-side ElevenLabs integration
- `app/api/text-to-speech/route.ts`: New server-side API endpoint for ElevenLabs
- `.env.local`: Added API key configuration

### Voice Processing Flow
1. User speaks → Speech Recognition → Text
2. Text → AI Processing → Response
3. Response → **Server-side ElevenLabs API** → Audio Stream
4. Audio Stream → Client Playback → User hears response

*Fallback: If ElevenLabs fails, system uses Web Speech API*

### API Endpoint
- **POST** `/api/text-to-speech`
- **Body**: `{ text: string, agentType: 'inbound' | 'outbound' | 'support' }`
- **Response**: Audio stream (audio/mpeg)

## Security Notes

- API key is exposed to browser (NEXT_PUBLIC_ prefix)
- Implement rate limiting in production
- Monitor API usage to prevent abuse
- Consider server-side proxy for sensitive applications

## Next Steps

1. Set up your ElevenLabs API key
2. Test the voice agent on the services page
3. Customize voice settings if needed
4. Monitor usage and costs
5. Consider upgrading ElevenLabs plan for production use

Enjoy your enhanced AI voice agent experience! 🎙️✨