"use client";

type Props = { state: "idle" | "walk" | "celebrate" | "inspect" };

export default function JourneyAvatar({ state }: Props) {
  return <div className={`journey-avatar journey-avatar-${state}`} aria-hidden="true">
    <svg viewBox="0 0 32 48" role="presentation" shapeRendering="crispEdges">
      <g className="avatar-shadow"><rect x="6" y="45" width="21" height="2" /></g>
      <g className="avatar-body">
        <rect className="avatar-hair" x="9" y="3" width="14" height="4" /><rect className="avatar-hair" x="7" y="7" width="18" height="8" />
        <rect className="avatar-skin" x="10" y="10" width="13" height="10" /><rect className="avatar-hair" x="9" y="9" width="3" height="4" /><rect className="avatar-hair" x="20" y="9" width="4" height="3" />
        <rect className="avatar-ink" x="13" y="13" width="2" height="2" /><rect className="avatar-ink" x="19" y="13" width="2" height="2" /><rect className="avatar-beard" x="14" y="17" width="7" height="2" />
        <rect className="avatar-shirt" x="8" y="20" width="16" height="13" /><rect className="avatar-shirt-light" x="14" y="20" width="2" height="11" />
        <rect className="avatar-skin" x="5" y="22" width="4" height="10" /><rect className="avatar-skin" x="23" y="22" width="4" height="10" />
        <rect className="avatar-jeans" x="10" y="33" width="12" height="10" /><rect className="avatar-jeans-dark" x="16" y="33" width="3" height="10" />
        <rect className="avatar-shoe" x="7" y="42" width="8" height="4" /><rect className="avatar-shoe" x="19" y="42" width="8" height="4" />
      </g>
      {state === "inspect" && <g className="avatar-terminal"><rect x="25" y="27" width="7" height="7" /><rect x="26" y="28" width="5" height="4" /></g>}
      {state === "celebrate" && <g className="avatar-signal"><rect x="3" y="17" width="2" height="2" /><rect x="27" y="17" width="2" height="2" /><rect x="1" y="21" width="2" height="2" /><rect x="29" y="21" width="2" height="2" /></g>}
    </svg>
  </div>;
}
