"use client";

import { Events } from "@wailsio/runtime";
import { useEffect, useState } from "react";

export default function Home() {
  const [time, setTime] = useState<string>();

  useEffect(() => {
    const event = Events.On("time", (e) => {
      setTime(e.data);
    });

    return () => event();
  }, []);

  return (
    <main
      className="mx-auto flex min-h-screen max-w-3xl w-full flex-col gap-6 
    p-2 bg-background"
    >
      {time}
    </main>
  );
}
