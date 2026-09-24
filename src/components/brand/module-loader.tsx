import { HOUSE_ROOF, ROOMS, ROOM_H, ROOM_W } from "./mark";

/*
 * The loader speaks the reveal's language in its "house" state: the roof holds
 * still and the rooms light in turn, root first, clockwise. Keyframes live in
 * globals.css under .ulo-loader; reduced motion shows the rooms lit and still.
 */
export function ModuleLoader({
  size = 32,
  label = "Loading",
  className,
}: {
  size?: number;
  label?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className={`ulo-loader ${className ?? ""}`}
    >
      <polygon points={HOUSE_ROOF} fill="currentColor" />
      {ROOMS.map((room, i) => (
        <rect
          key={room.id}
          x={room.x}
          y={room.y}
          width={ROOM_W}
          height={ROOM_H}
          fill={room.id === "root" ? "var(--color-rust)" : "currentColor"}
          style={{ animationDelay: `${i * 150}ms` }}
        />
      ))}
    </svg>
  );
}
