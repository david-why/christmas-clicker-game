"use client";

import Image from "next/image";
import JollyOrpheusClick from "./components/ChristmasClick";
import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0); // useState!

  return (
    <div className="">
      <main className="">
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className={"text-6xl self-center mt-10"}>Haxmas Day 1</h1>
          <p>I want some Christmas blessings please...</p>
          <p>Blessings received: {count}</p>
          <JollyOrpheusClick
            onClick={() => {
              setCount(count + 1);
            }}
          />
        </div>
      </main>
    </div>
  );
}
