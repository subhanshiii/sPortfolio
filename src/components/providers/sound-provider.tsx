"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type SoundContextValue = {
  enabled: boolean;
  toggleSound: () => void;
  playHover: () => void;
  playClick: () => void;
  setScrollIntensity: (value: number) => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);

type AudioRefs = {
  context: AudioContext | null;
  ambient: GainNode | null;
  shimmer: GainNode | null;
  shimmerOscillator: OscillatorNode | null;
  droneOscillator: OscillatorNode | null;
};

function useAudioEngine(enabled: boolean) {
  const audioRef = useRef<AudioRefs>({
    context: null,
    ambient: null,
    shimmer: null,
    shimmerOscillator: null,
    droneOscillator: null,
  });

  const ensureContext = useCallback(async () => {
    if (typeof window === "undefined") {
      return null;
    }

    if (!audioRef.current.context) {
      const context = new window.AudioContext();
      const master = context.createGain();
      const shimmer = context.createGain();
      const shimmerOscillator = context.createOscillator();
      const droneOscillator = context.createOscillator();
      const shimmerFilter = context.createBiquadFilter();
      const droneFilter = context.createBiquadFilter();

      master.gain.value = 0;
      shimmer.gain.value = 0;

      shimmerFilter.type = "highpass";
      shimmerFilter.frequency.value = 800;
      droneFilter.type = "lowpass";
      droneFilter.frequency.value = 180;

      shimmerOscillator.type = "triangle";
      shimmerOscillator.frequency.value = 260;
      droneOscillator.type = "sine";
      droneOscillator.frequency.value = 58;

      shimmerOscillator.connect(shimmerFilter);
      shimmerFilter.connect(shimmer);
      droneOscillator.connect(droneFilter);
      droneFilter.connect(master);

      shimmer.connect(master);
      master.connect(context.destination);

      shimmerOscillator.start();
      droneOscillator.start();

      audioRef.current = {
        context,
        ambient: master,
        shimmer,
        shimmerOscillator,
        droneOscillator,
      };
    }

    if (audioRef.current.context?.state === "suspended") {
      await audioRef.current.context.resume();
    }

    return audioRef.current.context;
  }, []);

  useEffect(() => {
    void ensureContext().then(() => {
      const context = audioRef.current.context;
      const master = audioRef.current.ambient;
      if (!context || !master) {
        return;
      }

      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.linearRampToValueAtTime(enabled ? 0.05 : 0, context.currentTime + 0.6);
    });
  }, [enabled, ensureContext]);

  const blip = useCallback(
    async ({ frequency, duration, volume }: { frequency: number; duration: number; volume: number }) => {
      const context = await ensureContext();
      if (!context || !enabled) {
        return;
      }

      const gain = context.createGain();
      const oscillator = context.createOscillator();
      oscillator.type = "triangle";
      oscillator.frequency.value = frequency;
      gain.gain.value = 0;
      oscillator.connect(gain);
      gain.connect(context.destination);

      const now = context.currentTime;
      gain.gain.linearRampToValueAtTime(volume, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      oscillator.start(now);
      oscillator.stop(now + duration + 0.02);
    },
    [enabled, ensureContext],
  );

  const playHover = useCallback(() => {
    void blip({ frequency: 420, duration: 0.16, volume: 0.015 });
  }, [blip]);

  const playClick = useCallback(() => {
    void blip({ frequency: 240, duration: 0.22, volume: 0.03 });
  }, [blip]);

  const setScrollIntensity = useCallback(
    (value: number) => {
      const context = audioRef.current.context;
      const shimmer = audioRef.current.shimmer;
      const oscillator = audioRef.current.shimmerOscillator;
      if (!enabled || !context || !shimmer || !oscillator) {
        return;
      }

      const amount = Math.min(Math.max(value, 0), 1);
      shimmer.gain.cancelScheduledValues(context.currentTime);
      shimmer.gain.linearRampToValueAtTime(amount * 0.012, context.currentTime + 0.08);
      oscillator.frequency.linearRampToValueAtTime(220 + amount * 260, context.currentTime + 0.08);
    },
    [enabled],
  );

  return { playHover, playClick, setScrollIntensity };
}

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const { playHover, playClick, setScrollIntensity } = useAudioEngine(enabled);

  const value = useMemo(
    () => ({
      enabled,
      toggleSound: () => setEnabled((current) => !current),
      playHover,
      playClick,
      setScrollIntensity,
    }),
    [enabled, playHover, playClick, setScrollIntensity],
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSound must be used inside SoundProvider");
  }
  return context;
}
