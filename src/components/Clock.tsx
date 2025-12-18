import { DateTime } from "luxon";
import React from "react";
import { useEffect, useState } from "react";

interface ClockType {
    city: string
    timeZone: string
    id: string
}

interface ClockProps {
  clock: ClockType;
  deleteClock: (event: React.MouseEvent<HTMLDivElement>) => void;
}

export default function Clock({ clock, deleteClock }: ClockProps) {
  const { city, timeZone, id } = clock;
  let zoneToString = "";

  if (timeZone[0] === "-" || timeZone[0] === "+") {
    zoneToString = "UTC" + timeZone;
  } else if (timeZone.length === 0) {
    zoneToString = "system";
  } else {
    zoneToString = "UTC+" + timeZone;
  }

  const [now, setNow] = useState(
    DateTime.fromObject({}, { zone: zoneToString })
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(DateTime.fromObject({}, { zone: zoneToString }));
    }, 1000);

    return () => clearInterval(interval);
  }, [zoneToString]);

  return (
    <div>
      <div className="clock-title">{city}</div>
      <div className="clock">
        <div
          className="clock-cross"
          onClick={deleteClock}
          data-id={id}
        >
          X
        </div>
        <div>
          {`${now.hour >= 10 ? now.hour : "0"+now.hour} :
           ${now.minute >= 10 ? now.minute : "0"+now.minute} 
           ${now.second >= 10 ? now.second : "0"+now.second }`}
        </div>
        
      </div>
    </div>
  );
}
