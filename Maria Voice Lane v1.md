# Maria Voice Lane v1

Purpose: give Maria a consistent, premium voice without relying on browser speech voices.

## Launch Rule

The public GitHub Pages site must not contain an OpenAI API key. Voice files are generated locally or through a secure backend, then approved MP3 clips are uploaded as static assets.

## Approved Clips

- `assets/audio/maria-welcome.mp3`
- `assets/audio/maria-vehicle-selected.mp3`
- `assets/audio/maria-confirm-details.mp3`
- `assets/audio/maria-consent-payment.mp3`
- `assets/audio/maria-handoff-ready.mp3`

The site checks for `maria-welcome.mp3`. If the approved audio is not present yet, Maria stays text-only and the voice button remains hidden.

## Recommended OpenAI TTS Direction

- Provider: OpenAI
- Generator model: `gpt-realtime-2.1-mini` via the Realtime API. See [OpenAI’s speech migration guidance](https://developers.openai.com/api/docs/guides/text-to-speech).
- First voice test: `marin`
- Backup voice test: `cedar`
- Tone: warm, calm, concise, luxury concierge

Run `node tools/generate-maria-tts.mjs welcome` and `node tools/generate-maria-tts.mjs welcome-es` with Node.js 24+ and a project API key in the local `.env`. Review the WAV previews under `maria-voice-review/` for exact wording, voice quality, and pronunciation. Convert approved clips to MP3 and update their asset versions before publishing. The generator leaves the existing approved MP3s and their provenance in the manifest intact.

## Customer Experience

Opening **Chat with Maria** starts a text conversation. Selecting a vehicle from either showroom section plays its approved intro once from the vehicle click. If the browser blocks playback, buyers can continue by text or retry with the audio button. The same button stops or replays the clip.

The public button remains hidden until `assets/audio/maria-welcome.mp3` exists on the deployed site.

## Future Backend Lane

Dynamic voice replies should run through a backend/proxy so secrets stay off GitHub Pages. Static clips are the launch-safe lane.
