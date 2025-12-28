import { useEffect, useState } from "react";

export function AudioGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        setUnlocked(true);
        window.removeEventListener("keydown", onKeyDown);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!unlocked) {
    return (
      <div className="gate">
        <div className="gate-text">
          Нажмите <b>Enter</b>, чтобы включить звук 🔊
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
