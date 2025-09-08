import { Button } from "@/shared/ui/button";
import { Mic, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const VoiceIndicator = () => {
  const [volume, setVolume] = useState(0);
  const [micOn, setMicOn] = useState(false);
  const animationRef = useRef<number>(0);
  const streamRef = useRef<MediaStream | null>(null);
  const SILENCE_THRESHOLD = 0.05;

  useEffect(() => {
    let audioContext: AudioContext;
    let analyser: AnalyserNode;
    let dataArray: Uint8Array;

    const initMic = async () => {
      try {
        if (!micOn) return;

        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        audioContext = new AudioContext();
        const source = audioContext.createMediaStreamSource(stream);
        analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);

        dataArray = new Uint8Array(analyser.frequencyBinCount);

        const update = () => {
          analyser.getByteFrequencyData(dataArray);
          const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
          const normalized = avg / 255;

          setVolume(normalized > SILENCE_THRESHOLD ? normalized : 0);

          animationRef.current = requestAnimationFrame(update);
        };

        update();
      } catch (err) {
        console.error("Microphone access denied or not available", err);
      }
    };

    initMic();

    return () => {
      cancelAnimationFrame(animationRef.current!);
      setVolume(0);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      audioContext?.close();
    };
  }, [micOn]);

  const toggleMic = () => setMicOn((prev) => !prev);

  return (
    <div className="relative flex items-center justify-center">
      <Button
        className={`relative z-10 rounded-full p-4 bg-black ${micOn && 'bg-red-500 hover:bg-red-600'}`}
        style={{
          transform: `scale(${micOn ? 1 + volume : 1})`,
          width: "64px",
          height: "64px",
        }}
        onClick={toggleMic}
      >
        {micOn ? <Square/> : <Mic />}
      </Button>
    </div>
  );
};
