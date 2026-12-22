"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Damascus", hour: "2-digit", minute: "2-digit" });

const subscribe = (notify: () => void) => {
  const id = window.setInterval(notify, 5000);
  return () => window.clearInterval(id);
};

/** The current time in Damascus. Empty on the server, where no clock is right for long. */
export function useDamascusTime() {
  return useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => "",
  );
}
