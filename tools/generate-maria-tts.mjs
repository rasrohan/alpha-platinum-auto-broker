import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const siteRoot = join(__dirname, "..");
const manifestPath = join(siteRoot, "assets", "audio", "maria-voice-manifest.json");
const outputDir = join(siteRoot, "maria-voice-review");
const model = "gpt-realtime-2.1-mini";
const sampleRate = 24000;

async function loadLocalEnv() {
  const envPath = join(siteRoot, ".env");
  try {
    const envText = await readFile(envPath, "utf8");
    for (const line of envText.split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+?)\s*$/);
      if (!match) continue;
      const [, key, rawValue] = match;
      if (process.env[key]) continue;
      process.env[key] = rawValue.replace(/^["']|["']$/g, "");
    }
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

await loadLocalEnv();

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  console.error("OPENAI_API_KEY is required. Keep it local; never paste it into the public site.");
  console.error("Create a local .env from .env.example, then run this script again with Node.js 24 or newer.");
  process.exit(1);
}

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const clipId = process.argv[2];
const clips = clipId ? manifest.clips.filter((clip) => clip.id === clipId) : manifest.clips;
if (!clips.length) throw new Error(`Unknown Maria clip: ${clipId}`);

function generatePcm(clip) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(`wss://api.openai.com/v1/realtime?model=${model}`, {
      headers: { Authorization: `Bearer ${apiKey}` }
    });
    const chunks = [];
    const timer = setTimeout(() => finish(new Error(`Generation timed out for ${clip.id}`)), 60000);

    function finish(error) {
      clearTimeout(timer);
      socket.close();
      if (error) {
        reject(error);
        return;
      }
      resolve(Buffer.concat(chunks));
    }

    socket.addEventListener("message", ({ data }) => {
      const event = JSON.parse(data);
      switch (event.type) {
        case "session.created":
          socket.send(JSON.stringify({
            type: "session.update",
            session: {
              type: "realtime",
              audio: {
                output: {
                  format: { type: "audio/pcm", rate: sampleRate },
                  voice: manifest.recommendedVoice
                }
              }
            }
          }));
          break;
        case "session.updated":
          socket.send(JSON.stringify({
            type: "response.create",
            response: {
              conversation: "none",
              output_modalities: ["audio"],
              instructions: `${clip.instructions} Read the following script verbatim and output only the spoken script: ${JSON.stringify(clip.text)}`
            }
          }));
          break;
        case "response.output_audio.delta":
          chunks.push(Buffer.from(event.delta, "base64"));
          break;
        case "response.done":
          finish(event.response.status === "completed" && chunks.length > 0
            ? null
            : new Error(`No complete audio response for ${clip.id} (${event.response.status})`));
          break;
        case "error":
          finish(new Error(`Realtime API error for ${clip.id}: ${event.error.message}`));
          break;
      }
    });
    socket.addEventListener("error", () => finish(new Error(`Realtime connection failed for ${clip.id}. Check project access and connectivity.`)));
    socket.addEventListener("close", () => {
      clearTimeout(timer);
      reject(new Error(`Realtime connection closed before audio completed for ${clip.id}`));
    });
  });
}

function encodeWav(pcm) {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVEfmt ", 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

await mkdir(outputDir, { recursive: true });
for (const clip of clips) {
  const wav = encodeWav(await generatePcm(clip));
  const file = clip.file.replace(/\.mp3$/, ".wav");
  await writeFile(join(outputDir, file), wav);
  console.log(`Generated review clip: maria-voice-review/${file}`);
}
