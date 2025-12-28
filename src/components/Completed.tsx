import { useEffect, useRef, useState } from "react";

export function Completed() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const musicRef = useRef<HTMLAudioElement>(null);

  const [stage, setStage] = useState<"video" | "music">("video");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.warn("Autoplay with sound blocked:", err);
      });
    }
  }, []);

  return (
    <div className="completed">
      {stage === "video" ? (
        <video
          ref={videoRef}
          src="public/images/bigben.mp4"
          playsInline
          controls={false}
          onEnded={() => {
            setStage("music");
          }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        <audio ref={musicRef} src="/music.mp3" autoPlay loop />
      )}
    </div>
  );
}
