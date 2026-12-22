import { useEffect, useState } from 'react';

const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;

/** Ưu tiên giọng nghe tự nhiên (Edge "Natural", Chrome "Google"). */
const MALE = /ichiro|keita|daichi|naoki|otoya|hattori/i;

function jaVoice(male = false) {
  const ja = synth?.getVoices().filter(v => v.lang.replace('_', '-').startsWith('ja')) ?? [];
  const same = ja.filter(v => MALE.test(v.name) === male);
  const all = same.length ? same : ja;
  return all.find(v => /natural/i.test(v.name)) ?? all.find(v => /google/i.test(v.name)) ?? all[0];
}

/** Danh sách giọng được nạp trễ, nên phải nghe voiceschanged. */
export function useHasJaVoice() {
  const [has, setHas] = useState(() => !!jaVoice());
  useEffect(() => {
    const f = () => setHas(!!jaVoice());
    f();
    synth?.addEventListener?.('voiceschanged', f);
    return () => synth?.removeEventListener?.('voiceschanged', f);
  }, []);
  return has;
}

let token = 0;

/** onFail chạy khi máy không phát được tiếng (lỗi giọng, mất mạng, quá 5 giây chưa phát). */
export function speak(text: string, how: { male: boolean; rate: number }, on: { talking: (b: boolean) => void; fail: () => void }) {
  const voice = jaVoice(how.male);
  if (!synth || !voice) return;
  const id = ++token;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = 'ja-JP';
  u.rate = how.rate;
  const fail = () => { if (id === token) { token++; synth.cancel(); on.talking(false); on.fail(); } };
  const timer = setTimeout(fail, 5000);
  u.onstart = () => { clearTimeout(timer); if (id === token) on.talking(true); };
  u.onend = () => { clearTimeout(timer); if (id === token) on.talking(false); };
  u.onerror = fail;
  synth.speak(u);
}

export function hush() {
  token++;
  synth?.cancel();
}
