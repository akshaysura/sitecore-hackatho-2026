"use client";

import { useEffect, useState } from "react";
import { Countdown } from "@/components/design-system";

type HeroCountdownProps = {
  /** The current edition's startsAt (ISO 8601), or null when the source does
   *  not state it. */
  startsAt: string | null;
};

// The kickoff countdown only makes sense while kickoff is still ahead. It reads
// startsAt from the current year's data through the same typed lib the shell
// uses. It degrades to nothing, never to zeros or negatives, when the date is
// absent or already past. Whether the date is past is decided in the browser at
// view time, not at build, so a static export stays correct after kickoff.
export function HeroCountdown({ startsAt }: HeroCountdownProps) {
  const [isUpcoming, setIsUpcoming] = useState(false);

  useEffect(() => {
    if (!startsAt) return;
    const starts = new Date(startsAt).getTime();
    setIsUpcoming(Number.isFinite(starts) && starts > Date.now());
  }, [startsAt]);

  if (!startsAt || !isUpcoming) return null;

  return <Countdown deadline={startsAt} label="Kickoff in" dark />;
}
