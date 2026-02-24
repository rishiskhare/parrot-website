import React, { useState, useRef, useEffect } from "react";

export default function AudioPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const audioRef = useRef<HTMLAudioElement>(null);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const updateProgress = () => {
            setProgress((audio.currentTime / audio.duration) * 100);
        };

        const handleEnded = () => {
            setIsPlaying(false);
            setProgress(0);
        };

        audio.addEventListener("timeupdate", updateProgress);
        audio.addEventListener("ended", handleEnded);

        return () => {
            audio.removeEventListener("timeupdate", updateProgress);
            audio.removeEventListener("ended", handleEnded);
        };
    }, []);

    return (
        <div
            className="flex items-center gap-4 bg-white/50 hover:bg-white/80 transition-all duration-300 border border-handy-text/10 px-4 py-3 rounded-full cursor-pointer shadow-sm hover:shadow active:scale-[0.98] mt-4 w-64 max-w-full"
            onClick={togglePlay}
        >
            <button
                className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-handy-pink text-[#3f6828] shadow-sm transition-transform hover:scale-105"
                aria-label={isPlaying ? "Pause sample" : "Play sample"}
            >
                {isPlaying ? (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <rect x="6" y="4" width="4" height="16" rx="1" />
                        <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                ) : (
                    <svg className="w-5 h-5 fill-current translate-x-[1px]" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                    </svg>
                )}
            </button>

            <div className="flex flex-col flex-1 gap-1">
                <span className="font-semibold text-sm text-handy-text/90">
                    Hear a sample
                </span>
                <div className="h-1.5 w-full bg-black/5 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-handy-pink transition-all duration-100 ease-linear rounded-full"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            <audio
                ref={audioRef}
                src="/HEARME.wav"
                className="hidden"
                preload="auto"
            />
        </div>
    );
}
