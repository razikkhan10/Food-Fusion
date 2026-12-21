/**
 * speech.ts - browser Web Speech API wrapper (no library). Works well on Chrome/Android;
 * Safari/Firefox support is limited, so returns null -> UI must fall back to a search box.
 */
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  start: () => void;
}

export function startVoiceOrder(onText: (text: string) => void): SpeechRecognitionLike | null {
  const w = window as unknown as Record<string, new () => SpeechRecognitionLike>;
  const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  if (!SR) return null;
  const rec = new SR();
  rec.lang = "hi-IN"; // understands Hindi + Hinglish
  rec.interimResults = false;
  rec.onresult = (e) => onText(e.results[0]?.[0]?.transcript ?? "");
  rec.start();
  return rec;
}
