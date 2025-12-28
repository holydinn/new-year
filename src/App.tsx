import "./App.css";
import { Timer } from "./components/Timer.tsx";
import { AudioGate } from "./components/AudioGate.tsx";
import { useRef, useState } from "react";
import { Completed } from "./components/Completed.tsx";

function App() {
  const tickAudio = new Audio("public/images/tick.mp3");

  const [showTimer, setShowTimer] = useState(true);
  const videoStarted = useRef(false);

  return (
    <div className="page-wrapper">
      <AudioGate>
        {showTimer ? (
          <Timer
            onTick={(timeDelta) => {
              const seconds = timeDelta.timeDelta.total;
              console.log(seconds);
              if (seconds <= 60 && seconds > 25) {
                tickAudio.currentTime = 0;
                tickAudio.play().catch(() => {});
              }

              if ((seconds === 25 || seconds === 0) && !videoStarted.current) {
                videoStarted.current = true;
                setShowTimer(false);
              }
            }}
          />
        ) : (
          <Completed />
        )}
      </AudioGate>
    </div>
  );
}

export default App;
