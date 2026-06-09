import { useSpeech } from '../../hooks/useSpeech.js';

export default function AudioButton({ text }) {
  const { speak } = useSpeech();

  return (
    <button
      className="audio-btn"
      onClick={() => speak(text)}
      title="Escuchar pronunciación"
    >
      🔊
    </button>
  );
}
