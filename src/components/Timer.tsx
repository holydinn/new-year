import FlipClockCountdown, {
  type FlipClockCountdownTimeDeltaFn,
} from "@leenguyen/react-flip-clock-countdown";
import "@leenguyen/react-flip-clock-countdown/dist/index.css";

export function Timer({ onTick }: { onTick: FlipClockCountdownTimeDeltaFn }) {
  return (
    <FlipClockCountdown
      to={new Date("2026-01-01T00:00:00").getTime()}
      // to={new Date("2025-12-29T00:32:00").getTime()}
      onTick={onTick}
      showLabels={false}
      labels={["days", "hours", "minutes", "seconds"]}
      labelStyle={{
        fontSize: 26,
        color: "#701208",
        fontWeight: 700,
        // textTransform: "uppercase",
      }}
      digitBlockStyle={{
        width: 150,
        height: 225,
        fontSize: 112,
        fontWeight: 700,
        color: "#FEFEFC",
        backgroundColor: "#701208",
        borderRadius: 16,
      }}
      separatorStyle={{ color: "#701208", size: 8 }}
      dividerStyle={{ color: "#701208", height: 3 }}
      duration={0.5}
      renderMap={[false, true, true, true]}
    />
  );
}
